import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    // --- Basic Info (Step 1) ---
    title: {
      type: String,
      required: [true, 'Please provide a job title'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: [
        'Home Maintenance', 'Construction & Trades', 'Plumbing', 'Electrical Work',
        'Painting & Decor', 'Carpentry', 'AC & Refrigeration', 'Digital Services',
        'Tutoring & Education', 'Delivery & Transport', 'Cleaning & Domestic',
        'Food & Catering', 'Personal Care', 'Tailoring & Fashion', 'Auto Repair',
        'Gardening & Landscaping', 'Security Services', 'Event Management', 'Other',
      ],
    },
    location: {
      type: String,
      required: [true, 'Please provide a location'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a job description'],
      maxlength: [3000, 'Description cannot exceed 3000 characters'],
    },
    urgency: {
      type: String,
      enum: ['urgent', 'normal', 'flexible'],
      default: 'normal',
    },
    dateNeeded: {
      type: Date,
    },
    timePreference: {
      type: String,
      enum: ['morning', 'afternoon', 'evening', 'anytime', ''],
      default: '',
    },

    // --- Details (Step 2) ---
    budgetType: {
      type: String,
      enum: ['fixed', 'hourly', 'range'],
      default: 'fixed',
    },
    budgetAmount: {
      type: Number,
      required: [true, 'Please provide a budget amount'],
      min: [0, 'Budget must be a positive number'],
    },
    budgetMax: {
      type: Number,
      min: [0, 'Maximum budget must be a positive number'],
    },
    experienceLevel: {
      type: String,
      enum: ['any', 'beginner', 'intermediate', 'expert'],
      default: 'any',
    },
    materialsProvided: {
      type: String,
      enum: ['yes', 'no'],
      default: 'no',
    },
    specialInstructions: {
      type: String,
      maxlength: [1000, 'Special instructions cannot exceed 1000 characters'],
    },
    referencePhotos: [
      {
        type: String, // URLs to uploaded images
      },
    ],

    // --- Contact Info ---
    contactName: {
      type: String,
      required: [true, 'Please provide a contact name'],
      trim: true,
    },
    contactPhone: {
      type: String,
      required: [true, 'Please provide a contact phone number'],
    },
    contactWhatsApp: {
      type: String,
    },

    // --- Meta ---
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['open', 'in_progress', 'completed', 'cancelled'],
      default: 'open',
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    proposals: [
      {
        worker: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        message: String,
        proposedPrice: Number,
        status: {
          type: String,
          enum: ['pending', 'accepted', 'rejected'],
          default: 'pending',
        },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    viewCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for proposal count
jobSchema.virtual('proposalCount').get(function () {
  return this.proposals ? this.proposals.length : 0;
});

// Index for searching and filtering
jobSchema.index({ category: 1, status: 1, location: 'text' });
jobSchema.index({ postedBy: 1 });
jobSchema.index({ createdAt: -1 });

const Job = mongoose.model('Job', jobSchema);
export default Job;
