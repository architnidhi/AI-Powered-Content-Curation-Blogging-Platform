const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

let posts = [
  { id: uuidv4(), title: 'AI for Live Commerce', author: 'Aria', body: 'Short intro...', tags: ['AI','commerce'], likes: 34, createdAt: Date.now() - 1000000 },
  { id: uuidv4(), title: 'Personalized Newsfeeds', author: 'Cara', body: 'Short intro...', tags: ['news','personalization'], likes: 45, createdAt: Date.now() - 500000 },
];

// GET /api/posts
router.get('/', (req, res) => {
  // simple filter by tag, author, or q
  const { tag, author, q } = req.query;
  let result = posts.slice();
  if (tag) result = result.filter(p => p.tags.includes(tag));
  if (author) result = result.filter(p => p.author === author);
  if (q) result = result.filter(p => p.title.toLowerCase().includes(q.toLowerCase()));
  res.json(result);
});

// POST /api/posts
router.post('/', (req, res) => {
  const { title, body, author, tags } = req.body;
  if (!title) return res.status(400).json({ error: 'title required' });
  const post = { id: uuidv4(), title, body: body||'', author: author||'Anonymous', tags: tags||[], likes: 0, createdAt: Date.now() };
  posts.unshift(post);
  res.json(post);
});

// PUT /api/posts/:id
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const found = posts.find(p => p.id === id);
  if (!found) return res.status(404).json({ error: 'not found' });
  Object.assign(found, req.body);
  res.json(found);
});

// DELETE /api/posts/:id
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const before = posts.length;
  posts = posts.filter(p => p.id !== id);
  res.json({ deleted: before - posts.length });
});

module.exports = router;
