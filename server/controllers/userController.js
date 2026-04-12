import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import Service from '../models/Service.js';

// @desc    Get all users (admin)
// @route   GET /api/users
// @access  Private/Admin
export const getUsers = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 20;
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.role) filter.role = req.query.role;
  if (req.query.search) {
    filter.$or = [
      { fullName: { $regex: req.query.search, $options: 'i' } },
      { email: { $regex: req.query.search, $options: 'i' } },
    ];
  }

  const total = await User.countDocuments(filter);
  const users = await User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit);

  res.status(200).json({
    success: true,
    count: users.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: users,
  });
});

// @desc    Get single user profile (public)
// @route   GET /api/users/:id
// @access  Public
export const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-resetPasswordToken -resetPasswordExpire');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Also get their services
  const services = await Service.find({ user: req.params.id, isActive: true });

  res.status(200).json({
    success: true,
    data: {
      user,
      services,
    },
  });
});

// @desc    Get platform statistics
// @route   GET /api/users/stats
// @access  Public
export const getPlatformStats = asyncHandler(async (req, res) => {
  const totalWorkers = await User.countDocuments({ role: 'worker' });
  const totalClients = await User.countDocuments({ role: 'client' });
  const totalServices = await Service.countDocuments({ isActive: true });
  const verifiedWorkers = await User.countDocuments({ role: 'worker', isVerified: true });

  const topCategories = await Service.aggregate([
    { $match: { isActive: true } },
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 5 },
  ]);

  const cityStats = await Service.aggregate([
    { $match: { isActive: true } },
    { $group: { _id: '$city', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 10 },
  ]);

  res.status(200).json({
    success: true,
    data: {
      totalWorkers,
      totalClients,
      totalServices,
      verifiedWorkers,
      topCategories,
      cityStats,
    },
  });
});
