const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  // Basic Info
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  
  // PAN & Identity (Encrypted in production)
  pan: { type: String, required: true, unique: true },
  verified: { type: Boolean, default: false },
  
  // Auto-filled after PAN verification
  name: { type: String },
  dateOfBirth: { type: Date },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  phoneNumber: { type: String },
  
  // Additional Contact Details
  primaryEmail: { type: String },
  alternateEmail: { type: String },
  alternatePhone: { type: String },
  
  // Role Management
  role: { type: String, enum: ['borrower', 'lender', 'admin'], default: 'borrower' },
  activeRole: { type: String, enum: ['borrower', 'lender'], default: 'borrower' },
  
  // KYC & Compliance
  kycCompleted: { type: Boolean, default: false },
  documentVerified: { type: Boolean, default: false },
  
  // Rating & Trust
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalRatings: { type: Number, default: 0 },
  trustScore: { type: Number, default: 0 },
  
  // Flags
  flags: [{
    reason: String,
    flaggedBy: mongoose.Schema.Types.ObjectId,
    date: { type: Date, default: Date.now }
  }],
  
  // Account Status
  isActive: { type: Boolean, default: true },
  isSuspended: { type: Boolean, default: false },
  
  // Payment Information (Encrypted in production)
  bankAccount: { type: String },
  accountHolderName: { type: String },
  ifscCode: { type: String },
  
  // Premium Status
  isPremium: { type: Boolean, default: false },
  premiumExpiryDate: Date,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(parseInt(process.env.BCRYPT_ROUNDS) || 10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(password) {
  return await bcrypt.compare(password, this.password);
};

// Hide sensitive fields
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  delete user.pan;
  delete user.bankAccount;
  return user;
};

module.exports = mongoose.model('User', userSchema);
