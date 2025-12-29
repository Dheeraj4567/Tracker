const MET_VALUES = {
  'walking': 3.5,
  'running': 8.0,
  'cycling': 7.5,
  'swimming': 6.0,
  'yoga': 2.5,
  'weight training': 6.0,
  'hiit': 8.0,
  'dancing': 4.5,
  'basketball': 6.5,
  'football': 7.0,
  'tennis': 7.3,
  'badminton': 5.5,
  'gym': 5.5,
  'cardio': 7.0,
  'aerobics': 6.5
};

const INTENSITY_MULTIPLIERS = {
  'low': 0.7,
  'moderate': 1.0,
  'high': 1.3,
  'extreme': 1.6
};

export const calculateCaloriesBurned = (exerciseType, duration, weight = 70, intensity = 'moderate') => {
  const normalizedType = exerciseType.toLowerCase();
  
  let met = 5.5;
  for (const [key, value] of Object.entries(MET_VALUES)) {
    if (normalizedType.includes(key)) {
      met = value;
      break;
    }
  }

  const intensityMultiplier = INTENSITY_MULTIPLIERS[intensity] || 1.0;

  const calories = (met * weight * (duration / 60) * intensityMultiplier);

  return Math.round(calories);
};

export const calculateBMR = (weight, height, age, gender) => {
  if (gender === 'male') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
};

export const calculateTDEE = (bmr, activityLevel) => {
  const activityMultipliers = {
    'sedentary': 1.2,
    'light': 1.375,
    'moderate': 1.55,
    'active': 1.725,
    'very_active': 1.9
  };

  return Math.round(bmr * (activityMultipliers[activityLevel] || 1.55));
};

export default {
  calculateCaloriesBurned,
  calculateBMR,
  calculateTDEE
};
