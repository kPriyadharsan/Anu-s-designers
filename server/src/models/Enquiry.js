import mongoose from 'mongoose';

export const ENQUIRY_SERVICE_VALUES = [
  'hand-embroidery',
  'ladies-tailoring',
  'general',
];

export const ENQUIRY_STATUS_VALUES = [
  'new',
  'contacted',
  'converted',
  'closed',
];

const enquirySchema = new mongoose.Schema(
  {
    enquiryNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 32,
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 30,
    },
    phoneNormalized: {
      type: String,
      required: true,
      trim: true,
      match: /^\d{7,15}$/,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 120,
      default: '',
    },
    serviceCategory: {
      type: String,
      required: true,
      enum: ENQUIRY_SERVICE_VALUES,
    },
    occasion: {
      type: String,
      trim: true,
      maxlength: 80,
      default: '',
    },
    // Date-only string (YYYY-MM-DD) avoids timezone day-shift issues
    requiredDate: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: (value) => value === '' || /^\d{4}-\d{2}-\d{2}$/.test(value),
        message: 'Invalid date format.',
      },
    },
    designReference: {
      type: String,
      trim: true,
      maxlength: 40,
      default: '',
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 1000,
    },
    source: {
      type: String,
      enum: ['website'],
      default: 'website',
    },
    status: {
      type: String,
      enum: ENQUIRY_STATUS_VALUES,
      default: 'new',
    },
  },
  {
    timestamps: true,
    strict: true,
    versionKey: false,
  }
);

// Non-unique phoneNormalized index: family members may share one phone number.
enquirySchema.index({ phoneNormalized: 1 });
enquirySchema.index({ status: 1, createdAt: -1 });

export const Enquiry =
  mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
