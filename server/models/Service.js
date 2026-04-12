import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // --- Personal Information ---
    fullName: {
      type: String,
      required: [true, 'Please provide your full name'],
      trim: true,
    },
    cnic: {
      type: String,
      required: [true, 'CNIC is required for verification'],
      match: [/^[0-9]{5}-[0-9]{7}-[0-9]$/, 'Please provide a valid CNIC'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
    },
    whatsapp: {
      type: String,
    },
    email: {
      type: String,
      lowercase: true,
    },
    profilePhoto: {
      type: String,
      default: '',
    },

    // --- Service Details ---
    serviceTitle: {
      type: String,
      required: [true, 'Please provide a service title'],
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
    subcategory: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please describe your services'],
      maxlength: [3000, 'Description cannot exceed 3000 characters'],
    },
    experience: {
      type: String,
      required: [true, 'Please select your experience level'],
      enum: ['less_1', '1_2', '3_5', '5_10', '10_plus'],
    },
    tools: {
      type: String,
      trim: true,
    },
    certifications: {
      type: String,
      trim: true,
    },

    // --- Pricing & Availability ---
    basePrice: {
      type: Number,
      required: [true, 'Please set your base price'],
      min: [0, 'Price must be positive'],
    },
    priceType: {
      type: String,
      enum: ['fixed', 'hourly', 'negotiable'],
      default: 'fixed',
    },
    availability: {
      type: String,
      enum: ['full_time', 'part_time', 'weekends', 'on_call'],
      default: 'full_time',
    },
    workingDays: [
      {
        type: String,
        enum: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      },
    ],

    // --- Location & Coverage ---
    city: {
      type: String,
      required: [true, 'Please provide your city'],
      trim: true,
    },
    areas: {
      type: String,
      required: [true, 'Please specify service areas'],
      trim: true,
    },
    languages: [
      {
        type: String,
        enum: ['Urdu', 'Punjabi', 'Pashto', 'Sindhi', 'Balochi', 'English'],
      },
    ],
    travelWilling: {
      type: Boolean,
      default: false,
    },

    // --- Portfolio ---
    portfolioPhotos: [
      {
        type: String, // URLs
      },
    ],
    jobsCompleted: {
      type: Number,
      default: 0,
      min: 0,
    },
    avgTurnaround: {
      type: String,
      enum: ['same_day', '1_2_days', '3_5_days', '1_week_plus'],
      default: 'same_day',
    },
    skillLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'expert', 'master'],
      default: 'intermediate',
    },

    // --- Meta ---
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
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

// Virtual for reviews
serviceSchema.virtual('reviews', {
  ref: 'Review',
  localField: '_id',
  foreignField: 'service',
  justOne: false,
});

// Indexes for search/filter
serviceSchema.index({ category: 1, city: 1, isActive: 1 });
serviceSchema.index({ averageRating: -1 });
serviceSchema.index({ basePrice: 1 });
serviceSchema.index({ user: 1 });

const Service = mongoose.model('Service', serviceSchema);
export default Service;
