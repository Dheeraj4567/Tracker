import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  getDashboard,
  getWeeklyAnalytics,
  getMonthlyAnalytics,
  getProgressAnalytics
} from '../controllers/analytics.controller.js';

const router = express.Router();

router.use(authenticate);

router.get('/dashboard', getDashboard);

router.get('/weekly', getWeeklyAnalytics);

router.get('/monthly', getMonthlyAnalytics);

router.get('/progress', getProgressAnalytics);

export default router;
