const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  otp: { type: String, required: true },
  expiration: { type: Date, required: true },
  attempts: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('OTP', otpSchema);
