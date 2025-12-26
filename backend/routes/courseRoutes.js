import express from 'express';
import {
  getCourses,
  getCourse,
  createCourse,
  updateCourse,
  deleteCourse,
  getFeaturedCourses,
  getCategories,
} from '../controllers/courseController.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';
import {
  courseValidation,
  mongoIdValidation,
  paginationValidation,
} from '../middleware/validation.js';

const router = express.Router();

// Public routes (with optional auth)
router.get('/', optionalAuth, paginationValidation, getCourses);
router.get('/featured/list', getFeaturedCourses);
router.get('/categories/list', getCategories);
router.get('/:id', optionalAuth, mongoIdValidation, getCourse);

// Protected routes (Admin/Developer)
router.post(
  '/',
  protect,
  authorize('admin', 'developer'),
  courseValidation,
  createCourse
);
router.put(
  '/:id',
  protect,
  authorize('admin', 'developer'),
  mongoIdValidation,
  updateCourse
);
router.delete(
  '/:id',
  protect,
  authorize('admin', 'developer'),
  mongoIdValidation,
  deleteCourse
);

export default router;
