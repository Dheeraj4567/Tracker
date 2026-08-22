import {
  validateEmail,
  validatePassword,
  validateWeightForm,
  validateWorkout,
  validateMeal,
} from '../../utils/validation';

describe('mobile validation edge cases', () => {
  test('rejects malformed credentials', () => {
    expect(validateEmail('not-an-email')).toBe(false);
    expect(validatePassword('short1')).toBe(false);
    expect(validatePassword('longer-password-1')).toBe(true);
  });

  test('bounds weight and rejects future or malformed dates', () => {
    expect(validateWeightForm({ weight: 'abc' }).weight).toBeTruthy();
    expect(validateWeightForm({ weight: '10' }).weight).toBeTruthy();
    expect(validateWeightForm({ weight: '72.5' })).toEqual({});
    expect(validateWeightForm({ weight: '72.5', date: '2026-13-99' }).date).toBeTruthy();
  });

  test('bounds workouts and meal macros', () => {
    expect(validateWorkout({ duration: 0 }).duration).toBeTruthy();
    expect(validateWorkout({ duration: 1441 }).duration).toBeTruthy();
    expect(validateWorkout({ duration: 45 })).toEqual({});

    const meal = { meal_name: '', protein_g: '-1', calories: '1.5', carbs_g: 'abc', fat_g: '' };
    const errors = validateMeal(meal);
    ['meal_name', 'protein_g', 'calories', 'carbs_g'].forEach((field) => expect(errors[field]).toBeTruthy());
    expect(errors.fat_g).toBeUndefined();
  });
});
