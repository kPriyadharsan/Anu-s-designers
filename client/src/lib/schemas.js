import { z } from 'zod';

/**
 * Reusable enquiry validation schema foundation (M01).
 * Ready to be paired with React Hook Form + zodResolver in the Enquiry milestone.
 * No live submission endpoint is implemented in M01.
 */
export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(80, 'Name must be 80 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, 'Please enter a valid contact number.'),
  email: z.union([
    z.email('Please enter a valid email address.'),
    z.literal(''),
  ]),
  serviceCategory: z.enum(['tailoring', 'embroidery', 'other'], {
    error: 'Please select an enquiry category.',
  }),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief note about your requirement.')
    .max(1000, 'Message must be 1000 characters or fewer.'),
});
