const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
  relationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Relation', required: true },
  ratedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ratedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  
  rating: { type: Number, required: true, min: 1, max: 5 },
  review: String,
  
  loanCompleted: { type: Boolean, default: true },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Rating', ratingSchema);
