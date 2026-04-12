import asyncHandler from 'express-async-handler';
import Job from '../models/Job.js';

// @desc    Create a new job posting
// @route   POST /api/jobs
// @access  Private
export const createJob = asyncHandler(async (req, res) => {
  req.body.postedBy = req.user._id;

  const job = await Job.create(req.body);

  res.status(201).json({
    success: true,
    data: job,
  });
});

// @desc    Get all jobs (with filtering, sorting, pagination)
// @route   GET /api/jobs
// @access  Public
export const getJobs = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 12;
  const skip = (page - 1) * limit;

  // Build filter object
  const filter = { status: 'open' };

  if (req.query.category) filter.category = req.query.category;
  if (req.query.urgency) filter.urgency = req.query.urgency;
  if (req.query.location) {
    filter.location = { $regex: req.query.location, $options: 'i' };
  }
  if (req.query.budgetMin || req.query.budgetMax) {
    filter.budgetAmount = {};
    if (req.query.budgetMin) filter.budgetAmount.$gte = Number(req.query.budgetMin);
    if (req.query.budgetMax) filter.budgetAmount.$lte = Number(req.query.budgetMax);
  }
  if (req.query.experienceLevel && req.query.experienceLevel !== 'any') {
    filter.experienceLevel = req.query.experienceLevel;
  }
  if (req.query.search) {
    filter.$or = [
      { title: { $regex: req.query.search, $options: 'i' } },
      { description: { $regex: req.query.search, $options: 'i' } },
    ];
  }

  // Sort
  let sortObj = { createdAt: -1 }; // default: newest first
  if (req.query.sort === 'budget_asc') sortObj = { budgetAmount: 1 };
  if (req.query.sort === 'budget_desc') sortObj = { budgetAmount: -1 };
  if (req.query.sort === 'urgent') sortObj = { urgency: 1, createdAt: -1 };

  const total = await Job.countDocuments(filter);
  const jobs = await Job.find(filter)
    .populate('postedBy', 'fullName profilePhoto city')
    .sort(sortObj)
    .skip(skip)
    .limit(limit);

  res.status(200).json({
    success: true,
    count: jobs.length,
    total,
    page,
    pages: Math.ceil(total / limit),
    data: jobs,
  });
});

// @desc    Get a single job by ID
// @route   GET /api/jobs/:id
// @access  Public
export const getJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id)
    .populate('postedBy', 'fullName profilePhoto city phone')
    .populate('proposals.worker', 'fullName profilePhoto');

  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  // Increment view count
  job.viewCount += 1;
  await job.save({ validateBeforeSave: false });

  res.status(200).json({
    success: true,
    data: job,
  });
});

// @desc    Update a job posting
// @route   PUT /api/jobs/:id
// @access  Private (owner only)
export const updateJob = asyncHandler(async (req, res) => {
  let job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  // Only owner or admin can update
  if (job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to update this job');
  }

  job = await Job.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    data: job,
  });
});

// @desc    Delete a job posting
// @route   DELETE /api/jobs/:id
// @access  Private (owner only)
export const deleteJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  if (job.postedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to delete this job');
  }

  await Job.findByIdAndDelete(req.params.id);

  res.status(200).json({
    success: true,
    message: 'Job deleted successfully',
  });
});

// @desc    Submit a proposal for a job
// @route   POST /api/jobs/:id/proposals
// @access  Private (workers only)
export const submitProposal = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  if (job.status !== 'open') {
    res.status(400);
    throw new Error('This job is no longer accepting proposals');
  }

  // Check if worker already submitted a proposal
  const alreadyProposed = job.proposals.find(
    (p) => p.worker.toString() === req.user._id.toString()
  );
  if (alreadyProposed) {
    res.status(400);
    throw new Error('You have already submitted a proposal for this job');
  }

  job.proposals.push({
    worker: req.user._id,
    message: req.body.message,
    proposedPrice: req.body.proposedPrice,
  });

  await job.save();

  res.status(201).json({
    success: true,
    message: 'Proposal submitted successfully',
    data: job,
  });
});

// @desc    Accept a proposal
// @route   PUT /api/jobs/:id/proposals/:proposalId/accept
// @access  Private (job owner only)
export const acceptProposal = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id);

  if (!job) {
    res.status(404);
    throw new Error('Job not found');
  }

  if (job.postedBy.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Only the job owner can accept proposals');
  }

  const proposal = job.proposals.id(req.params.proposalId);
  if (!proposal) {
    res.status(404);
    throw new Error('Proposal not found');
  }

  // Accept this proposal, reject others
  job.proposals.forEach((p) => {
    p.status = p._id.toString() === req.params.proposalId ? 'accepted' : 'rejected';
  });

  job.status = 'in_progress';
  job.assignedTo = proposal.worker;
  await job.save();

  res.status(200).json({
    success: true,
    message: 'Proposal accepted',
    data: job,
  });
});

// @desc    Get jobs posted by the logged-in user
// @route   GET /api/jobs/my-jobs
// @access  Private
export const getMyJobs = asyncHandler(async (req, res) => {
  const jobs = await Job.find({ postedBy: req.user._id })
    .sort({ createdAt: -1 })
    .populate('assignedTo', 'fullName profilePhoto');

  res.status(200).json({
    success: true,
    count: jobs.length,
    data: jobs,
  });
});
