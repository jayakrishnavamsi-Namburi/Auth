module.exports = {
  OTP_LENGTH: parseInt(process.env.OTP_LENGTH) || 6,
  OTP_EXPIRY: parseInt(process.env.OTP_EXPIRY) || 300000, // 5 minutes
  OTP_MAX_ATTEMPTS: parseInt(process.env.OTP_MAX_ATTEMPTS) || 3
};
