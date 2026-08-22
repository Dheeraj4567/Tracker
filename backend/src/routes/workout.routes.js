import express from 'express';
import { body, query } from 'express-validator';
import { validate } from '../middleware/validator.js';
import { authenticate } from '../middleware/auth.js';
import {
  logWorkout,
  getWorkouts,
  calculateCalories,
  deleteWorkout
} from '../controllers/workout.controller.js';

const router = express.Router();

router.use(authenticate);

router.post(
  '/',
  [
    body('exercise_type').isString().trim().isLength({ min: 1, max: 80 }),
    body('duration').isInt({ min: 1, max: 1440 }),
    body('intensity').optional().isIn(['low', 'moderate', 'high', 'extreme']),
    body('date').optional().isISO8601(),
    body('notes').optional().isString().trim().isLength({ max: 500 }),
    validate
  ],
  logWorkout
);

router.get(
  '/',
  [
    query('startDate').optional().isISO8601(),
    query('endDate').optional().isISO8601(),
    query('limit').optional().isInt({ min: 1, max: 365 }),
    validate
  ],
  getWorkouts
);

router.post('/calculate-calories', calculateCalories);

router.delete('/:id', deleteWorkout);

export default router;
