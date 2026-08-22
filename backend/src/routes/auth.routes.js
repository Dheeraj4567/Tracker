import express from 'express';
import { body } from 'express-validator';
import { validate } from '../middleware/validator.js';
import { signup, login, logout, getMe } from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post(
  '/signup',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8, max: 128 }),
    body('name').isString().trim().isLength({ min: 1, max: 80 }),
    validate
  ],
  signup
);

router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isString().isLength({ min: 1, max: 128 }),
    validate
  ],
  login
);

router.post('/logout', authenticate, logout);

router.get('/me', authenticate, getMe);

export default router;
