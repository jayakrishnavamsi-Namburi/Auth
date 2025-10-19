const User = require('../models/User');
const { hashPassword } = require('../utils/hashPassword');
const { sendEmail } = require('../services/emailService');
const crypto = require('crypto');

// Forgot password - send reset link
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: 'User not found' });

    // Generate a reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetExpiry = Date.now() + 3600000; // 1 hour

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpire = resetExpiry;
    await user.save();

    const resetUrl = `https://yourfrontend.com/reset-password/${resetToken}`;
    await sendEmail(email, 'Password Reset', `Reset your password using this link: ${resetUrl}`);

    res.status(200).json({ msg: 'Password reset email sent' });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

// Reset password
exports.resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  try {
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpire: { $gt: Date.now() }
    });
    if (!user) return res.status(400).json({ msg: 'Invalid or expired token' });

    user.password = await hashPassword(newPassword);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.status(200).json({ msg: 'Password reset successfully' });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
