import express from 'express';
import {
  createEnrollment,
  getMyEnrollments,
  getAllEnrollments,
  getEnrollment,
  updateEnrollmentProgress,
  updateEnrollmentStatus,
  deleteEnrollment,
  getEnrollmentStats,
} from '../controllers/enrollmentController.js';
import { protect, authorize } from '../middleware/auth.js';
import {
  enrollmentValidation,
  mongoIdValidation,
  paginationValidation,
} from '../middleware/validation.js';

const router = express.Router();

// User routes
router.post('/', protect, enrollmentValidation, createEnrollment);
router.get('/my-enrollments', protect, getMyEnrollments);
router.get('/:id', protect, mongoIdValidation, getEnrollment);
router.put(
  '/:id/progress',
  protect,
  mongoIdValidation,
  updateEnrollmentProgress
);
router.delete('/:id', protect, mongoIdValidation, deleteEnrollment);

// Admin/Developer routes
router.get(
  '/',
  protect,
  authorize('admin', 'developer'),
  paginationValidation,
  getAllEnrollments
);
router.put(
  '/:id/status',
  protect,
  authorize('admin', 'developer'),
  mongoIdValidation,
  updateEnrollmentStatus
);
router.get(
  '/stats/overview',
  protect,
  authorize('admin', 'developer'),
  getEnrollmentStats
);

export default router;
