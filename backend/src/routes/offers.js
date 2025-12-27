const express = require('express');
const router = express.Router();

// Simple in-memory store (temporary - replace with MongoDB model later)
const offers = [];
let offerId = 1;

// Create an offer (lender)
router.post('/', async (req, res) => {
  try {
    const { lenderId, lenderName, lenderEmail, requestId, amount, interestRate, rules } = req.body;
    if (!lenderId || !amount || !interestRate) return res.status(400).json({ error: 'Missing required fields' });

    const newOffer = {
      id: String(offerId++),
      lenderId,
      lenderName,
      lenderEmail,
      requestId,
      amount: Number(amount),
      interestRate: Number(interestRate),
      rules: rules || '',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    offers.push(newOffer);
    res.status(201).json(newOffer);
  } catch (err) {
    console.error('Create offer error:', err);
    res.status(500).json({ error: 'Failed to create offer' });
  }
});

// Get offers by lender
router.get('/mine', async (req, res) => {
  try {
    const lenderId = req.query.lenderId;
    if (!lenderId) return res.status(400).json({ error: 'lenderId query required' });
    const items = offers.filter(o => o.lenderId === lenderId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(items);
  } catch (err) {
    console.error('Get mine offers error:', err);
    res.status(500).json({ error: 'Failed to fetch offers' });
  }
});

// Get offers for a request
router.get('/byRequest/:requestId', async (req, res) => {
  try {
    const requestId = req.params.requestId;
    const items = offers.filter(o => o.requestId === requestId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(items);
  } catch (err) {
    console.error('Get offers by request error:', err);
    res.status(500).json({ error: 'Failed to fetch offers' });
  }
});

// Get offer details
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const item = offers.find(o => o.id === id);
    if (!item) return res.status(404).json({ error: 'Offer not found' });
    res.json(item);
  } catch (err) {
    console.error('Get offer error:', err);
    res.status(500).json({ error: 'Failed to fetch offer' });
  }
});

module.exports = router;
