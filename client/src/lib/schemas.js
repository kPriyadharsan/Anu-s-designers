import { z } from 'zod';

/**
 * Enquiry form validation (React Hook Form + Zod v4).
 * Friendly, plain-English messages for customers.
 */
export const ENQUIRY_SERVICE_VALUES = [
  'hand-embroidery',
  'ladies-tailoring',
  'general',
];

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(80, 'Please keep your name under 80 characters.'),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, 'Please enter a valid phone number.'),
  email: z.union([
    z.email('Please enter a valid email address.'),
    z.literal(''),
  ]),
  serviceCategory: z.enum(ENQUIRY_SERVICE_VALUES, {
    error: 'Please choose what you need help with.',
  }),
  occasion: z
    .string()
    .trim()
    .max(80, 'Please keep this under 80 characters.')
    .optional()
    .or(z.literal('')),
  requiredDate: z
    .string()
    .trim()
    .refine(
      (value) => !value || /^\d{4}-\d{2}-\d{2}$/.test(value),
      'Please pick a valid date.'
    )
    .optional()
    .or(z.literal('')),
  designReference: z
    .string()
    .trim()
    .max(40, 'Please keep the photo code under 40 characters.')
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, 'Please tell us a little about what you need.')
    .max(1000, 'Please keep your message under 1000 characters.'),
});
