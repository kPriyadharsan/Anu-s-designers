import { z } from 'zod';

/**
 * Enquiry validation schema (React Hook Form + Zod v4).
 * Ready for future Express + MongoDB integration in M03+.
 * In M02 this powers client-side validation and demo submission state only.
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
    .min(2, 'Please enter your full name.')
    .max(80, 'Name must be 80 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{7,20}$/, 'Please enter a valid contact number.'),
  email: z.union([
    z.email('Please enter a valid email address.'),
    z.literal(''),
  ]),
  serviceCategory: z.enum(ENQUIRY_SERVICE_VALUES, {
    error: 'Please select an enquiry category.',
  }),
  occasion: z
    .string()
    .trim()
    .max(80, 'Occasion note must be 80 characters or fewer.')
    .optional()
    .or(z.literal('')),
  requiredDate: z
    .string()
    .trim()
    .refine(
      (value) => !value || /^\d{4}-\d{2}-\d{2}$/.test(value),
      'Please choose a valid date.'
    )
    .optional()
    .or(z.literal('')),
  designReference: z
    .string()
    .trim()
    .max(40, 'Reference ID must be 40 characters or fewer.')
    .optional()
    .or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief note about your requirement (at least 10 characters).')
    .max(1000, 'Message must be 1000 characters or fewer.'),
});
