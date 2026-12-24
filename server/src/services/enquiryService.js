import crypto from 'node:crypto';
import { Enquiry } from '../models/Enquiry.js';
import { getDatabaseStatus } from '../config/database.js';
import { SERVICE_LABELS } from '../validators/enquiryValidator.js';

const createAppError = (statusCode, message, errors) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  if (errors) {
    err.errors = errors;
  }
  return err;
};

const generateEnquiryNumber = (now = new Date()) => {
  const year = now.getUTCFullYear();
  const suffix = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `ENQ-${year}-${suffix}`;
};

const toPublicReceipt = (doc) => ({
  enquiryNumber: doc.enquiryNumber,
  serviceCategory: doc.serviceCategory,
  serviceLabel: SERVICE_LABELS[doc.serviceCategory] || doc.serviceCategory,
  occasion: doc.occasion || '',
  requiredDate: doc.requiredDate || '',
  designReference: doc.designReference || '',
  submittedAt: (doc.createdAt instanceof Date ? doc.createdAt : new Date()).toISOString(),
});

/**
 * Persists a validated enquiry after confirming database connectivity.
 * Never swallows DB outages or returns fake success receipts.
 */
export const createEnquiry = async (
  sanitizedData,
  { dbStatusFn = getDatabaseStatus, model = Enquiry } = {}
) => {
  const dbStatus = dbStatusFn();
  if (dbStatus.status !== 'connected') {
    throw createAppError(
      503,
      'Enquiry submission is temporarily unavailable because the database is offline. Please try again shortly.'
    );
  }

  for (let attempt = 0; attempt < 2; attempt++) {
    const enquiryNumber = generateEnquiryNumber();
    try {
      const created = await model.create({
        enquiryNumber,
        fullName: sanitizedData.fullName,
        phone: sanitizedData.phone,
        phoneNormalized: sanitizedData.phoneNormalized,
        email: sanitizedData.email,
        serviceCategory: sanitizedData.serviceCategory,
        occasion: sanitizedData.occasion,
        requiredDate: sanitizedData.requiredDate,
        designReference: sanitizedData.designReference,
        message: sanitizedData.message,
        source: 'website',
        status: 'new',
      });

      return toPublicReceipt(created);
    } catch (error) {
      if (error?.code === 11000 && attempt === 0) {
        continue;
      }

      if (error?.name === 'ValidationError') {
        const fieldErrors = {};
        if (error.errors && typeof error.errors === 'object') {
          for (const key of Object.keys(error.errors)) {
            fieldErrors[key] = 'Please check this field and try again.';
          }
        }
        throw createAppError(400, 'Please check your enquiry details and try again.', fieldErrors);
      }

      throw createAppError(
        500,
        'Unable to save your enquiry right now. Please try again later.'
      );
    }
  }

  throw createAppError(500, 'Unable to save your enquiry right now. Please try again later.');
};
