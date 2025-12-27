const mongoose = require('mongoose');

const relationSchema = new mongoose.Schema({
  borrowerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  lenderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  loanRequestId: mongoose.Schema.Types.ObjectId,
  lenderOfferId: mongoose.Schema.Types.ObjectId,
  
  // Loan Details
  loanAmount: { type: Number, required: true },
  interestRate: { type: Number, required: true },
  loanDuration: { type: Number, required: true }, // In months
  
  // Agreement
  agreementId: mongoose.Schema.Types.ObjectId,
  agreementSigned: { type: Boolean, default: false },
  borrowerSigned: { type: Boolean, default: false },
  lenderSigned: { type: Boolean, default: false },
  signatureDate: Date,
  
  // Loan Status
  status: {
    type: String,
    enum: ['active', 'completed', 'defaulted', 'disputed'],
    default: 'active'
  },
  
  // Repayment Info
  startDate: Date,
  expectedEndDate: Date,
  amountPaid: { type: Number, default: 0 },
  remainingAmount: { type: Number },
  
  // Payment Schedule
  paymentFrequency: {
    type: String,
    enum: ['monthly', 'quarterly', 'half-yearly', 'yearly'],
    default: 'monthly'
  },
  nextPaymentDate: Date,
  
  // Extension
  extensionRequested: { type: Boolean, default: false },
  extensionDays: Number,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Relation', relationSchema);
