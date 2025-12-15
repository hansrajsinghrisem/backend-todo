const express = require('express');
const router = express.Router();
const {
  signup,
  verifyOTP,
  resendOTP,
  login,
  forgotPassword,
  resetPassword
} = require('../controllers/authController');
const {
  signupValidation,
  loginValidation,
  verifyOTPValidation,
  emailValidation,
  resetPasswordValidation
} = require('../middleware/validation');
const { authLimiter, otpLimiter } = require('../middleware/rateLimiter');

router.post('/signup', authLimiter, signupValidation, signup);
router.post('/verify-otp', otpLimiter, verifyOTPValidation, verifyOTP);
router.post('/resend-otp', otpLimiter, emailValidation, resendOTP);
router.post('/login', authLimiter, loginValidation, login);
router.post('/forgot-password', authLimiter, emailValidation, forgotPassword);
router.post('/reset-password', authLimiter, resetPasswordValidation, resetPassword);

module.exports = router;
