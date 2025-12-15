const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT, 10),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD
    }
  });
};

const sendOTPEmail = async (email, otp, type = 'verification') => {
  const transporter = createTransporter();
  
  const subjects = {
    verification: 'Verify Your Email - Todo App',
    reset: 'Password Reset OTP - Todo App'
  };
  
  const messages = {
    verification: `Your verification OTP is: ${otp}. This OTP expires in 10 minutes.`,
    reset: `Your password reset OTP is: ${otp}. This OTP expires in 10 minutes.`
  };
  
  const mailOptions = {
    from: `"Todo App" <${process.env.SMTP_EMAIL}>`,
    to: email,
    subject: subjects[type],
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">${type === 'verification' ? 'Email Verification' : 'Password Reset'}</h2>
        <p style="font-size: 16px; color: #555;">${messages[type]}</p>
        <div style="background-color: #f4f4f4; padding: 20px; text-align: center; margin: 20px 0;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #333;">${otp}</span>
        </div>
        <p style="font-size: 14px; color: #888;">If you didn't request this, please ignore this email.</p>
      </div>
    `
  };
  
  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Email sending error:', error.message);
    throw new Error('Failed to send email. Please check SMTP configuration.');
  }
};

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

module.exports = { sendOTPEmail, generateOTP };
