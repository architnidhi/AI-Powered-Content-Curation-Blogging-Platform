const express = require('express');
const router = express.Router();

/*
 Mock AI suggestions endpoint.
 In production, replace with a server-side call to OpenAI/Gemini using your API key,
 e.g. call openai.createCompletion / chat.completions here and return the result.
*/
router.post('/generate', async (req, res) => {
  const { prompt, maxIdeas } = req.body;
  if (!prompt) return res.status(400).json({ error: 'prompt required' });

  const ideas = [];
  const count = Math.min(maxIdeas||3, 10);
  for (let i=1;i<=count;i++){
    ideas.push(`${prompt} — idea #${i}: a unique angle or outline.`);
  }
  // Simulate latency
  await new Promise(r => setTimeout(r, 400));
  res.json({ prompt, ideas });
});

module.exports = router;
