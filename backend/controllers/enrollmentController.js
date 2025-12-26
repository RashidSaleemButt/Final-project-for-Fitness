import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';
import User from '../models/User.js';

// @desc    Enroll in a course
// @route   POST /api/enrollments
// @access  Private
export const createEnrollment = async (req, res, next) => {
  try {
    const { courseId, healthAssessment, paymentDetails } = req.body;

    // Check if course exists
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        success: false,
        message: 'Course not found',
      });
    }

    // Check if course is published
    if (course.status !== 'published') {
      return res.status(400).json({
        success: false,
        message: 'This course is not available for enrollment',
      });
    }

    // Check if already enrolled
    const existingEnrollment = await Enrollment.findOne({
      user: req.user.id,
      course: courseId,
    });

    if (existingEnrollment) {
      return res.status(400).json({
        success: false,
        message: 'You are already enrolled in this course',
      });
    }

    // Create enrollment
    const enrollment = await Enrollment.create({
      user: req.user.id,
      course: courseId,
      healthAssessment,
      paymentDetails: paymentDetails || { paymentStatus: 'free' },
      paymentStatus: paymentDetails?.paymentStatus || 'free',
    });

    await enrollment.populate([
      { path: 'user', select: 'fullName email' },
      { path: 'course', select: 'title description price' },
    ]);

    res.status(201).json({
      success: true,
      message: 'Successfully enrolled in course',
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user enrollments
// @route   GET /api/enrollments/my-enrollments
// @access  Private
export const getMyEnrollments = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user.id })
      .populate('course')
      .sort('-enrollmentDate');

    res.status(200).json({
      success: true,
      count: enrollments.length,
      data: enrollments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all enrollments (Admin/Developer)
// @route   GET /api/enrollments
// @access  Private (Admin/Developer)
export const getAllEnrollments = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      courseId,
      userId,
    } = req.query;

    let query = {};

    if (status) {
      query.status = status;
    }

    if (courseId) {
      query.course = courseId;
    }

    if (userId) {
      query.user = userId;
    }

    const skip = (page - 1) * limit;

    const enrollments = await Enrollment.find(query)
      .populate('user', 'fullName email')
      .populate('course', 'title category price')
      .sort('-enrollmentDate')
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Enrollment.countDocuments(query);

    res.status(200).json({
      success: true,
      count: enrollments.length,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      data: enrollments,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single enrollment
// @route   GET /api/enrollments/:id
// @access  Private
export const getEnrollment = async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id)
      .populate('user', 'fullName email healthInfo')
      .populate('course');

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found',
      });
    }

    // Check if user is authorized to view this enrollment
    if (
      enrollment.user._id.toString() !== req.user.id &&
      req.user.role !== 'admin' &&
      req.user.role !== 'developer'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this enrollment',
      });
    }

    res.status(200).json({
      success: true,
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update enrollment progress
// @route   PUT /api/enrollments/:id/progress
// @access  Private
export const updateEnrollmentProgress = async (req, res, next) => {
  try {
    let enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found',
      });
    }

    // Check if user is authorized
    if (
      enrollment.user.toString() !== req.user.id &&
      req.user.role !== 'admin' &&
      req.user.role !== 'developer'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this enrollment',
      });
    }

    const { progress, status } = req.body;

    enrollment.progress = progress || enrollment.progress;
    enrollment.lastAccessed = new Date();

    if (status) {
      enrollment.status = status;
    }

    // Mark as completed if progress is 100%
    if (progress >= 100) {
      enrollment.status = 'completed';
      enrollment.completionDate = new Date();
    }

    await enrollment.save();

    res.status(200).json({
      success: true,
      message: 'Enrollment updated successfully',
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update enrollment status (Admin/Developer)
// @route   PUT /api/enrollments/:id/status
// @access  Private (Admin/Developer)
export const updateEnrollmentStatus = async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    ).populate('user course');

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Enrollment status updated successfully',
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete enrollment
// @route   DELETE /api/enrollments/:id
// @access  Private (User can delete their own, Admin/Developer can delete any)
export const deleteEnrollment = async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: 'Enrollment not found',
      });
    }

    // Check authorization
    if (
      enrollment.user.toString() !== req.user.id &&
      req.user.role !== 'admin' &&
      req.user.role !== 'developer'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this enrollment',
      });
    }

    await enrollment.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Enrollment deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get enrollment statistics (Admin/Developer)
// @route   GET /api/enrollments/stats/overview
// @access  Private (Admin/Developer)
export const getEnrollmentStats = async (req, res, next) => {
  try {
    const stats = await Enrollment.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const totalEnrollments = await Enrollment.countDocuments();
    const activeEnrollments = await Enrollment.countDocuments({ status: 'active' });
    const completedEnrollments = await Enrollment.countDocuments({ status: 'completed' });

    const topCourses = await Enrollment.aggregate([
      {
        $group: {
          _id: '$course',
          enrollmentCount: { $sum: 1 },
        },
      },
      {
        $sort: { enrollmentCount: -1 },
      },
      {
        $limit: 5,
      },
      {
        $lookup: {
          from: 'courses',
          localField: '_id',
          foreignField: '_id',
          as: 'courseDetails',
        },
      },
      {
        $unwind: '$courseDetails',
      },
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalEnrollments,
        activeEnrollments,
        completedEnrollments,
        statusBreakdown: stats,
        topCourses,
      },
    });
  } catch (error) {
    next(error);
  }
};
