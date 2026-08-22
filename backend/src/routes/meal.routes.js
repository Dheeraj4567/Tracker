import express from 'express';
import { body, query } from 'express-validator';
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
    body('meal_name').isString().trim().isLength({ min: 1, max: 120 }),
    body('protein_g').isFloat({ min: 0, max: 1000 }),
    body('calories').isInt({ min: 0, max: 10000 }),
    body('carbs_g').optional().isFloat({ min: 0, max: 1000 }),
    body('fat_g').optional().isFloat({ min: 0, max: 1000 }),
    body('meal_type').optional().isIn(['breakfast', 'lunch', 'dinner', 'snack']),
    body('date').optional().isISO8601(),
    body('notes').optional().isString().trim().isLength({ max: 500 }),
    validate
  ],
  logMeal
);

router.get(
  '/',
  [
    query('startDate').optional().isISO8601(),
    query('endDate').optional().isISO8601(),
    query('meal_type').optional().isIn(['breakfast', 'lunch', 'dinner', 'snack']),
    query('limit').optional().isInt({ min: 1, max: 365 }),
    validate
  ],
  getMeals
);

router.get('/nutrition-summary', getNutritionSummary);

router.get('/indian-meals', searchIndianMeals);

router.delete('/:id', deleteMeal);

export default router;
