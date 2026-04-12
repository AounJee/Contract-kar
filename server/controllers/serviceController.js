import asyncHandler from 'express-async-handler';
import Service from '../models/Service.js';

// @desc    Create a new service listing
// @route   POST /api/services
// @access  Private
export const createService = asyncHandler(async (req, res) => {
  req.body.user = req.user._id;

  // Check if user already has a service in this category
  const existing = await Service.findOne({
    user: req.user._id,
    category: req.body.category,
  });

  if (existing) {
    res.status(400);
    throw new Error('You already have a service listed in this category. Please update it instead.');
  }

  const service = await Service.create(req.body);

  // Update user role to worker if they weren't already
  if (req.user.role === 'client') {
    req.user.role = 'worker';
    await req.user.save({ validateBeforeSave: false });
  }

  res.status(201).json({
    success: true,
    data: service,
  });
});

// @desc    Get all services (with filtering, sorting, pagination)
// @route   GET /api/services
// @access  Public
export const getServices = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 12;
  const skip = (page - 1) * limit;

  // Build filter
  const filter = { isActive: true };

  if (req.query.category) filter.category = req.query.category;
  if (req.query.city) {
    filter.city = { $regex: req.query.city, $options: 'i' };
  }
  if (req.query.priceMin || req.query.priceMax) {
    filter.basePrice = {};
    if (req.query.priceMin) filter.basePrice.$gte = Number(req.query.priceMin);
    if (req.query.priceMax) filter.basePrice.$lte = Number(req.query.priceMax);
  }
  if (req.query.experience) {
    filter.experience = req.query.experience;
  }
  if (req.query.availability) {
    filter.availability = req.query.availability;
  }
  if (req.query.verified === 'true') {
    filter.isVerified = true;
  }
  if (req.query.search) {
    filter.$or = [
      { serviceTitle: { $regex: req.query.search, $options: 'i' } },
      { description: { $regex: req.query.search, $options: 'i' } },
      { fullName: { $regex: req.query.search, $options: 'i' } },
    ];
  }

  // Sort
  let sortObj = { averageRating: -1, totalReviews: -1 }; // default: top rated
  if (req.query.sort === 'price_asc') sortObj = { basePrice: 1 };
  if (req.query.sort === 'price_desc') sortObj = { basePrice: -1 };
  if (req.query.sort === 'newest') sortObj = { createdAt: -1 };
  if (req.query.sort === 'most_reviews') sortObj = { totalReviews: -1 };

  const total = await Service.countDocuments(filter);
  const services = await Service.find(filter)
    .populate('user', 'fullName profilePhoto isVerified')
    .sort(sortObj)
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: services.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: services,
  });
});

// @desc    Get a single service by ID
// @route   GET /api/services/:id
// @access  Public
export const getService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id)
    .populate('user', 'fullName profilePhoto isVerified city')
    .populate('reviews');

  if (!service) {
    res.status(404);
    throw new Error('Service not found');
  }

  // Increment view count
  service.viewCount += 1;
  await service.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    data: service,
  });
});

// @desc    Update a service listing
// @route   PUT /api/services/:id
// @access  Private (owner only)
export const updateService = asyncHandler(async (req, res) => {
  let service = await Service.findById(req.params.id);

  if (!service) {
    res.status(404);
    throw new Error('Service not found');
  }

  if (service.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to update this service');
  }

  service = await Service.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: service,
  });
});

// @desc    Delete a service listing
// @route   DELETE /api/services/:id
// @access  Private (owner only)
export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (!service) {
    res.status(404);
    throw new Error('Service not found');
  }

  if (service.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to delete this service');
  }

  await Service.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Service deleted successfully',
  });
});

// @desc    Get services listed by the logged-in user
// @route   GET /api/services/my-services
// @access  Private
export const getMyServices = asyncHandler(async (req, res) => {
  const services = await Service.find({ user: req.user._id }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    count: services.length,
    data: services,
  });
});

// @desc    Get service categories with counts
// @route   GET /api/services/categories
// @access  Public
export const getCategoryStats = asyncHandler(async (req, res) => {
  const stats = await Service.aggregate([
    { $match: { isActive: true } },
    {
      $group: {
        _id: '$category',
        count: { $sum: 1 },
        avgPrice: { $avg: '$basePrice' },
        avgRating: { $avg: '$averageRating' },
      },
    },
    { $sort: { count: -1 } },
  ]);

  res.status(200).json({
    success: true,
    data: stats,
  });
});
