// services/notification-service/index.js
require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const http = require('http');
const jwt = require('jsonwebtoken');
const { authenticate } = require('../../shared/middleware');
const logger = require('../../shared/logger');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173' },
  path: '/notifications'
});

const PORT = process.env.NOTIFICATION_SERVICE_PORT || 5010;

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/codecollab-notifications');

// Notification Schema
const notificationSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  type: {
    type: String,
    enum: ['battle_invite', 'challenge', 'tournament', 'achievement', 'system'],
    required: true
  },
  title: { type: String, required: true },
  message: { type: String, required: true },
  data: mongoose.Schema.Types.Mixed,
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const Notification = mongoose.model('Notification', notificationSchema);

app.use(express.json());

// Socket.io for real-time notifications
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

io.on('connection', (socket) => {
  logger.info(`Notification socket connected: ${socket.userId}`);
  socket.join(`user:${socket.userId}`);

  socket.on('disconnect', () => {
    logger.info(`Notification socket disconnected: ${socket.userId}`);
  });
});

// Get notifications
app.get('/', authenticate, async (req, res, next) => {
  try {
    const { page = 1, limit = 20, unreadOnly } = req.query;
    const query = { userId: req.user.id };
    
    if (unreadOnly === 'true') {
      query.read = false;
    }

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const unreadCount = await Notification.countDocuments({
      userId: req.user.id,
      read: false
    });

    res.json({ notifications, unreadCount });
  } catch (error) {
    next(error);
  }
});

// Mark as read
app.put('/:id/read', authenticate, async (req, res, next) => {
  try {
    await Notification.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { read: true }
    );
    res.json({ message: 'Marked as read' });
  } catch (error) {
    next(error);
  }
});

// Mark all as read
app.put('/read-all', authenticate, async (req, res, next) => {
  try {
    await Notification.updateMany(
      { userId: req.user.id, read: false },
      { read: true }
    );
    res.json({ message: 'All marked as read' });
  } catch (error) {
    next(error);
  }
});

// Create notification (internal API)
app.post('/send', authenticate, async (req, res, next) => {
  try {
    const { userId, type, title, message, data } = req.body;
    
    const notification = await Notification.create({
      userId,
      type,
      title,
      message,
      data
    });

    // Send real-time notification
    io.to(`user:${userId}`).emit('notification', notification);

    res.status(201).json(notification);
  } catch (error) {
    next(error);
  }
});

// Delete notification
app.delete('/:id', authenticate, async (req, res, next) => {
  try {
    await Notification.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });
    res.json({ message: 'Deleted' });
  } catch (error) {
    next(error);
  }
});

server.listen(PORT, () => {
  logger.info(`Notification Service running on port ${PORT}`);
});

// Export function to send notification from other services
module.exports = {
  sendNotification: async (userId, type, title, message, data) => {
    try {
      const notification = await Notification.create({
        userId, type, title, message, data
      });
      io.to(`user:${userId}`).emit('notification', notification);
      return notification;
    } catch (error) {
      logger.error('Send notification error:', error);
    }
  }
};