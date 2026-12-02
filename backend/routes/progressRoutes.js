const express = require('express');
const router = express.Router();
const storage = require('../data/storage');

// GET student progress
router.get('/', (req, res) => {
  const userId = req.query.userId || 'student-default';
  const user = storage.getUser(userId);
  res.json({ user });
});

// POST update student name
router.post('/name', (req, res) => {
  const { name, userId = 'student-default' } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ error: 'Name cannot be empty' });
  }
  const user = storage.updateUser(userId, { name: name.trim() });
  res.json({ success: true, user });
});

// POST reset student progress
router.post('/reset', (req, res) => {
  const { userId = 'student-default', name } = req.body;
  const user = storage.resetUser(userId, name || "Trainee Safety Engineer");
  res.json({ success: true, message: 'Progress reset to Level 1', user });
});

module.exports = router;
