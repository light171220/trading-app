export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 6;
};

export const validatePhone = (phone) => {
  const phoneRegex = /^\+?[\d\s\-()]{10,}$/;
  return phoneRegex.test(phone);
};

export const validateRequired = (value) => {
  return value !== null && value !== undefined && value.toString().trim() !== '';
};

export const validateNumber = (value, min = 0, max = Infinity) => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= min && num <= max;
};

export const validatePositiveNumber = (value) => {
  return validateNumber(value, 0.01);
};

export const validateInteger = (value, min = 0, max = Infinity) => {
  const num = parseInt(value);
  return !isNaN(num) && num >= min && num <= max && num.toString() === value.toString();
};

export const validateName = (name) => {
  return name && name.trim().length >= 2 && name.trim().length <= 50;
};

export const validateForm = (values, rules) => {
  const errors = {};

  Object.keys(rules).forEach(field => {
    const value = values[field];
    const fieldRules = rules[field];

    if (fieldRules.required && !validateRequired(value)) {
      errors[field] = fieldRules.requiredMessage || `${field} is required`;
      return;
    }

    if (!validateRequired(value)) return;

    if (fieldRules.email && !validateEmail(value)) {
      errors[field] = fieldRules.emailMessage || 'Invalid email address';
    }

    if (fieldRules.password && !validatePassword(value)) {
      errors[field] = fieldRules.passwordMessage || 'Password must be at least 6 characters';
    }

    if (fieldRules.phone && !validatePhone(value)) {
      errors[field] = fieldRules.phoneMessage || 'Invalid phone number';
    }

    if (fieldRules.number && !validateNumber(value, fieldRules.min, fieldRules.max)) {
      errors[field] = fieldRules.numberMessage || 'Invalid number';
    }

    if (fieldRules.positiveNumber && !validatePositiveNumber(value)) {
      errors[field] = fieldRules.positiveNumberMessage || 'Must be a positive number';
    }

    if (fieldRules.integer && !validateInteger(value, fieldRules.min, fieldRules.max)) {
      errors[field] = fieldRules.integerMessage || 'Must be a valid integer';
    }

    if (fieldRules.name && !validateName(value)) {
      errors[field] = fieldRules.nameMessage || 'Name must be 2-50 characters';
    }

    if (fieldRules.custom && !fieldRules.custom(value)) {
      errors[field] = fieldRules.customMessage || 'Invalid value';
    }
  });

  return errors;
};