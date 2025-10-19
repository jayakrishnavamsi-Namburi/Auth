const { verifyCaptcha } = require('../services/captchaService');

const captchaMiddleware = async (req, res, next) => {
  const { captchaToken } = req.body;
  if (!captchaToken) return res.status(400).json({ msg: 'Captcha token is missing' });

  try {
    const isHuman = await verifyCaptcha(captchaToken);
    if (!isHuman) return res.status(400).json({ msg: 'Captcha verification failed' });
    next();
  } catch (error) {
    res.status(500).json({ msg: 'Captcha verification error' });
  }
};

module.exports = captchaMiddleware;
