import express from 'express';
import {
  getBlogs,
  getBlog,
  createBlog,
  updateBlog,
  deleteBlog,
  getFeaturedBlogs,
  getBlogCategories,
} from '../controllers/blogController.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';
import {
  mongoIdValidation,
  paginationValidation,
} from '../middleware/validation.js';

const router = express.Router();

// Public routes (with optional auth)
router.get('/', optionalAuth, paginationValidation, getBlogs);
router.get('/featured/list', getFeaturedBlogs);
router.get('/categories/list', getBlogCategories);
router.get('/:id', optionalAuth, mongoIdValidation, getBlog);

// Protected routes (Admin/Developer)
router.post('/', protect, authorize('admin', 'developer'), createBlog);
router.put(
  '/:id',
  protect,
  authorize('admin', 'developer'),
  mongoIdValidation,
  updateBlog
);
router.delete(
  '/:id',
  protect,
  authorize('admin', 'developer'),
  mongoIdValidation,
  deleteBlog
);

export default router;
