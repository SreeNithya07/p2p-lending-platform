const mongoose = require('mongoose');

const loanRequestSchema = new mongoose.Schema({
  borrowerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Shared Fields (Auto-filled from user profile)
  name: String,
  dateOfBirth: Date,
  gender: String,
  phoneNumber: String,
  
  // Loan Details
  loanAmount: { type: Number, required: true },
  purpose: { type: String }, // Optional
  expectedInterestRate: { type: Number }, // Annual percentage
  loanDuration: { type: Number }, // In months
  
  // Contact Details
  primaryEmail: String,
  secondaryEmail: String,
  primaryPhone: String,
  alternatePhone: String,
  
  // Status
  status: {
    type: String,
    enum: ['active', 'matched', 'rejected', 'completed', 'defaulted'],
    default: 'active'
  },
  
  // Matched Lender (if any)
  matchedLenderId: mongoose.Schema.Types.ObjectId,
  matchedOfferId: mongoose.Schema.Types.ObjectId,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('LoanRequest', loanRequestSchema);
