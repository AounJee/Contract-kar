import express from 'express';
import {
  createJob,
  getJobs,
  getJob,
  updateJob,
  deleteJob,
  submitProposal,
  acceptProposal,
  getMyJobs,
} from '../controllers/jobController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getJobs);
router.get('/:id', getJob);

// Protected routes
router.post('/', protect, createJob);
router.get('/user/my-jobs', protect, getMyJobs);
router.put('/:id', protect, updateJob);
router.delete('/:id', protect, deleteJob);

// Proposal routes
router.post('/:id/proposals', protect, submitProposal);
router.put('/:id/proposals/:proposalId/accept', protect, acceptProposal);

export default router;
