const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const OtpVerification = require('../models/OtpVerification');
const { generateToken, protect } = require('../middleware/auth');
const { sendOTPEmail } = require('../utils/email');

// Tạo OTP 6 số ngẫu nhiên
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// POST /api/auth/send-otp
router.post('/send-otp', [
  body('email').isEmail().withMessage('Email không hợp lệ'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  try {
    const email = req.body.email.toLowerCase().trim();
    await OtpVerification.deleteMany({ email });
    const otp = generateOTP();
    await OtpVerification.create({ email, otp });
    await sendOTPEmail(email, otp);
    res.json({ success: true, message: 'OTP đã được gửi đến email', email });
  } catch (error) {
    console.error('send-otp error:', error);
    res.status(500).json({ success: false, message: 'Lỗi khi gửi OTP' });
  }
});

// POST /api/auth/register
router.post('/register', [
  body('name').trim().notEmpty().withMessage('Vui lòng nhập họ tên'),
  body('email').isEmail().withMessage('Email không hợp lệ'),
  body('password').isLength({ min: 6 }).withMessage('Mật khẩu ít nhất 6 ký tự'),
  body('otp').isLength({ min: 6, max: 6 }).withMessage('Mã OTP không hợp lệ'),
  body('phone').optional({ checkFalsy: true }),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  try {
    const { name, password, otp } = req.body;
    const email = req.body.email.toLowerCase().trim();
    const phone = req.body.phone || undefined;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Email đã được đăng ký' });
    }
    if (phone) {
      const existingPhone = await User.findOne({ phone });
      if (existingPhone) {
        return res.status(400).json({ success: false, message: 'Số điện thoại đã được sử dụng' });
      }
    }

    const otpRecord = await OtpVerification.findOne({ email });
    if (!otpRecord) {
      return res.status(400).json({ success: false, message: 'OTP đã hết hạn. Vui lòng gửi lại' });
    }
    if (otpRecord.otp !== otp) {
      return res.status(400).json({ success: false, message: 'Mã OTP không đúng' });
    }
    await OtpVerification.deleteMany({ email });

    const userData = { name, email, password, isVerified: true };
    if (phone) userData.phone = phone;
    const user = await User.create(userData);
    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      data: {
        _id: user._id, name: user.name,
        email: user.email, phone: user.phone || null,
        avatar: user.avatar, role: user.role,
        isVerified: user.isVerified, token,
      },
    });
  } catch (error) {
    console.error('register error:', error);
    res.status(500).json({ success: false, message: 'Lỗi đăng ký tài khoản' });
  }
});

// POST /api/auth/login - đăng nhập bằng SĐT hoặc Email + mật khẩu
router.post('/login', [
  body('identifier').notEmpty().withMessage('Vui lòng nhập số điện thoại hoặc email'),
  body('password').notEmpty().withMessage('Vui lòng nhập mật khẩu'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  try {
    const { identifier, password } = req.body;
    const isEmail = identifier.includes('@');
    let user;
    if (isEmail) {
      user = await User.findOne({ email: identifier.toLowerCase().trim() }).select('+password');
    } else {
      // đăng nhập bằng SĐT (nếu user có phone)
      user = await User.findOne({ phone: identifier.trim() }).select('+password');
    }
    if (!user) {
      return res.status(401).json({ success: false, message: 'Tài khoản không tồn tại' });
    }
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Mật khẩu không đúng' });
    }
    const token = generateToken(user._id);
    res.json({
      success: true,
      data: {
        _id: user._id, name: user.name, phone: user.phone,
        email: user.email || null, avatar: user.avatar,
        role: user.role, isVerified: user.isVerified, token,
      },
    });
  } catch (error) {
    console.error('login error:', error);
    res.status(500).json({ success: false, message: 'Lỗi đăng nhập' });
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  res.json({ success: true, data: req.user });
});

module.exports = router;
