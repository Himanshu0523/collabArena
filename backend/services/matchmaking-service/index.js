require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const { getRedisClient, isRedisAvailable } = require('../../shared/redis');
const { authenticate } = require('../../shared/middleware');
const logger = require('../../shared/logger');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173' },
  path: '/matchmaking'
});

const PORT = process.env.MATCHMAKING_SERVICE_PORT || 5008;
const redis = getRedisClient();

// Queue management
const QUEUE_KEY = 'matchmaking:queue';
const MATCH_TIMEOUT = 60000; // 60 seconds

// In-memory fallback queue
const memoryQueue = [];

// Socket authentication
io.use(async (socket, next) => {
  const token = socket.handshake.auth.token;
  if (!token) return next(new Error('Authentication error'));
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;
    socket.username = decoded.username;
    socket.elo = decoded.elo || 1200;
    next();
  } catch (err) {
    next(new Error('Invalid token'));
  }
});

io.on('connection', (socket) => {
  logger.info(`Matchmaking connected: ${socket.userId}`);

  // Join queue
  socket.on('join_queue', async (preferences) => {
    const playerData = {
      userId: socket.userId,
      username: socket.username,
      elo: socket.elo,
      preferences,
      joinedAt: Date.now()
    };

    try {
      if (isRedisAvailable()) {
        await redis.zadd(QUEUE_KEY, socket.elo, JSON.stringify(playerData));
      } else {
        memoryQueue.push(playerData);
      }
    } catch (err) {
      logger.warn('Queue join error:', err.message);
      memoryQueue.push(playerData);
    }
    
    socket.join('queue');
    socket.emit('queue_status', {
      status: 'searching',
      queueTime: 0,
      estimatedWait: 30
    });

    // Try to find match immediately
    await findMatch(socket);
  });

  // Leave queue
  socket.on('leave_queue', async () => {
    await removeFromQueue(socket.userId);
    socket.leave('queue');
    socket.emit('queue_status', { status: 'idle' });
  });

  // Accept challenge
  socket.on('accept_challenge', async ({ challengeId }) => {
    try {
      if (isRedisAvailable()) {
        const challenge = await redis.get(`challenge:${challengeId}`);
        if (challenge) {
          const data = JSON.parse(challenge);
          const battleId = await createBattle(data.challengerId, socket.userId);
          
          io.to(`user:${data.challengerId}`).emit('challenge_accepted', { battleId });
          socket.emit('challenge_accepted', { battleId });
          
          await redis.del(`challenge:${challengeId}`);
        }
      }
    } catch (err) {
      logger.error('Accept challenge error:', err.message);
    }
  });

  // Decline challenge
  socket.on('decline_challenge', async ({ challengeId }) => {
    try {
      if (isRedisAvailable()) {
        const challenge = await redis.get(`challenge:${challengeId}`);
        if (challenge) {
          const data = JSON.parse(challenge);
          io.to(`user:${data.challengerId}`).emit('challenge_declined', {
            message: 'Your challenge was declined'
          });
          await redis.del(`challenge:${challengeId}`);
        }
      }
    } catch (err) {
      logger.error('Decline challenge error:', err.message);
    }
  });

  socket.on('disconnect', async () => {
    await removeFromQueue(socket.userId);
    logger.info(`Matchmaking disconnected: ${socket.userId}`);
  });
});

// Find match function
async function findMatch(socket) {
  try {
    if (isRedisAvailable()) {
      const players = await redis.zrangebyscore(
        QUEUE_KEY,
        socket.elo - 200,
        socket.elo + 200,
        'LIMIT', 0, 10
      );

      for (const playerStr of players) {
        const player = JSON.parse(playerStr);
        
        if (player.userId === socket.userId) continue;

        await removeFromQueue(player.userId);
        await removeFromQueue(socket.userId);

        const battleId = `battle_${Date.now()}`;
        
        io.to(`user:${player.userId}`).emit('match_found', { 
          battleId, 
          opponent: socket.username 
        });
        
        socket.emit('match_found', { 
          battleId, 
          opponent: player.username 
        });

        return;
      }
    }
  } catch (error) {
    logger.error('Matchmaking error:', error);
  }
}

async function removeFromQueue(userId) {
  try {
    if (isRedisAvailable()) {
      const players = await redis.zrange(QUEUE_KEY, 0, -1);
      for (const playerStr of players) {
        const player = JSON.parse(playerStr);
        if (player.userId === userId) {
          await redis.zrem(QUEUE_KEY, playerStr);
          break;
        }
      }
    }
    // Also remove from memory fallback
    const idx = memoryQueue.findIndex(p => p.userId === userId);
    if (idx !== -1) memoryQueue.splice(idx, 1);
  } catch (err) {
    logger.warn('Remove from queue error:', err.message);
  }
}

async function createBattle(player1Id, player2Id) {
  return `battle_${Date.now()}`;
}

// REST API
app.use(express.json());

// Challenge a player
app.post('/challenge/:userId', authenticate, async (req, res) => {
  try {
    const challengeId = `ch_${Date.now()}`;
    const challenge = {
      id: challengeId,
      challengerId: req.user.id,
      challengerName: req.user.username,
      challengedId: req.params.userId,
      config: req.body,
      createdAt: Date.now()
    };

    if (isRedisAvailable()) {
      await redis.set(
        `challenge:${challengeId}`,
        JSON.stringify(challenge),
        'EX',
        30
      );
    }

    io.to(`user:${req.params.userId}`).emit('challenge_received', challenge);
    res.json({ challengeId, message: 'Challenge sent' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get queue stats
app.get('/stats', async (req, res) => {
  try {
    let queueSize = 0;
    if (isRedisAvailable()) {
      queueSize = await redis.zcard(QUEUE_KEY);
    } else {
      queueSize = memoryQueue.length;
    }
    res.json({
      playersInQueue: queueSize,
      averageWaitTime: queueSize > 0 ? '~30s' : 'instant'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

server.listen(PORT, () => {
  logger.info(`Matchmaking Service running on port ${PORT}`);
});