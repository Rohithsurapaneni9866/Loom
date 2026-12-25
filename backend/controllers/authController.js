const User = require('../models/User');
const OTP = require('../models/OTP');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const sendEmail = require('../utils/sendEmail');
const sendSMS = require('../utils/sendSMS');
// Helper to generate 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// 1a. Send Registration OTP (Step 1 of registration)
exports.sendRegistrationOTP = async (req, res) => {
    try {
        const { email, phone } = req.body;

        if (!email) {
            return res.status(400).json({ message: 'Email is required.' });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ $or: [{ email }, ...(phone ? [{ phone }] : [])] });
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email or phone already exists.' });
        }

        // Generate OTP and save
        const otp = generateOTP();
        await OTP.deleteMany({ email, phone: phone || undefined });
        await OTP.create({
            email,
            phone: phone || undefined,
            otp,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
            isUsed: false
        });

        // Send OTP via email
        await sendEmail(
            email,
            'Your Loom Registration OTP',
            `Your OTP for Loom registration is: ${otp}. It is valid for 5 minutes. Do not share this code with anyone.`
        );

        res.status(200).json({ message: 'OTP sent to your email address.' });

    } catch (error) {
        console.error('Error sending registration OTP:', error);
        res.status(500).json({ message: 'Error sending OTP', error: error.message });
    }
};

// 1b. Verify OTP and Complete Registration (Step 2 of registration)
exports.verifyAndRegister = async (req, res) => {
    try {
        const { name, email, phone, password, role, otp } = req.body;

        if (!email || !otp) {
            return res.status(400).json({ message: 'Email and OTP are required.' });
        }
        if (!phone) {
            return res.status(400).json({ message: 'Phone number is required.' });
        }

        // Find valid OTP
        const otpRecord = await OTP.findOne({
            email,
            otp,
            isUsed: false,
            expiresAt: { $gt: new Date() }
        });

        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid or expired OTP. Please request a new one.' });
        }

        // Check if user already exists (double-check)
        let user = await User.findOne({ $or: [{ email }, { phone }] });
        if (user) {
            return res.status(400).json({ message: 'User with this email or phone already exists.' });
        }

        // Mark OTP as used
        otpRecord.isUsed = true;
        await otpRecord.save();

        // Create user
        const hashedPassword = await bcrypt.hash(password, 10);
        user = new User({ name, email, phone, password: hashedPassword, role, isVerified: true });
        await user.save();

        // Clean up used OTPs
        await OTP.deleteMany({ email });

        res.status(200).json({ message: 'Registration successful. You can now login.' });

    } catch (error) {
        console.error('Error in registration:', error);
        res.status(500).json({ message: 'Error in registration', error: error.message });
    }
};

// 2. Legacy Register (kept for backward compatibility - direct registration without OTP)
exports.register = async (req, res) => {
    try {
        const { name, email, phone, password, role } = req.body;

        if (!phone) {
            return res.status(400).json({ message: 'Phone number is required.' });
        }

        let user = await User.findOne({ $or: [{ email }, { phone }] });
        if (user) {
            return res.status(400).json({ message: 'User with this email or phone already exists.' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        user = new User({ name, email, phone, password: hashedPassword, role, isVerified: true });
        await user.save();

        res.status(200).json({ message: 'Registration successful. You can now login.' });

    } catch (error) {
        res.status(500).json({ message: 'Error in registration', error: error.message });
    }
};

// 3. Login
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secret123', { expiresIn: '1d' });

        res.status(200).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// 4. Forgot Password - Request OTP
exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email, isVerified: true });

        if (!user) return res.status(400).json({ message: 'User with this verified email does not exist.' });

        const otp = generateOTP();
        await OTP.deleteMany({ email });
        await OTP.create({
            email,
            otp,
            expiresAt: new Date(Date.now() + 5 * 60 * 1000),
            isUsed: false
        });

        await sendEmail(email, 'Your Loom Password Reset OTP', `Your OTP for resetting password is ${otp}. It is valid for 5 minutes. Do not share this code with anyone.`);

        res.status(200).json({ message: 'OTP sent to email for password reset.' });
    } catch (error) {
        res.status(500).json({ message: 'Error requesting password reset', error: error.message });
    }
};

// 5. Reset Password using OTP
exports.resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;

        const otpRecord = await OTP.findOne({
            email,
            otp,
            isUsed: false,
            expiresAt: { $gt: new Date() }
        });
        if (!otpRecord) return res.status(400).json({ message: 'Invalid or expired OTP.' });

        // Mark OTP as used
        otpRecord.isUsed = true;
        await otpRecord.save();

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await User.findOneAndUpdate({ email }, { password: hashedPassword });
        await OTP.deleteMany({ email }); // clear OTPs

        res.status(200).json({ message: 'Password reset successful. You can now login.' });
    } catch (error) {
        res.status(500).json({ message: 'Error resetting password', error: error.message });
    }
};
