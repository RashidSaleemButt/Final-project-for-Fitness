import mongoose from 'mongoose';

const websiteContentSchema = new mongoose.Schema(
  {
    page: {
      type: String,
      required: true,
      enum: ['home', 'about', 'courses', 'blog', 'contact', 'programs', 'footer'],
    },
    section: {
      type: String,
      required: true,
    },
    key: {
      type: String,
      required: true,
      unique: true,
    },
    type: {
      type: String,
      required: true,
      enum: [
        'text',
        'heading',
        'description',
        'button',
        'label',
        'image',
        'link',
        'toggle',
        'config',
        'array',
      ],
    },
    value: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    metadata: {
      label: String,
      description: String,
      placeholder: String,
      category: String,
    },
    isVisible: {
      type: Boolean,
      default: true,
    },
    isEditable: {
      type: Boolean,
      default: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    lastModifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
websiteContentSchema.index({ page: 1, section: 1 });
websiteContentSchema.index({ key: 1 });

const WebsiteContent = mongoose.model('WebsiteContent', websiteContentSchema);

export default WebsiteContent;
