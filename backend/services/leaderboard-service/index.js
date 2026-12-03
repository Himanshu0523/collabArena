require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const { getRedisClient, isRedisAvailable } = require('../../shared/redis');
const { authenticate } = require('../../shared/middleware');
const logger = require('../../shared/logger');

const app = express();
const PORT = process.env.LEADERBOARD_SERVICE_PORT || 5005;
const redis = getRedisClient();

// In-memory fallback when Redis is unavailable
const memoryLeaderboard = new Map();

app.use(express.json());

// Update ELO
app.post('/update-elo', authenticate, async (req, res) => {
  try {
    const { userId, newElo } = req.body;
    if (isRedisAvailable()) {
      await redis.zadd('leaderboard', newElo, userId);
    } else {
      memoryLeaderboard.set(userId, newElo);
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get top players
app.get('/top', async (req, res) => {
  try {
    const { page = 1, limit = 100 } = req.query;
    const start = (page - 1) * limit;
    const end = start + parseInt(limit) - 1;

    if (isRedisAvailable()) {
      const players = await redis.zrevrange('leaderboard', start, end, 'WITHSCORES');
      
      const formatted = [];
      for (let i = 0; i < players.length; i += 2) {
        formatted.push({
          userId: players[i],
          elo: parseInt(players[i + 1]),
          rank: start + (i / 2) + 1
        });
      }

      const total = await redis.zcard('leaderboard');
      res.json({ players: formatted, total });
    } else {
      // In-memory fallback
      const entries = [...memoryLeaderboard.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(start, end + 1)
        .map(([userId, elo], idx) => ({
          userId,
          elo,
          rank: start + idx + 1
        }));
      res.json({ players: entries, total: memoryLeaderboard.size });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get player rank
app.get('/rank/:userId', async (req, res) => {
  try {
    if (isRedisAvailable()) {
      const rank = await redis.zrevrank('leaderboard', req.params.userId);
      const score = await redis.zscore('leaderboard', req.params.userId);
      
      res.json({
        userId: req.params.userId,
        rank: rank !== null ? rank + 1 : null,
        elo: score ? parseInt(score) : null
      });
    } else {
      const elo = memoryLeaderboard.get(req.params.userId);
      res.json({
        userId: req.params.userId,
        rank: null,
        elo: elo || null
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  logger.info(`Leaderboard Service running on port ${PORT}`);
});