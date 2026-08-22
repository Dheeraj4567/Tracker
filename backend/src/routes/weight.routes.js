import express from 'express';
import { body, query } from 'express-validator';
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
    body('weight').isFloat({ min: 20, max: 350 }),
    body('date').optional().isISO8601(),
    body('notes').optional().isString().trim().isLength({ max: 500 }),
    validate
  ],
  logWeight
);

router.get(
  '/',
  [
    query('startDate').optional().isISO8601(),
    query('endDate').optional().isISO8601(),
    query('limit').optional().isInt({ min: 1, max: 365 }),
    validate
  ],
  getWeightLogs
);

router.get('/analytics', getWeightAnalytics);

router.delete('/:id', deleteWeightLog);

export default router;
