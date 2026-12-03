require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const mongoose = require('mongoose');
const { authenticate } = require('../../shared/middleware');
const logger = require('../../shared/logger');

const app = express();
const PORT = process.env.USER_SERVICE_PORT || 5002;

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/codecollab-users');

// Profile Schema
const profileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true },
  username: { type: String, required: true },
  bio: { type: String, default: '' },
  avatar: { type: String, default: '' },
  skills: [String],
  elo: { type: Number, default: 1200 },
  stats: {
    totalBattles: { type: Number, default: 0 },
    wins: { type: Number, default: 0 },
    losses: { type: Number, default: 0 },
    draws: { type: Number, default: 0 },
    totalProblemsSolved: { type: Number, default: 0 },
    bestWinStreak: { type: Number, default: 0 },
    currentWinStreak: { type: Number, default: 0 }
  },
  achievements: [{
    name: String,
    description: String,
    unlockedAt: Date
  }],
  createdAt: { type: Date, default: Date.now }
});

const Profile = mongoose.model('Profile', profileSchema);

app.use(express.json());

// Get profile
app.get('/profile/:username', async (req, res, next) => {
  try {
    const profile = await Profile.findOne({ username: req.params.username });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    res.json(profile);
  } catch (error) {
    next(error);
  }
});

// Update profile
app.put('/profile', authenticate, async (req, res, next) => {
  try {
    const { bio, skills, avatar } = req.body;
    const profile = await Profile.findOneAndUpdate(
      { userId: req.user.id },
      { bio, skills, avatar },
      { new: true, upsert: true }
    );
    res.json(profile);
  } catch (error) {
    next(error);
  }
});

// Get current user's stats (authenticated)
app.get('/stats', authenticate, async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) {
      return res.json({
        totalBattles: 0,
        wins: 0,
        losses: 0,
        draws: 0,
        totalProblemsSolved: 0,
        problemsSolved: 0,
        battlesWon: 0,
        rating: 1200,
        winRate: 0
      });
    }
    const stats = profile.stats || {};
    const totalBattles = stats.totalBattles || 0;
    const wins = stats.wins || 0;
    res.json({
      ...stats.toObject ? stats.toObject() : stats,
      problemsSolved: stats.totalProblemsSolved || 0,
      battlesWon: wins,
      rating: profile.elo || 1200,
      winRate: totalBattles > 0 ? Math.round((wins / totalBattles) * 100) : 0
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch stats' });
  }
});

// Get stats by userId
app.get('/stats/:userId', async (req, res) => {
  const profile = await Profile.findOne({ userId: req.params.userId });
  res.json(profile?.stats || {});
});

app.listen(PORT, () => {
  logger.info(`User Service running on port ${PORT}`);
});