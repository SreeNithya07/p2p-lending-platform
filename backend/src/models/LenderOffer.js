const mongoose = require('mongoose');

const lenderOfferSchema = new mongoose.Schema({
  lenderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Shared Fields
  name: String,
  dateOfBirth: Date,
  gender: String,
  phoneNumber: String,
  
  // Offer Details
  loanAmount: { type: Number, required: true },
  offeredInterestRate: { type: Number, required: true }, // Annual percentage
  loanDuration: { type: Number, required: true }, // In months
  
  // Contact Details
  primaryEmail: String,
  secondaryEmail: String,
  primaryPhone: String,
  alternatePhone: String,
  
  // Status
  status: {
    type: String,
    enum: ['active', 'matched', 'rejected', 'completed', 'cancelled'],
    default: 'active'
  },
  
  // Matched Borrower (if any)
  matchedBorrowerId: mongoose.Schema.Types.ObjectId,
  matchedRequestId: mongoose.Schema.Types.ObjectId,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('LenderOffer', lenderOfferSchema);
