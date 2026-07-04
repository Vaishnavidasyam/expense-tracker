const mongoose = require('mongoose');

const AIInsightSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  content: { type: String, required: true },
  type: { type: String, enum: ['saving', 'spending', 'budget', 'prediction'], required: true },
  score: { type: Number, min: 0, max: 100 },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AIInsight', AIInsightSchema);
