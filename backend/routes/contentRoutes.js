import express from 'express';
import {
  getAllContent,
  getContentByPage,
  getContentItem,
  getContentByKey,
  createContent,
  updateContent,
  bulkUpdateContent,
  deleteContent,
  toggleContentVisibility,
  getAllContentAdmin,
} from '../controllers/contentController.js';
import { protect, authorize } from '../middleware/auth.js';
import { mongoIdValidation } from '../middleware/validation.js';

const router = express.Router();

// Public routes
router.get('/', getAllContent);
router.get('/page/:page', getContentByPage);
router.get('/key/:key', getContentByKey);
router.get('/:id', mongoIdValidation, getContentItem);

// Protected routes (Admin/Developer)
router.post('/', protect, authorize('admin', 'developer'), createContent);
router.put(
  '/bulk-update',
  protect,
  authorize('admin', 'developer'),
  bulkUpdateContent
);
router.get(
  '/admin/all',
  protect,
  authorize('admin', 'developer'),
  getAllContentAdmin
);
router.put(
  '/:id',
  protect,
  authorize('admin', 'developer'),
  mongoIdValidation,
  updateContent
);
router.put(
  '/:id/toggle-visibility',
  protect,
  authorize('admin', 'developer'),
  mongoIdValidation,
  toggleContentVisibility
);
router.delete(
  '/:id',
  protect,
  authorize('developer'),
  mongoIdValidation,
  deleteContent
);

export default router;
