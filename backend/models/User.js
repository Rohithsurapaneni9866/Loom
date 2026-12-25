const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['admin', 'teacher', 'parent', 'student'], default: 'student' },
    isVerified: { type: Boolean, default: false } // To track if email & phone are verified
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
