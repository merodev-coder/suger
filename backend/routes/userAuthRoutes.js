import { Router } from 'express';
import {
  register,
  userLogin,
  getProfile,
  forgotPassword,
  verifyCode,
  resetPassword,
} from '../controllers/userAuthController.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', userLogin);
router.get('/me', authMiddleware, getProfile);
router.post('/forgot-password', forgotPassword);
router.post('/verify-code', verifyCode);
router.post('/reset-password', resetPassword);

export default router;
