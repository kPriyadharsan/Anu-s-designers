import { validateEnquiryPayload } from '../validators/enquiryValidator.js';
import { createEnquiry } from '../services/enquiryService.js';

export const submitEnquiry = async (req, res, next) => {
  try {
    const result = validateEnquiryPayload(req.body);

    if (!result.ok) {
      res.status(400).json({
        status: 'error',
        message: 'Please check the highlighted enquiry fields and try again.',
        errors: result.errors,
      });
      return;
    }

    // Silent drop for honeypot spam without creating database records or logging PII
    if (result.isSpam) {
      res.status(202).json({
        status: 'accepted',
        message: 'Request received.',
      });
      return;
    }

    const receipt = await createEnquiry(result.data);
    res.status(201).json({
      status: 'created',
      message: 'Your enquiry has been saved.',
      enquiry: receipt,
    });
  } catch (error) {
    next(error);
  }
};
