import { z } from 'zod';

/**
 * Enquiry form validation (React Hook Form + Zod v4).
 * Mirrors server-side validation rules in `server/src/validators/enquiryValidator.js`.
 */
export const ENQUIRY_SERVICE_VALUES = [
  'hand-embroidery',
  'ladies-tailoring',
  'general',
];

export const SERVICE_LABEL_MAP = {
  'hand-embroidery': 'Hand Embroidery Works',
  'ladies-tailoring': 'Ladies Tailoring',
  general: 'General Question',
};

const ALLOWED_PHONE_CHARS = /^\+?[\d\s().-]+$/;
const DATE_FORMAT = /^(\d{4})-(\d{2})-(\d{2})$/;

export const getTodayInKolkata = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);

export const extractPhoneDigits = (value) => value.replace(/\D/g, '');

export const isValidCalendarDate = (value) => {
  const match = DATE_FORMAT.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const probe = new Date(Date.UTC(year, month - 1, day));
  return (
    probe.getUTCFullYear() === year &&
    probe.getUTCMonth() === month - 1 &&
    probe.getUTCDate() === day
  );
};

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(80, 'Please keep your name under 80 characters.'),
  phone: z
    .string()
    .trim()
    .max(30, 'Please enter a valid phone number.')
    .refine(
      (value) => ALLOWED_PHONE_CHARS.test(value),
      'Please enter a valid phone number.'
    )
    .refine((value) => {
      const digits = extractPhoneDigits(value);
      return digits.length >= 7 && digits.length <= 15;
    }, 'Please enter a valid phone number (7 to 15 digits).'),
  email: z.union([
    z
      .string()
      .trim()
      .max(120, 'Please keep your email under 120 characters.')
      .pipe(z.email('Please enter a valid email address.')),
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
      (value) => !value || isValidCalendarDate(value),
      'Please pick a valid date.'
    )
    .refine(
      (value) => !value || value >= getTodayInKolkata(),
      'Please choose today or a future date.'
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
  website: z.string().optional().or(z.literal('')),
});
