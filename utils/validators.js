const validatePassword = (password) => {
  const minLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasLowercase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  
  const errors = [];
  if (!minLength) errors.push('Password must be at least 8 characters');
  if (!hasUppercase) errors.push('Password must contain at least one uppercase letter');
  if (!hasLowercase) errors.push('Password must contain at least one lowercase letter');
  if (!hasNumber) errors.push('Password must contain at least one number');
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

const validateEmail = (email) => {
  const emailRegex = /^\S+@\S+\.\S+$/;
  return emailRegex.test(email);
};

const sanitizeUser = (user) => {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    isVerified: user.isVerified
  };
};

module.exports = { validatePassword, validateEmail, sanitizeUser };
