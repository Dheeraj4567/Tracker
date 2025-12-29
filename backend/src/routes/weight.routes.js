import express from 'express';
import { body } from 'express-validator';
import { validate } from '../middleware/validator.js';
import { authenticate } from '../middleware/auth.js';
import {
  logWeight,
  getWeightLogs,
  getWeightAnalytics,
  deleteWeightLog
} from '../controllers/weight.controller.js';

const router = express.Router();

router.use(authenticate);

router.post(
  '/',
  [
    body('weight').isFloat({ min: 20, max: 300 }),
    body('date').optional().isDate(),
    body('notes').optional().trim(),
    validate
  ],
  logWeight
);

router.get('/', getWeightLogs);

router.get('/analytics', getWeightAnalytics);

router.delete('/:id', deleteWeightLog);

export default router;
