import express from 'express';
import { body } from 'express-validator';
import { validate } from '../middleware/validator.js';
import { authenticate } from '../middleware/auth.js';
import {
  logMeal,
  getMeals,
  getNutritionSummary,
  searchIndianMeals,
  deleteMeal
} from '../controllers/meal.controller.js';

const router = express.Router();

router.use(authenticate);

router.post(
  '/',
  [
    body('meal_name').notEmpty().trim(),
    body('protein_g').isFloat({ min: 0 }),
    body('calories').isInt({ min: 0 }),
    body('carbs_g').optional().isFloat({ min: 0 }),
    body('fat_g').optional().isFloat({ min: 0 }),
    body('meal_type').optional().isIn(['breakfast', 'lunch', 'dinner', 'snack']),
    body('date').optional().isDate(),
    validate
  ],
  logMeal
);

router.get('/', getMeals);

router.get('/nutrition-summary', getNutritionSummary);

router.get('/indian-meals', searchIndianMeals);

router.delete('/:id', deleteMeal);

export default router;
