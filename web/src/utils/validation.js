export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!emailPattern.test(email || '')) errors.email = 'Enter a valid email address';
  if (!password) errors.password = 'Password is required';
  return errors;
}

export function validateSignup({ name, email, password, confirmPassword }) {
  const errors = {};
  if (!name?.trim()) errors.name = 'Name is required';
  if (!emailPattern.test(email || '')) errors.email = 'Enter a valid email address';
  if (!password || password.length < 8) errors.password = 'Use at least 8 characters';
  else if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) errors.password = 'Include letters and numbers';
  if (confirmPassword !== password) errors.confirmPassword = 'Passwords do not match';
  return errors;
}

export function validateWeight({ weight, date }) {
  const errors = {};
  const value = Number(weight);
  if (!weight?.toString().trim() || Number.isNaN(value)) errors.weight = 'Enter a valid number';
  else if (value < 20 || value > 350) errors.weight = 'Use a value between 20 and 350 kg';
  if (date && new Date(`${date}T00:00:00`) > new Date()) errors.date = 'Date cannot be in the future';
  return errors;
}
