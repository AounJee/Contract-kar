import asyncHandler from 'express-async-handler';
import Review from '../models/Review.js';
import Service from '../models/Service.js';

// @desc    Create a review for a service
// @route   POST /api/services/:serviceId/reviews
// @access  Private
export const createReview = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.serviceId);

  if (!service) {
    res.status(404);
    throw new Error('Service not found');
  }

  // Prevent self-review
  if (service.user.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error('You cannot review your own service');
  }

  // Check for existing review
  const existingReview = await Review.findOne({
    service: req.params.serviceId,
    reviewer: req.user._id,
  });

  if (existingReview) {
    res.status(400);
    throw new Error('You have already reviewed this service');
  }

  const review = await Review.create({
    service: req.params.serviceId,
    reviewer: req.user._id,
    rating: req.body.rating,
    title: req.body.title,
    comment: req.body.comment,
    wouldRecommend: req.body.wouldRecommend,
    job: req.body.jobId,
  });

  res.status(201).json({
    success: true,
    data: review,
  });
});

// @desc    Get reviews for a service
// @route   GET /api/services/:serviceId/reviews
// @access  Public
export const getReviews = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  const filter = { service: req.params.serviceId };

  const total = await Review.countDocuments(filter);
  const reviews = await Review.find(filter)
    .populate('reviewer', 'fullName profilePhoto')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: reviews.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: reviews,
  });
});

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private (reviewer only)
export const updateReview = asyncHandler(async (req, res) => {
  let review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  if (review.reviewer.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this review');
  }

  review = await Review.findByIdAndUpdate(
    req.params.id,
    {
      rating: req.body.rating,
      title: req.body.title,
      comment: req.body.comment,
      wouldRecommend: req.body.wouldRecommend,
    },
    { new: true, runValidators: true }
  );

  // Recalculate average rating
  await Review.calcAverageRating(review.service);

  res.status(200).json({
    success: true,
    data: review,
  });
});

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private (reviewer or admin)
export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    res.status(404);
    throw new Error('Review not found');
  }

  if (review.reviewer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to delete this review');
  }

  const serviceId = review.service;
  await Review.findByIdAndDelete(req.params.id);

  // Recalculate average rating
  await Review.calcAverageRating(serviceId);

  res.status(200).json({
    success: true,
    message: 'Review deleted successfully',
  });
});
