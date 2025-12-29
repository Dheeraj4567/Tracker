import express from 'express';
import { body } from 'express-validator';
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
    body('exercise_type').notEmpty().trim(),
    body('duration').isInt({ min: 1 }),
    body('intensity').optional().isIn(['low', 'moderate', 'high', 'extreme']),
    body('date').optional().isDate(),
    validate
  ],
  logWorkout
);

router.get('/', getWorkouts);

router.post('/calculate-calories', calculateCalories);

router.delete('/:id', deleteWorkout);

export default router;
