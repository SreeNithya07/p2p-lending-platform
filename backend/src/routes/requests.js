const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Simple in-memory store (temporary - replace with MongoDB model later)
const loanRequests = [];
let requestId = 1;

// Create a loan request (borrower)
router.post('/', async (req, res) => {
  try {
    const { userId, name, email, amount, interestRate, reason } = req.body;
    if (!userId || !amount || !interestRate) return res.status(400).json({ error: 'Missing required fields' });

    const newRequest = {
      id: String(requestId++),
      userId,
      name,
      email,
      amount: Number(amount),
      interestRate: Number(interestRate),
      reason: reason || '',
      status: 'open',
      createdAt: new Date().toISOString(),
    };
    loanRequests.push(newRequest);
    res.status(201).json(newRequest);
  } catch (err) {
    console.error('Create request error:', err);
    res.status(500).json({ error: 'Failed to create loan request' });
  }
});

// Get requests for a user
router.get('/mine', async (req, res) => {
  try {
    const userId = req.query.userId;
    if (!userId) return res.status(400).json({ error: 'userId query required' });
    const items = loanRequests.filter(r => r.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(items);
  } catch (err) {
    console.error('Get mine error:', err);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

// Get all open requests (for lenders)
router.get('/', async (req, res) => {
  try {
    const items = loanRequests.filter(r => r.status === 'open').sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(items);
  } catch (err) {
    console.error('Get all error:', err);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

// Get request details
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const item = loanRequests.find(r => r.id === id);
    if (!item) return res.status(404).json({ error: 'Request not found' });
    res.json(item);
  } catch (err) {
    console.error('Get request error:', err);
    res.status(500).json({ error: 'Failed to fetch request' });
  }
});

module.exports = router;
