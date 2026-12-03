require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const { body, validationResult } = require('express-validator');
const { AppError, BadRequestError, UnauthorizedError } = require('../../shared/errors');
const { authenticate } = require('../../shared/middleware');
const logger = require('../../shared/logger');

const app = express();
const PORT = process.env.AUTH_SERVICE_PORT || 5001;

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/codecollab-auth')
  .then(() => logger.info('Auth Service connected to MongoDB'))
  .catch(err => logger.error('MongoDB connection error:', err));

// User Model
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, minlength: 3 },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String, default: '' },
  elo: { type: Number, default: 1200 },
  createdAt: { type: Date, default: Date.now }
});

userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);

const refreshTokenSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  revoked: { type: Boolean, default: false },
  expiresAt: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now }
});

const passwordResetTokenSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  used: { type: Boolean, default: false },
  expiresAt: { type: Date, required: true },
  createdAt: { type: Date, default: Date.now }
});

const RefreshToken = mongoose.model('RefreshToken', refreshTokenSchema);
const PasswordResetToken = mongoose.model('PasswordResetToken', passwordResetTokenSchema);

const createAccessToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-this-in-production',
    { expiresIn: '7d' }
  );
};

const createRefreshToken = async (userId) => {
  const token = jwt.sign(
    { id: userId },
    process.env.JWT_REFRESH_SECRET || 'your-super-secret-refresh-key-change-this-in-production',
    { expiresIn: '30d' }
  );

  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  await RefreshToken.create({
    token,
    user: userId,
    expiresAt
  });

  return token;
};

const validateRefreshToken = async (token) => {
  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_REFRESH_SECRET || 'your-super-secret-refresh-key-change-this-in-production'
    );

    const storedToken = await RefreshToken.findOne({
      token,
      user: decoded.id,
      revoked: false,
      expiresAt: { $gt: new Date() }
    });

    if (!storedToken) {
      throw new Error('Refresh token not found or revoked');
    }

    return decoded;
  } catch (error) {
    throw new UnauthorizedError('Invalid refresh token');
  }
};

app.use(express.json());

// Register
app.post('/register', [
  body('username').trim().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isLength({ min: 8 })
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new BadRequestError(errors.array()[0].msg);
    }

    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      throw new BadRequestError('User already exists');
    }

    const user = await User.create({ username, email, password });
    const token = createAccessToken(user._id);
    const refreshToken = await createRefreshToken(user._id);

    res.status(201).json({
      token,
      refreshToken,
      user: { id: user._id, username: user.username, email: user.email, elo: user.elo }
    });
  } catch (error) {
    next(error);
  }
});

// Login
app.post('/login', [
  body('email').isEmail(),
  body('password').exists()
], async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      throw new UnauthorizedError('Invalid credentials');
    }

    const token = createAccessToken(user._id);
    const refreshToken = await createRefreshToken(user._id);

    res.json({
      token,
      refreshToken,
      user: { id: user._id, username: user.username, email: user.email, elo: user.elo }
    });
  } catch (error) {
    next(error);
  }
});

// Refresh token
app.post('/refresh-token', async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      throw new BadRequestError('Refresh token is required');
    }

    const decoded = await validateRefreshToken(refreshToken);
    const user = await User.findById(decoded.id);
    if (!user) {
      throw new UnauthorizedError('Invalid refresh token');
    }

    await RefreshToken.updateOne({ token: refreshToken }, { revoked: true });
    const token = createAccessToken(user._id);
    const newRefreshToken = await createRefreshToken(user._id);

    // FIXED: Consistently return property name 'token' instead of 'accessToken'
    res.json({
      token: token,
      refreshToken: newRefreshToken
    });
  } catch (error) {
    next(error);
  }
});

// Logout
app.post('/logout', authenticate, async (req, res, next) => {
  try {
    // FIXED: Added fallback strategy for req.user format variation
    const userId = req.user.id || req.user._id;
    await RefreshToken.updateMany({ user: userId, revoked: false }, { revoked: true });
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
});

// Forgot password
app.post('/forgot-password', [
  body('email').isEmail()
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new BadRequestError(errors.array()[0].msg);
    }

    const { email } = req.body;
    const user = await User.findOne({ email });

    if (user) {
      const token = crypto.randomBytes(32).toString('hex');
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
      await PasswordResetToken.create({
        token,
        user: user._id,
        expiresAt
      });
    }

    res.json({
      message: 'If an account exists for that email, a password reset link has been sent.'
    });
  } catch (error) {
    next(error);
  }
});

// Reset password
app.post('/reset-password', [
  body('token').exists(),
  body('password').isLength({ min: 8 })
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      throw new BadRequestError(errors.array()[0].msg);
    }

    const { token, password } = req.body;
    const resetToken = await PasswordResetToken.findOne({
      token,
      used: false,
      expiresAt: { $gt: new Date() }
    }).populate('user');

    if (!resetToken || !resetToken.user) {
      throw new UnauthorizedError('Invalid or expired reset token');
    }

    const user = resetToken.user;
    user.password = password;
    await user.save();

    resetToken.used = true;
    await resetToken.save();

    await RefreshToken.updateMany({ user: user._id, revoked: false }, { revoked: true });

    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    next(error);
  }
});

// Get current user
app.get('/me', authenticate, async (req, res, next) => {
  try {
    // FIXED: Safety checking across ID format patterns
    const userId = req.user.id || req.user._id;
    const user = await User.findById(userId).select('-password');
    if (!user) throw new AppError('User not found', 404);
    res.json(user);
  } catch (error) {
    next(error);
  }
});

// Error handler
app.use((err, req, res, next) => {
  logger.error(err);
  res.status(err.statusCode || 500).json({
    status: err.status || 'error',
    message: err.message || 'Internal server error'
  });
});

app.listen(PORT, () => {
  logger.info(`Auth Service running on port ${PORT}`);
});