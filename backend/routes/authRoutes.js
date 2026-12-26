const express = require('express');
const router = express.Router();
const { register, login, forgotPassword, resetPassword, sendRegistrationOTP, verifyAndRegister } = require('../controllers/authController');

// Public signup can use the model's default student role or a non-admin role.
function requirePublicRole(req, res, next) {
    const role = req.body?.role;
    if (role !== undefined && !['student', 'parent', 'teacher'].includes(role)) {
        return res.status(403).json({ message: 'This role is not available for public registration.' });
    }
    next();
}

// Registration with OTP verification (2-step)
router.post('/send-registration-otp', sendRegistrationOTP);
router.post('/verify-and-register', requirePublicRole, verifyAndRegister);

// Legacy direct registration (backward compatibility)
router.post('/register', requirePublicRole, register);

// Login
router.post('/login', login);

// Password reset
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);


module.exports = router;
