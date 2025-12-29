import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  getSteps,
  getStepsAnalytics,
  syncSteps
} from '../controllers/step.controller.js';

const router = express.Router();

router.use(authenticate);

router.get('/', getSteps);

router.get('/analytics', getStepsAnalytics);

router.post('/sync', syncSteps);

export default router;
