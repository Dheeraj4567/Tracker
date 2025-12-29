import express from 'express';
import { authenticate } from '../middleware/auth.js';
import {
  getAuthUrl,
  handleCallback,
  syncGoogleFitData,
  disconnectGoogleFit
} from '../controllers/googleFit.controller.js';

const router = express.Router();

router.get('/auth', authenticate, getAuthUrl);

router.get('/callback', handleCallback);

router.post('/sync', authenticate, syncGoogleFitData);

router.post('/disconnect', authenticate, disconnectGoogleFit);

export default router;
