import WebsiteContent from '../models/WebsiteContent.js';

// @desc    Get all website content
// @route   GET /api/content
// @access  Public
export const getAllContent = async (req, res, next) => {
  try {
    const { page, section } = req.query;

    let query = { isVisible: true };

    if (page) {
      query.page = page;
    }

    if (section) {
      query.section = section;
    }

    const content = await Content.find(query).sort('order');

    res.status(200).json({
      success: true,
      count: content.length,
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get content by page
// @route   GET /api/content/page/:page
// @access  Public
export const getContentByPage = async (req, res, next) => {
  try {
    const content = await WebsiteContent.find({
      page: req.params.page,
      isVisible: true,
    }).sort('order');

    // Group by section
    const groupedContent = content.reduce((acc, item) => {
      if (!acc[item.section]) {
        acc[item.section] = [];
      }
      acc[item.section].push(item);
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      page: req.params.page,
      data: groupedContent,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single content item
// @route   GET /api/content/:id
// @access  Public
export const getContentItem = async (req, res, next) => {
  try {
    const content = await WebsiteContent.findById(req.params.id);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found',
      });
    }

    res.status(200).json({
      success: true,
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get content by key
// @route   GET /api/content/key/:key
// @access  Public
export const getContentByKey = async (req, res, next) => {
  try {
    const content = await WebsiteContent.findOne({ key: req.params.key });

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found',
      });
    }

    res.status(200).json({
      success: true,
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create content item
// @route   POST /api/content
// @access  Private (Admin/Developer)
export const createContent = async (req, res, next) => {
  try {
    req.body.lastModifiedBy = req.user.id;

    const content = await WebsiteContent.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Content created successfully',
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update content item
// @route   PUT /api/content/:id
// @access  Private (Admin/Developer)
export const updateContent = async (req, res, next) => {
  try {
    req.body.lastModifiedBy = req.user.id;

    let content = await WebsiteContent.findById(req.params.id);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found',
      });
    }

    if (!content.isEditable) {
      return res.status(403).json({
        success: false,
        message: 'This content item is not editable',
      });
    }

    content = await WebsiteContent.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Content updated successfully',
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update multiple content items
// @route   PUT /api/content/bulk-update
// @access  Private (Admin/Developer)
export const bulkUpdateContent = async (req, res, next) => {
  try {
    const { updates } = req.body; // Array of { id, value }

    if (!Array.isArray(updates)) {
      return res.status(400).json({
        success: false,
        message: 'Updates must be an array',
      });
    }

    const results = [];

    for (const update of updates) {
      const content = await WebsiteContent.findByIdAndUpdate(
        update.id,
        {
          value: update.value,
          lastModifiedBy: req.user.id,
        },
        { new: true, runValidators: true }
      );

      if (content) {
        results.push(content);
      }
    }

    res.status(200).json({
      success: true,
      message: `${results.length} content items updated successfully`,
      data: results,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete content item
// @route   DELETE /api/content/:id
// @access  Private (Developer only)
export const deleteContent = async (req, res, next) => {
  try {
    const content = await WebsiteContent.findById(req.params.id);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found',
      });
    }

    await content.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Content deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle content visibility
// @route   PUT /api/content/:id/toggle-visibility
// @access  Private (Admin/Developer)
export const toggleContentVisibility = async (req, res, next) => {
  try {
    const content = await WebsiteContent.findById(req.params.id);

    if (!content) {
      return res.status(404).json({
        success: false,
        message: 'Content not found',
      });
    }

    content.isVisible = !content.isVisible;
    content.lastModifiedBy = req.user.id;
    await content.save();

    res.status(200).json({
      success: true,
      message: `Content visibility ${content.isVisible ? 'enabled' : 'disabled'}`,
      data: content,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all content (including hidden) for admin
// @route   GET /api/content/admin/all
// @access  Private (Admin/Developer)
export const getAllContentAdmin = async (req, res, next) => {
  try {
    const { page, section } = req.query;

    let query = {};

    if (page) {
      query.page = page;
    }

    if (section) {
      query.section = section;
    }

    const content = await WebsiteContent.find(query)
      .sort('page section order')
      .populate('lastModifiedBy', 'fullName email');

    // Group by page and section
    const groupedContent = content.reduce((acc, item) => {
      if (!acc[item.page]) {
        acc[item.page] = {};
      }
      if (!acc[item.page][item.section]) {
        acc[item.page][item.section] = [];
      }
      acc[item.page][item.section].push(item);
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      count: content.length,
      data: groupedContent,
    });
  } catch (error) {
    next(error);
  }
};
