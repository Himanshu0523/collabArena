require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { createProxyMiddleware } = require('http-proxy-middleware');
const connectDB = require('../../shared/database');
const { errorHandler, requestLogger } = require('../../shared/middleware');
const logger = require('../../shared/logger');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(helmet());
app.use(cors({
  origin: [
    process.env.CLIENT_URL || 'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:5175',
  ],
  credentials: true
}));
app.use(morgan('dev'));
app.use(requestLogger);

// Service routes
const services = {
  auth: process.env.AUTH_SERVICE_URL || 'http://localhost:5001',
  user: process.env.USER_SERVICE_URL || 'http://localhost:5002',
  battle: process.env.BATTLE_SERVICE_URL || 'http://localhost:5003',
  execution: process.env.EXECUTION_SERVICE_URL || 'http://localhost:5004',
  leaderboard: process.env.LEADERBOARD_SERVICE_URL || 'http://localhost:5005',
  ai: process.env.AI_SERVICE_URL || 'http://localhost:5006',
  problem: process.env.PROBLEM_SERVICE_URL || 'http://localhost:5007',
  matchmaking: process.env.MATCHMAKING_SERVICE_URL || 'http://localhost:5008',
  tournament: process.env.TOURNAMENT_SERVICE_URL || 'http://localhost:5009',
  notification: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:5010',
};

// FIXED: Native event handling for robust cross-version support
const createServiceProxy = (path, target, pathRewriteKey) => {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    pathRewrite: { [pathRewriteKey]: '' },
    // Event handling compatible with older v2 and newer v3 architectures
    onError: (err, req, res) => {
      logger.warn(`Proxy error to ${target}: ${err.message}`);
      if (res && !res.headersSent) {
        res.status(502).json({ message: `Service unavailable: ${err.message}` });
      }
    },
    on: {
      proxyReq: (proxyReq, req, res) => {
        // Safe check to pass headers through if needed
      },
      error: (err, req, res) => {
        logger.warn(`Proxy error to ${target}: ${err.message}`);
        if (res && !res.headersSent) {
          res.status(502).json({ message: `Service unavailable: ${err.message}` });
        }
      }
    }
  });
};

// Route proxying using the cleaner factory handler
app.use('/api/auth', createServiceProxy('/api/auth', services.auth, '^/api/auth'));
app.use('/api/users', createServiceProxy('/api/users', services.user, '^/api/users'));
app.use('/api/battles', createServiceProxy('/api/battles', services.battle, '^/api/battles'));
app.use('/api/execution', createServiceProxy('/api/execution', services.execution, '^/api/execution'));
app.use('/api/leaderboard', createServiceProxy('/api/leaderboard', services.leaderboard, '^/api/leaderboard'));
app.use('/api/ai', createServiceProxy('/api/ai', services.ai, '^/api/ai'));
app.use('/api/problems', createServiceProxy('/api/problems', services.problem, '^/api/problems'));
app.use('/api/matchmaking', createServiceProxy('/api/matchmaking', services.matchmaking, '^/api/matchmaking'));
app.use('/api/tournaments', createServiceProxy('/api/tournaments', services.tournament, '^/api/tournaments'));
app.use('/api/notifications', createServiceProxy('/api/notifications', services.notification, '^/api/notifications'));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'api-gateway' });
});

// Error handler
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`API Gateway running on port ${PORT}`);
});