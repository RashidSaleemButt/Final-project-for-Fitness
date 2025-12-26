import express from 'express';
import {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
  toggleUserStatus,
  updateUserRole,
  getUserStats,
} from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  updateUserValidation,
  mongoIdValidation,
  paginationValidation,
} from '../middleware/validation.js';

const router = express.Router();

// All routes require authentication and admin/developer role
router.use(protect);
router.use(authorize('admin', 'developer'));

router.get('/', paginationValidation, getUsers);
router.get('/stats/overview', getUserStats);
router.get('/:id', mongoIdValidation, getUser);
router.put('/:id', mongoIdValidation, updateUserValidation, updateUser);
router.delete('/:id', authorize('developer'), mongoIdValidation, deleteUser);
router.put('/:id/toggle-status', mongoIdValidation, toggleUserStatus);
router.put(
  '/:id/role',
  authorize('developer'),
  mongoIdValidation,
  updateUserRole
);

export default router;
