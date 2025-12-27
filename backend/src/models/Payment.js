const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  relationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Relation', required: true },
  borrowerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  lenderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  // Payment Details
  amount: { type: Number, required: true },
  paymentMethod: {
    type: String,
    enum: ['online', 'cash'],
    required: true
  },
  
  // For Online Payments
  transactionId: String,
  scannerReference: String,
  receiptUrl: String,
  
  // For Cash Payments
  cashConfirmedByBorrower: { type: Boolean, default: false },
  cashConfirmedByLender: { type: Boolean, default: false },
  
  // Status
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'disputed'],
    default: 'pending'
  },
  
  // Verification
  approvedBy: mongoose.Schema.Types.ObjectId,
  rejectionReason: String,
  
  // Dispute
  disputeId: mongoose.Schema.Types.ObjectId,
  isDisputed: { type: Boolean, default: false },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
