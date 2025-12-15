const rateLimit = require('express-rate-limit');

const createRateLimiter = (windowMs, max, message) => {
  return rateLimit({
    windowMs,
    max,
    message: {
      success: false,
      message: message || 'Too many requests. Please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false
  });
};

const authLimiter = createRateLimiter(
  15 * 60 * 1000,
  5,
  'Too many authentication attempts. Please try again in 15 minutes.'
);

const otpLimiter = createRateLimiter(
  15 * 60 * 1000,
  3,
  'Too many OTP requests. Please try again in 15 minutes.'
);

const taskLimiter = createRateLimiter(
  15 * 60 * 1000,
  50,
  'Too many requests. Please try again in 15 minutes.'
);

const generalLimiter = createRateLimiter(
  15 * 60 * 1000,
  100,
  'Too many requests. Please try again in 15 minutes.'
);

module.exports = {
  authLimiter,
  otpLimiter,
  taskLimiter,
  generalLimiter
};
