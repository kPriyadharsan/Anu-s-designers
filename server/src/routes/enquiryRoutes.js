import { Router } from 'express';
import { submitEnquiry } from '../controllers/enquiryController.js';
import { createInMemoryRateLimiter } from '../middleware/rateLimit.js';

const router = Router();

const enquiryRateLimit = createInMemoryRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 15,
  message: 'Too many enquiry requests from this connection. Please wait a few minutes and try again.',
});

router.post('/', enquiryRateLimit, submitEnquiry);

export default router;
