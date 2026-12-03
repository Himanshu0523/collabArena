require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') });
const express = require('express');
const axios = require('axios');
const { authenticate } = require('../../shared/middleware');
const logger = require('../../shared/logger');

const app = express();
const PORT = process.env.AI_SERVICE_PORT || 5006;

app.use(express.json());

// Get AI hint during battle
app.post('/hint', authenticate, async (req, res) => {
  try {
    const { code, problem, language } = req.body;

    // If using OpenAI
    if (process.env.OPENAI_API_KEY) {
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'You are a coding coach. Provide a Socratic hint without giving the solution.'
          },
          {
            role: 'user',
            content: `Problem: ${problem}\nCurrent code:\n${code}\nGive a hint.`
          }
        ],
        max_tokens: 100
      }, {
        headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` }
      });

      return res.json({ hint: response.data.choices[0].message.content });
    }

    // Fallback hints
    const hints = [
      'Consider the time complexity of your approach.',
      'Can you use a data structure to optimize this?',
      'Think about edge cases.',
      'Is there a way to reduce nested loops?'
    ];
    res.json({ hint: hints[Math.floor(Math.random() * hints.length)] });
  } catch (error) {
    res.json({ hint: 'Keep going! Think about the problem constraints.' });
  }
});

// Generate hybrid solution
app.post('/hybrid-solution', authenticate, async (req, res) => {
  try {
    const { player1Code, player2Code, problem } = req.body;

    if (process.env.OPENAI_API_KEY) {
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-4o-mini',
        messages: [{
          role: 'user',
          content: `Merge best parts of these solutions:\n\nSolution 1:\n${player1Code}\n\nSolution 2:\n${player2Code}\n\nProblem: ${problem}`
        }],
        max_tokens: 500
      }, {
        headers: { 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` }
      });

      return res.json({ 
        hybridSolution: response.data.choices[0].message.content 
      });
    }

    res.json({ 
      hybridSolution: 'Hybrid analysis coming soon. Upgrade to enable AI features.' 
    });
  } catch (error) {
    res.status(500).json({ error: 'Analysis failed' });
  }
});

app.listen(PORT, () => {
  logger.info(`AI Coach Service running on port ${PORT}`);
});