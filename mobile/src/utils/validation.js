export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 8;
};

export const validatePhoneNumber = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
};

export const validateWeight = (weight) => {
  const weightNum = parseFloat(weight);
  return !isNaN(weightNum) && weightNum >= 20 && weightNum <= 300;
};

export const validateCalories = (calories) => {
  const caloriesNum = parseInt(calories);
  return !isNaN(caloriesNum) && caloriesNum >= 0 && caloriesNum <= 10000;
};

export default {
  validateEmail,
  validatePassword,
  validatePhoneNumber,
  validateWeight,
  validateCalories,
};
