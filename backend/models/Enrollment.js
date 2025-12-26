import mongoose from 'mongoose';

const enrollmentSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: true,
    },
    enrollmentDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'dropped', 'paused'],
      default: 'active',
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    completionDate: {
      type: Date,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'refunded', 'free'],
      default: 'pending',
    },
    paymentDetails: {
      amount: Number,
      currency: String,
      transactionId: String,
      paymentMethod: String,
      paidAt: Date,
    },
    healthAssessment: {
      fitnessLevel: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
      },
      goals: [String],
      medicalHistory: String,
      injuryHistory: String,
      currentMedications: [String],
    },
    notes: String,
    lastAccessed: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to prevent duplicate enrollments
enrollmentSchema.index({ user: 1, course: 1 }, { unique: true });

// Update user's enrolled courses when enrollment is created
enrollmentSchema.post('save', async function () {
  try {
    const User = mongoose.model('User');
    await User.findByIdAndUpdate(this.user, {
      $addToSet: {
        enrolledCourses: {
          courseId: this.course,
          enrolledAt: this.enrollmentDate,
          progress: this.progress,
          status: this.status,
        },
      },
    });

    // Update course enrollment count
    const Course = mongoose.model('Course');
    await Course.findByIdAndUpdate(this.course, {
      $inc: { enrollmentCount: 1 },
    });
  } catch (error) {
    console.error('Error updating user enrolled courses:', error);
  }
});

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

export default Enrollment;
