const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const User = require('../models/User');

// Get profile
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    res.json(user.toJSON());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update profile
router.put('/profile', authMiddleware, async (req, res) => {
  try {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(req.user.userId, updates, { new: true });
    res.json(user.toJSON());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Switch role
router.post('/switch-role', authMiddleware, async (req, res) => {
  try {
    const { role } = req.body;
    
    if (!['borrower', 'lender'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }
    
    const user = await User.findByIdAndUpdate(req.user.userId, { activeRole: role }, { new: true });
    res.json({ message: 'Role switched', activeRole: user.activeRole });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
