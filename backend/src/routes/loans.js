const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const LoanRequest = require('../models/LoanRequest');
const LenderOffer = require('../models/LenderOffer');

// Create loan request
router.post('/request', authMiddleware, async (req, res) => {
  try {
    const { loanAmount, purpose, expectedInterestRate, loanDuration, primaryEmail, secondaryEmail, primaryPhone, alternatePhone } = req.body;
    
    const loanRequest = new LoanRequest({
      borrowerId: req.user.userId,
      loanAmount,
      purpose,
      expectedInterestRate,
      loanDuration,
      primaryEmail,
      secondaryEmail,
      primaryPhone,
      alternatePhone
    });
    
    await loanRequest.save();
    res.status(201).json(loanRequest);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get loan requests
router.get('/requests', async (req, res) => {
  try {
    const requests = await LoanRequest.find({ status: 'active' }).populate('borrowerId', '-pan -bankAccount');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create lender offer
router.post('/offer', authMiddleware, async (req, res) => {
  try {
    const { loanAmount, offeredInterestRate, loanDuration, primaryEmail, secondaryEmail, primaryPhone, alternatePhone } = req.body;
    
    const offer = new LenderOffer({
      lenderId: req.user.userId,
      loanAmount,
      offeredInterestRate,
      loanDuration,
      primaryEmail,
      secondaryEmail,
      primaryPhone,
      alternatePhone
    });
    
    await offer.save();
    res.status(201).json(offer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get lender offers
router.get('/offers', async (req, res) => {
  try {
    const offers = await LenderOffer.find({ status: 'active' }).populate('lenderId', '-pan -bankAccount');
    res.json(offers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
