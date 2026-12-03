import React from 'react';
import { Box, Typography, Chip, Paper, Divider } from '@mui/material';
import ReactMarkdown from 'react-markdown';

export default function ProblemPanel({ problem }) {
  if (!problem) {
    return (
      <Paper sx={{ p: 3, height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <Typography color="textSecondary">Waiting for problem details...</Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <Box sx={{ p: 2, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {problem.title}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Chip label={problem.difficulty || 'Easy'} size="small" color={
            problem.difficulty === 'Hard' ? 'error' : 
            problem.difficulty === 'Medium' ? 'warning' : 'success'
          } />
          {problem.tags?.map(tag => (
            <Chip key={tag} label={tag} size="small" variant="outlined" />
          ))}
        </Box>
      </Box>
      
      <Box sx={{ p: 3, flex: 1, overflowY: 'auto' }}>
        <Typography variant="body1" component="div" sx={{ mb: 3 }}>
          <ReactMarkdown>{problem.description || ''}</ReactMarkdown>
        </Typography>

        {problem.examples?.map((ex, idx) => (
          <Box key={idx} sx={{ mb: 2, p: 2, bgcolor: 'rgba(0,0,0,0.2)', borderRadius: 1 }}>
            <Typography variant="subtitle2" color="primary" gutterBottom>
              Example {idx + 1}:
            </Typography>
            <Typography variant="body2" component="pre" sx={{ m: 0, whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>
              <strong>Input:</strong> {ex.input}
              {'\n'}
              <strong>Output:</strong> {ex.output}
              {ex.explanation && (
                <>
                  {'\n'}
                  <strong>Explanation:</strong> {ex.explanation}
                </>
              )}
            </Typography>
          </Box>
        ))}
      </Box>
    </Paper>
  );
}
