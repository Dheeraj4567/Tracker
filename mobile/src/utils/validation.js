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

export function validateWeightForm({ weight, date }) {
  const errors = {};
  const value = Number(weight);
  if (!String(weight || '').trim() || Number.isNaN(value)) errors.weight = 'Enter a valid weight';
  else if (value < 20 || value > 350) errors.weight = 'Use 20 to 350 kg';
  if (date && Number.isNaN(new Date(`${date}T00:00:00`).getTime())) errors.date = 'Enter YYYY-MM-DD';
  return errors;
}

export function validateWorkout({ duration }) {
  const errors = {};
  const minutes = Number(duration);
  if (!Number.isInteger(minutes) || minutes <= 0 || minutes > 1440) errors.duration = 'Use 1 to 1440 minutes';
  return errors;
}

export function validateMeal({ meal_name, protein_g, calories, carbs_g = '', fat_g = '' }) {
  const errors = {};
  if (!meal_name?.trim()) errors.meal_name = 'Meal name is required';
  if (!isNumberIn(protein_g, 0, 1000)) errors.protein_g = 'Use 0 to 1000 g';
  if (!isIntegerIn(calories, 0, 10000)) errors.calories = 'Use 0 to 10000 calories';
  if (carbs_g !== '' && !isNumberIn(carbs_g, 0, 1000)) errors.carbs_g = 'Use 0 to 1000 g';
  if (fat_g !== '' && !isNumberIn(fat_g, 0, 1000)) errors.fat_g = 'Use 0 to 1000 g';
  return errors;
}

function isNumberIn(value, min, max) {
  const numberValue = Number(value);
  return String(value ?? '').trim() !== '' && !Number.isNaN(numberValue) && numberValue >= min && numberValue <= max;
}

function isIntegerIn(value, min, max) {
  return isNumberIn(value, min, max) && Number.isInteger(Number(value));
}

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
  validateWeightForm,
  validateWorkout,
  validateMeal,
};
