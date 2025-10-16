const express = require('express');
const router = express.Router();

// Mock login - accepts { username } and returns a fake token and role
router.post('/login', (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ error: 'username required' });

  // For demo: usernames ending with -writer get writer role
  const role = username.endsWith('-writer') ? 'writer' : 'reader';
  const token = `mock-token-${username}-${Date.now()}`;

  res.json({
    token,
    user: { id: username, name: username, role }
  });
});

module.exports = router;
