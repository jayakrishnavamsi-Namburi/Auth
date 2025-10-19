const User = require('../models/User');
const { hashPassword, comparePassword } = require('../utils/hashPassword');
const { generateToken } = require('../utils/jwtToken');
const { generateOTP } = require('../utils/otpGenerator');
const nodemailer = require('nodemailer');
const { validateUsername, validateEmail, validatePassword } = require('../middlewares/validateInput');

// Email transporter
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Signup
exports.signup = async (req, res) => {
  const { name, email, username, password } = req.body;
  try {
    if (!validateUsername(username)) return res.status(400).json({ msg: 'Invalid username' });
    if (!validateEmail(email)) return res.status(400).json({ msg: 'Invalid email' });
    if (!validatePassword(password)) return res.status(400).json({ msg: 'Weak password' });

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) return res.status(400).json({ msg: 'Email or username exists' });

    const hashedPassword = await hashPassword(password);
    const otp = generateOTP(parseInt(process.env.OTP_LENGTH));
    const otpExpiry = Date.now() + parseInt(process.env.OTP_EXPIRY);

    const user = await User.create({ name, email, username, password: hashedPassword, otp, otpExpiry });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Verify Your Email',
      text: `Your OTP is ${otp}, valid for 5 minutes`
    });

    res.status(201).json({ msg: 'User created. OTP sent to email.' });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Verify OTP
exports.verifyOTP = async (req, res) => {
  const { email, otp } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: 'User not found' });

    if (user.otp !== otp) return res.status(400).json({ msg: 'Invalid OTP' });
    if (Date.now() > user.otpExpiry) return res.status(400).json({ msg: 'OTP expired' });

    user.otp = null;
    user.otpExpiry = null;
    await user.save();

    const token = generateToken(user);
    res.status(200).json({ msg: 'OTP verified', token });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: 'User not found' });

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });

    const token = generateToken(user);
    res.status(200).json({ msg: 'Login successful', token });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
