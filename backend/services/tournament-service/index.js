require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const mongoose = require('mongoose');
const { authenticate } = require('../../shared/middleware');
const { NotFoundError } = require('../../shared/errors');
const logger = require('../../shared/logger');

const app = express();
const PORT = process.env.TOURNAMENT_SERVICE_PORT || 5009;

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/codecollab-tournaments');

// Tournament Schema
const tournamentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  type: { 
    type: String, 
    enum: ['single_elimination', 'double_elimination', 'round_robin'],
    default: 'single_elimination'
  },
  status: {
    type: String,
    enum: ['upcoming', 'registration', 'in_progress', 'completed'],
    default: 'upcoming'
  },
  maxParticipants: { type: Number, default: 32 },
  currentParticipants: { type: Number, default: 0 },
  participants: [{
    userId: String,
    username: String,
    elo: Number,
    registeredAt: Date
  }],
  rounds: [{
    roundNumber: Number,
    matches: [{
      player1: { userId: String, username: String },
      player2: { userId: String, username: String },
      winner: String,
      status: { 
        type: String, 
        enum: ['pending', 'in_progress', 'completed'],
        default: 'pending'
      },
      battleId: String,
      score: { player1: Number, player2: Number }
    }]
  }],
  prize: {
    first: { type: String, default: '500 ELO Points' },
    second: { type: String, default: '300 ELO Points' },
    third: { type: String, default: '100 ELO Points' }
  },
  startDate: Date,
  endDate: Date,
  registrationDeadline: Date,
  createdBy: String,
  winner: {
    userId: String,
    username: String
  },
  createdAt: { type: Date, default: Date.now }
});

const Tournament = mongoose.model('Tournament', tournamentSchema);

app.use(express.json());

// Get all tournaments
app.get('/', async (req, res, next) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const query = {};
    if (status) query.status = status;

    const tournaments = await Tournament.find(query)
      .sort({ startDate: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .select('-rounds.matches'); // Don't send full match data

    const total = await Tournament.countDocuments(query);

    res.json({
      tournaments,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get tournament by ID
app.get('/:id', async (req, res, next) => {
  try {
    const tournament = await Tournament.findById(req.params.id);
    if (!tournament) {
      throw new NotFoundError('Tournament not found');
    }
    res.json(tournament);
  } catch (error) {
    next(error);
  }
});

// Register for tournament
app.post('/:id/register', authenticate, async (req, res, next) => {
  try {
    const tournament = await Tournament.findById(req.params.id);
    
    if (!tournament) throw new NotFoundError('Tournament not found');
    if (tournament.status !== 'registration') {
      throw new BadRequestError('Tournament registration is closed');
    }
    if (tournament.currentParticipants >= tournament.maxParticipants) {
      throw new BadRequestError('Tournament is full');
    }

    const alreadyRegistered = tournament.participants.find(
      p => p.userId === req.user.id
    );
    if (alreadyRegistered) {
      throw new BadRequestError('Already registered');
    }

    tournament.participants.push({
      userId: req.user.id,
      username: req.user.username,
      elo: req.user.elo || 1200,
      registeredAt: new Date()
    });
    tournament.currentParticipants += 1;

    await tournament.save();
    res.json({ message: 'Registered successfully', tournament });
  } catch (error) {
    next(error);
  }
});

// Create tournament (Admin)
app.post('/', authenticate, async (req, res, next) => {
  try {
    const tournament = await Tournament.create({
      ...req.body,
      createdBy: req.user.id
    });
    res.status(201).json(tournament);
  } catch (error) {
    next(error);
  }
});

// Generate bracket
app.post('/:id/generate-bracket', authenticate, async (req, res, next) => {
  try {
    const tournament = await Tournament.findById(req.params.id);
    if (!tournament) throw new NotFoundError('Tournament not found');

    // Shuffle participants
    const shuffled = [...tournament.participants]
      .sort(() => Math.random() - 0.5);

    // Generate rounds
    const numRounds = Math.ceil(Math.log2(shuffled.length));
    const rounds = [];

    // First round
    const firstRoundMatches = [];
    for (let i = 0; i < shuffled.length; i += 2) {
      firstRoundMatches.push({
        player1: { userId: shuffled[i].userId, username: shuffled[i].username },
        player2: shuffled[i + 1] 
          ? { userId: shuffled[i + 1].userId, username: shuffled[i + 1].username }
          : null,
        status: 'pending'
      });
    }

    rounds.push({
      roundNumber: 1,
      matches: firstRoundMatches
    });

    tournament.rounds = rounds;
    tournament.status = 'in_progress';
    await tournament.save();

    res.json(tournament);
  } catch (error) {
    next(error);
  }
});

app.listen(PORT, () => {
  logger.info(`Tournament Service running on port ${PORT}`);
});