const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  plan: { type: String, enum: ['free', 'premium'], default: 'free' },
  subscriptionStatus: { type: String, enum: ['active', 'past_due', 'canceled', 'none'], default: 'none' },
  stripeCustomerId: { type: String, default: null },
  stripeSubscriptionId: { type: String, default: null }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
