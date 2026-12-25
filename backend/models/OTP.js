const mongoose = require('mongoose');

const otpSchema = new mongoose.Schema({
    email: { type: String }, // Store email
    phone: { type: String }, // Store phone
    otp: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    expiresAt: { type: Date },
    isUsed: { type: Boolean, default: false }
});

otpSchema.index({ createdAt: 1 }, { expireAfterSeconds: 300 });
module.exports = mongoose.model('OTP', otpSchema);
