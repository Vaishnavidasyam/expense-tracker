const mongoose = require('mongoose');

const FamilyGroupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  admin: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    role: { type: String, enum: ['admin', 'member'], default: 'member' }
  }],
  sharedBudgets: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Budget' }],
  inviteCode: { type: String, unique: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FamilyGroup', FamilyGroupSchema);
