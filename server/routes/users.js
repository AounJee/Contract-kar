import express from 'express';
import { getUsers, getUser, getPlatformStats } from '../controllers/userController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/stats', getPlatformStats);
router.get('/:id', getUser);

// Admin only
router.get('/', protect, authorize('admin'), getUsers);

export default router;
