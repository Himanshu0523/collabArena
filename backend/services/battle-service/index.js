require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const { getRedisClient, isRedisAvailable } = require('../../shared/redis');
const { authenticate } = require('../../shared/middleware');
const logger = require('../../shared/logger');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173' }
});

const PORT = process.env.BATTLE_SERVICE_PORT || 5003;
const redis = getRedisClient();

// MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/codecollab-battles');

// Battle Schema
const battleSchema = new mongoose.Schema({
  players: [{
    userId: String,
    username: String,
    code: String,
    language: { type: String, default: 'javascript' },
    progress: { type: Number, default: 0 },
    submitted: { type: Boolean, default: false },
    score: { type: Number, default: 0 },
    executionTime: Number,
    memoryUsed: Number
  }],
  problem: {
    id: String,
    title: String,
    difficulty: String
  },
  status: {
    type: String,
    enum: ['waiting', 'countdown', 'in_progress', 'ended'],
    default: 'waiting'
  },
  winner: String,
  startTime: Date,
  endTime: Date,
  timeLimit: { type: Number, default: 1800 },
  createdAt: { type: Date, default: Date.now }
});

const Battle = mongoose.model('Battle', battleSchema);

// Socket authentication
io.use(async (socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) return next(new Error('Authentication error'));
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;
    next();
  } catch (err) {
    next(new Error('Invalid token'));
  }
});

// Socket events
io.on('connection', (socket) => {
  logger.info(`User connected: ${socket.userId}`);

  // Join battle room
  socket.on('join_battle', async ({ battleId }) => {
    socket.join(`battle:${battleId}`);
    
    const battle = await Battle.findById(battleId);
    if (battle) {
      socket.emit('battle_data', battle);
    }
  });

  // Code sync
  socket.on('code_change', async ({ battleId, code, language, progress }) => {
    socket.to(`battle:${battleId}`).emit('opponent_code_update', {
      userId: socket.userId,
      code,
      language,
      progress
    });

    // Update battle in DB
    await Battle.findOneAndUpdate(
      { _id: battleId, 'players.userId': socket.userId },
      { $set: { 'players.$.code': code, 'players.$.progress': progress } }
    );
  });

  // Submit solution
  socket.on('submit_solution', async ({ battleId, code, language }) => {
    await Battle.findOneAndUpdate(
      { _id: battleId, 'players.userId': socket.userId },
      { $set: { 'players.$.submitted': true } }
    );

    socket.to(`battle:${battleId}`).emit('opponent_submitted', {
      userId: socket.userId
    });

    // Check if both submitted
    const battle = await Battle.findById(battleId);
    if (battle.players.every(p => p.submitted)) {
      const rankedPlayers = [...battle.players].sort((a, b) => (b.score || 0) - (a.score || 0));
      const winner = rankedPlayers.length > 1 && (rankedPlayers[0].score || 0) !== (rankedPlayers[1].score || 0)
        ? rankedPlayers[0].userId
        : null;

      await Battle.updateOne(
        { _id: battleId, status: { $ne: 'ended' } },
        { $set: { status: 'ended', endTime: new Date(), winner } }
      );

      io.to(`battle:${battleId}`).emit('battle_ended', { battleId, winner });
    }
  });

  // Chat
  socket.on('chat_message', ({ battleId, message }) => {
    io.to(`battle:${battleId}`).emit('chat_message', {
      userId: socket.userId,
      message,
      timestamp: Date.now()
    });
  });

  socket.on('disconnect', () => {
    logger.info(`User disconnected: ${socket.userId}`);
  });
});

// REST API
app.use(express.json());

// Create battle
app.post('/create', authenticate, async (req, res) => {
  try {
    const { opponentId, problemId, timeLimit } = req.body;
    
    const battle = await Battle.create({
      players: [
        { userId: req.user.id, username: req.user.username },
        { userId: opponentId }
      ],
      problem: { id: problemId },
      timeLimit: timeLimit || 1800,
      startTime: new Date()
    });

    res.status(201).json(battle);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get the authenticated user's completed battle history.
// Never accept a userId from the client for a private history query.
app.get('/history', authenticate, async (req, res) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = 20;
    const userId = String(req.user.id);
    const filter = { 'players.userId': userId, status: 'ended' };
    const [battles, totalBattles, wins, losses, draws] = await Promise.all([
      Battle.find(filter)
        .sort({ endTime: -1, createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Battle.countDocuments(filter),
      Battle.countDocuments({ ...filter, winner: userId }),
      Battle.countDocuments({ ...filter, winner: { $nin: [null, userId] } }),
      Battle.countDocuments({ ...filter, winner: null })
    ]);

    res.json({
      battles,
      pagination: { page, limit, total: totalBattles, hasMore: page * limit < totalBattles },
      stats: {
        totalBattles,
        wins,
        losses,
        draws,
        winRate: totalBattles > 0 ? Math.round((wins / totalBattles) * 100) : 0
      }
    });
  } catch (error) {
    logger.error(`Failed to fetch battle history: ${error.message}`);
    res.status(500).json({ message: 'Failed to fetch battle history' });
  }
});

// Get battle by ID
app.get('/:id', authenticate, async (req, res) => {
  const battle = await Battle.findById(req.params.id);
  if (!battle) return res.status(404).json({ message: 'Battle not found' });
  res.json(battle);
});



server.listen(PORT, () => {
  logger.info(`Battle Service running on port ${PORT}`);
});