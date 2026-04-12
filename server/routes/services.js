import express from 'express';
import {
  createService,
  getServices,
  getService,
  updateService,
  deleteService,
  getMyServices,
  getCategoryStats,
} from '../controllers/serviceController.js';
import { createReview, getReviews } from '../controllers/reviewController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getServices);
router.get('/categories', getCategoryStats);
router.get('/:id', getService);

// Review routes (nested under service)
router.get('/:serviceId/reviews', getReviews);
router.post('/:serviceId/reviews', protect, createReview);

// Protected routes
router.post('/', protect, createService);
router.get('/user/my-services', protect, getMyServices);
router.put('/:id', protect, updateService);
router.delete('/:id', protect, deleteService);

export default router;
