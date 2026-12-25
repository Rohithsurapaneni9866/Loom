const express = require('express');
const router = express.Router();
const { register, login, forgotPassword, resetPassword, sendRegistrationOTP, verifyAndRegister } = require('../controllers/authController');

// Registration with OTP verification (2-step)
router.post('/send-registration-otp', sendRegistrationOTP);
router.post('/verify-and-register', verifyAndRegister);

// Legacy direct registration (backward compatibility)
router.post('/register', register);

// Login
router.post('/login', login);

// Password reset
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);


module.exports = router;
