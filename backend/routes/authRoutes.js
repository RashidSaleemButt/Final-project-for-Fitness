import express from 'express';
import {
  register,
  login,
  getMe,
  updateDetails,
  updatePassword,
  updateHealthInfo,
  logout,
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { registerValidation, loginValidation } from '../middleware/validation.js';

const router = express.Router();

router.post('/register', registerValidation, register);
router.post('/login', loginValidation, login);
router.get('/me', protect, getMe);
router.put('/updatedetails', protect, updateDetails);
router.put('/updatepassword', protect, updatePassword);
router.put('/health-info', protect, updateHealthInfo);
router.post('/logout', protect, logout);

export default router;
