export const SERVICE_LABELS = {
  'hand-embroidery': 'Hand Embroidery Works',
  'ladies-tailoring': 'Ladies Tailoring',
  general: 'General Question',
};

export const SERVICE_VALUES = Object.keys(SERVICE_LABELS);

const ALLOWED_PHONE_CHARS = /^\+?[\d\s().-]+$/;
const DATE_FORMAT = /^(\d{4})-(\d{2})-(\d{2})$/;
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Returns today's calendar date (YYYY-MM-DD) in Salem's local timezone (Asia/Kolkata).
 */
export const getTodayInKolkata = (now = new Date()) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);

/**
 * Extracts digit characters from a phone string.
 */
export const extractPhoneDigits = (value) => value.replace(/\D/g, '');

/**
 * Validates that a YYYY-MM-DD string represents an actual calendar date.
 */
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

const isPlainObject = (value) =>
  typeof value === 'object' &&
  value !== null &&
  !Array.isArray(value) &&
  Object.getPrototypeOf(value) === Object.prototype;

const readString = (obj, key) => {
  if (!Object.prototype.hasOwnProperty.call(obj, key) || obj[key] === undefined || obj[key] === null) {
    return { ok: true, value: '' };
  }
  if (typeof obj[key] !== 'string') {
    return { ok: false, value: '' };
  }
  return { ok: true, value: obj[key].trim() };
};

/**
 * Validates & explicitly maps a public enquiry request body.
 * Rejects non-string values, invalid phone digit counts, invalid/past dates (Asia/Kolkata),
 * and oversized inputs. Ignores any unexpected fields instead of persisting raw input.
 */
export const validateEnquiryPayload = (rawBody, { now = new Date() } = {}) => {
  if (!isPlainObject(rawBody)) {
    return {
      ok: false,
      errors: { body: 'Request body must be a valid JSON object.' },
    };
  }

  // Honeypot anti-spam check (never stored in MongoDB)
  const hp = readString(rawBody, 'website');
  if (!hp.ok) {
    return {
      ok: false,
      errors: { website: 'Invalid input type.' },
    };
  }
  if (hp.value.length > 0) {
    return {
      ok: true,
      isSpam: true,
      data: null,
    };
  }

  const errors = {};

  const fullName = readString(rawBody, 'fullName');
  if (!fullName.ok) {
    errors.fullName = 'Please enter a valid name.';
  } else if (fullName.value.length < 2) {
    errors.fullName = 'Please enter your name.';
  } else if (fullName.value.length > 80) {
    errors.fullName = 'Please keep your name under 80 characters.';
  }

  const phone = readString(rawBody, 'phone');
  let phoneNormalized = '';
  if (!phone.ok) {
    errors.phone = 'Please enter a valid phone number.';
  } else if (phone.value.length > 30 || !ALLOWED_PHONE_CHARS.test(phone.value)) {
    errors.phone = 'Please enter a valid phone number.';
  } else {
    phoneNormalized = extractPhoneDigits(phone.value);
    if (phoneNormalized.length < 7 || phoneNormalized.length > 15) {
      errors.phone = 'Please enter a valid phone number (7 to 15 digits).';
    }
  }

  const email = readString(rawBody, 'email');
  let emailValue = '';
  if (!email.ok) {
    errors.email = 'Please enter a valid email address.';
  } else if (email.value.length > 0) {
    if (email.value.length > 120 || !EMAIL_FORMAT.test(email.value)) {
      errors.email = 'Please enter a valid email address.';
    } else {
      emailValue = email.value.toLowerCase();
    }
  }

  const serviceCategory = readString(rawBody, 'serviceCategory');
  if (!serviceCategory.ok || !SERVICE_VALUES.includes(serviceCategory.value)) {
    errors.serviceCategory = 'Please choose what you need help with.';
  }

  const occasion = readString(rawBody, 'occasion');
  if (!occasion.ok) {
    errors.occasion = 'Please enter a valid occasion.';
  } else if (occasion.value.length > 80) {
    errors.occasion = 'Please keep this under 80 characters.';
  }

  const requiredDate = readString(rawBody, 'requiredDate');
  if (!requiredDate.ok) {
    errors.requiredDate = 'Please pick a valid date.';
  } else if (requiredDate.value.length > 0) {
    if (!isValidCalendarDate(requiredDate.value)) {
      errors.requiredDate = 'Please pick a valid date.';
    } else {
      const todayKolkata = getTodayInKolkata(now);
      if (requiredDate.value < todayKolkata) {
        errors.requiredDate = 'Please choose today or a future date.';
      }
    }
  }

  const designReference = readString(rawBody, 'designReference');
  if (!designReference.ok) {
    errors.designReference = 'Please enter a valid photo code.';
  } else if (designReference.value.length > 40) {
    errors.designReference = 'Please keep the photo code under 40 characters.';
  }

  const message = readString(rawBody, 'message');
  if (!message.ok) {
    errors.message = 'Please enter a valid message.';
  } else if (message.value.length < 10) {
    errors.message = 'Please tell us a little about what you need.';
  } else if (message.value.length > 1000) {
    errors.message = 'Please keep your message under 1000 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    isSpam: false,
    data: {
      fullName: fullName.value,
      phone: phone.value,
      phoneNormalized,
      email: emailValue,
      serviceCategory: serviceCategory.value,
      occasion: occasion.value,
      requiredDate: requiredDate.value,
      designReference: designReference.value,
      message: message.value,
    },
  };
};
