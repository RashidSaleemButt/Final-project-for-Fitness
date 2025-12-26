import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      unique: true,
      minlength: [3, 'Title must be at least 3 characters'],
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: [true, 'Course description is required'],
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      maxlength: [500, 'Short description cannot exceed 500 characters'],
    },
    category: {
      type: String,
      required: [true, 'Course category is required'],
      enum: [
        'Fitness',
        'Nutrition',
        'Yoga',
        'Strength Training',
        'Cardio',
        'Wellness',
        'Mental Health',
        'Sports',
        'Other',
      ],
    },
    level: {
      type: String,
      required: [true, 'Course level is required'],
      enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels'],
      default: 'All Levels',
    },
    duration: {
      weeks: {
        type: Number,
        required: true,
        min: [1, 'Duration must be at least 1 week'],
      },
      hoursPerWeek: {
        type: Number,
        required: true,
        min: [1, 'Hours per week must be at least 1'],
      },
    },
    instructor: {
      name: {
        type: String,
        required: true,
      },
      bio: String,
      credentials: [String],
      image: String,
    },
    price: {
      amount: {
        type: Number,
        required: true,
        min: [0, 'Price cannot be negative'],
      },
      currency: {
        type: String,
        default: 'USD',
      },
      discount: {
        type: Number,
        min: 0,
        max: 100,
        default: 0,
      },
    },
    image: {
      type: String,
      required: [true, 'Course image is required'],
    },
    thumbnail: {
      type: String,
    },
    syllabus: [
      {
        week: Number,
        title: String,
        topics: [String],
        description: String,
      },
    ],
    features: [
      {
        icon: String,
        title: String,
        description: String,
      },
    ],
    requirements: [String],
    whatYouWillLearn: [String],
    tags: [String],
    enrollmentCount: {
      type: Number,
      default: 0,
    },
    rating: {
      average: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },
      count: {
        type: Number,
        default: 0,
      },
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'archived'],
      default: 'draft',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// Generate slug before saving
courseSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

// Index for search functionality
courseSchema.index({ title: 'text', description: 'text', tags: 'text' });

const Course = mongoose.model('Course', courseSchema);

export default Course;
