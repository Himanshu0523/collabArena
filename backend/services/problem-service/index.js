require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const mongoose = require('mongoose');
const { authenticate } = require('../../shared/middleware');
const { NotFoundError, BadRequestError } = require('../../shared/errors');
const logger = require('../../shared/logger');

const app = express();
const PORT = process.env.PROBLEM_SERVICE_PORT || 5007;

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/codecollab-problems');

// Problem Schema
const testCaseSchema = new mongoose.Schema({
  input: { type: String, required: true },
  output: { type: String, required: true },
  explanation: { type: String, default: '' },
  isHidden: { type: Boolean, default: false }
});

const problemSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  difficulty: { 
    type: String, 
    enum: ['easy', 'medium', 'hard'], 
    required: true 
  },
  category: { type: String, required: true },
  tags: [String],
  points: { type: Number, default: 100 },
  timeLimit: { type: Number, default: 1000 }, // ms
  memoryLimit: { type: Number, default: 256 }, // MB
  constraints: [String],
  examples: [{
    input: String,
    output: String,
    explanation: String
  }],
  testCases: [testCaseSchema],
  boilerplate: {
    javascript: { type: String, default: '' },
    python: { type: String, default: '' },
    cpp: { type: String, default: '' },
    java: { type: String, default: '' }
  },
  solution: {
    javascript: { type: String, default: '' },
    python: { type: String, default: '' }
  },
  totalSubmissions: { type: Number, default: 0 },
  successfulSubmissions: { type: Number, default: 0 },
  acceptanceRate: { type: Number, default: 0 },
  createdBy: { type: String, default: 'admin' },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Pre-save hook to generate slug
problemSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  this.updatedAt = Date.now();
  
  // Calculate acceptance rate
  if (this.totalSubmissions > 0) {
    this.acceptanceRate = ((this.successfulSubmissions / this.totalSubmissions) * 100).toFixed(1);
  }
  next();
});

const Problem = mongoose.model('Problem', problemSchema);

app.use(express.json());

// ==================== PUBLIC ROUTES ====================

// Get all problems (with filters)
app.get('/', async (req, res, next) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      difficulty, 
      category, 
      search,
      sort = '-createdAt'
    } = req.query;

    const query = { isActive: true };

    if (difficulty && difficulty !== 'all') {
      query.difficulty = difficulty;
    }
    if (category) {
      query.category = category;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { tags: { $regex: search, $options: 'i' } }
      ];
    }

    const total = await Problem.countDocuments(query);
    const problems = await Problem.find(query)
      .select('-testCases -solution -boilerplate')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    res.json({
      problems,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get problem by ID
app.get('/:id', async (req, res, next) => {
  try {
    const problem = await Problem.findById(req.params.id)
      .select('-testCases.isHidden'); // Don't send hidden test cases
    
    if (!problem) {
      throw new NotFoundError('Problem not found');
    }

    res.json(problem);
  } catch (error) {
    next(error);
  }
});

// Get problem by slug
app.get('/slug/:slug', async (req, res, next) => {
  try {
    const problem = await Problem.findOne({ slug: req.params.slug })
      .select('-testCases.isHidden');
    
    if (!problem) {
      throw new NotFoundError('Problem not found');
    }

    res.json(problem);
  } catch (error) {
    next(error);
  }
});

// Get categories
app.get('/metadata/categories', async (req, res) => {
  const categories = await Problem.distinct('category');
  res.json(categories);
});

// Get tags
app.get('/metadata/tags', async (req, res) => {
  const tags = await Problem.distinct('tags');
  res.json(tags);
});

// ==================== PROTECTED ROUTES ====================

// Submit solution (for practice mode)
app.post('/:id/submit', authenticate, async (req, res, next) => {
  try {
    const { code, language } = req.body;
    const problem = await Problem.findById(req.params.id);
    
    if (!problem) {
      throw new NotFoundError('Problem not found');
    }

    // Increment total submissions
    problem.totalSubmissions += 1;
    
    // Here you would send to execution service
    // For now, just save the submission
    await problem.save();

    res.json({
      message: 'Submission received',
      problemId: problem._id,
      totalSubmissions: problem.totalSubmissions
    });
  } catch (error) {
    next(error);
  }
});

// Get user's problem status
app.get('/status/:userId', async (req, res, next) => {
  try {
    // This would query a submissions collection
    // Simplified version
    const problems = await Problem.find({ isActive: true })
      .select('_id title difficulty slug acceptanceRate');
    
    const problemsWithStatus = problems.map(p => ({
      ...p.toObject(),
      solved: false, // Would check from submissions DB
      attempted: false
    }));

    res.json(problemsWithStatus);
  } catch (error) {
    next(error);
  }
});

// ==================== ADMIN ROUTES ====================

// Create problem
app.post('/', authenticate, async (req, res, next) => {
  try {
    const problem = await Problem.create(req.body);
    res.status(201).json(problem);
  } catch (error) {
    next(error);
  }
});

// Update problem
app.put('/:id', authenticate, async (req, res, next) => {
  try {
    const problem = await Problem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!problem) {
      throw new NotFoundError('Problem not found');
    }

    res.json(problem);
  } catch (error) {
    next(error);
  }
});

// Delete problem
app.delete('/:id', authenticate, async (req, res, next) => {
  try {
    const problem = await Problem.findByIdAndDelete(req.params.id);
    
    if (!problem) {
      throw new NotFoundError('Problem not found');
    }

    res.json({ message: 'Problem deleted' });
  } catch (error) {
    next(error);
  }
});

// Bulk add problems
app.post('/bulk', authenticate, async (req, res, next) => {
  try {
    const problems = await Problem.insertMany(req.body.problems);
    res.status(201).json({ count: problems.length, problems });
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
  logger.info(`Problem Service running on port ${PORT}`);
});