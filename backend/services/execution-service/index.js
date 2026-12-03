require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const axios = require('axios');
const { authenticate } = require('../../shared/middleware');
const logger = require('../../shared/logger');

const app = express();
const PORT = process.env.EXECUTION_SERVICE_PORT || 5004;

const JUDGE0_URL = process.env.JUDGE0_URL || 'http://localhost:2358';


const LANGUAGE_IDS = {
  javascript: 63,
  python: 71,
  cpp: 54,
  java: 62
};

app.use(express.json());

// Submit code for execution
app.post('/submit', authenticate, async (req, res) => {
  try {
    const { code, language, stdin = '' } = req.body;

    const languageId = LANGUAGE_IDS[language];
    if (!languageId) {
      return res.status(400).json({ error: 'Unsupported language' });
    }

    // Send to Judge0
    const submission = await axios.post(`${JUDGE0_URL}/submissions`, {
      source_code: code,
      language_id: languageId,
      stdin,
      cpu_time_limit: 5,
      memory_limit: 256000
    });

    const token = submission.data.token;

    // Wait and get result
    setTimeout(async () => {
      const result = await axios.get(`${JUDGE0_URL}/submissions/${token}`);
      res.json({
        token,
        result: result.data
      });
    }, 2000);
  } catch (error) {
    logger.error('Execution error:', error);
    res.status(500).json({ error: 'Code execution failed' });
  }
});

// Get submission result
app.get('/submissions/:token', authenticate, async (req, res) => {
  try {
    const result = await axios.get(`${JUDGE0_URL}/submissions/${req.params.token}`);
    res.json(result.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get result' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', judge0: JUDGE0_URL });
});

app.listen(PORT, () => {
  logger.info(`Execution Service running on port ${PORT}`);
});