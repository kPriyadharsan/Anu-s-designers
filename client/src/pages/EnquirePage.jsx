import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Loader2,
  MessageCircle,
  X,
} from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { PageHero } from '../components/common/PageHero.jsx';
import {
  ENQUIRY_CTA_CONTENT,
  ENQUIRY_PAGE_CONTENT,
  GALLERY_ITEMS,
} from '../data/siteContent.js';
import { submitEnquiry } from '../lib/api.js';
import {
  ENQUIRY_SERVICE_VALUES,
  SERVICE_LABEL_MAP,
  enquirySchema,
  getTodayInKolkata,
} from '../lib/schemas.js';
import { EASE_EDITORIAL } from '../lib/motion.js';

const inputBaseClasses =
  'w-full min-h-[46px] border border-border bg-white px-4 py-2.5 text-[1rem] leading-[1.5] text-ink placeholder:text-ink-secondary/75 transition-colors focus:border-peacock focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-peacock aria-[invalid=true]:border-wine aria-[invalid=true]:focus-visible:outline-wine';

const FIELD_LABELS = {
  serviceCategory: 'Service Category',
  fullName: 'Full Name',
  phone: 'Phone Number',
  email: 'Email',
  designReference: 'Photo Code',
  occasion: 'Occasion',
  requiredDate: 'Preferred Date',
  message: 'What Do You Need',
};

const FIELD_ORDER = [
  'serviceCategory',
  'fullName',
  'phone',
  'email',
  'designReference',
  'occasion',
  'requiredDate',
  'message',
];

const errorOrderIndex = (field) => {
  const idx = FIELD_ORDER.indexOf(field);
  return idx === -1 ? 99 : idx;
};

const describedBy = (...ids) => {
  const joined = ids.filter(Boolean).join(' ');
  return joined || undefined;
};

const labelBaseClasses =
  'mb-2 block font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-ink';

export function EnquirePage() {
  useDocumentTitle(
    "Enquire — Anu's Designers | Salem",
    "Send a tailoring or hand embroidery enquiry to Anu's Designers in Salem, Tamil Nadu."
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const submittingRef = useRef(false);
  const errorSummaryRef = useRef(null);
  const serverErrorRef = useRef(null);
  const receiptHeadingRef = useRef(null);
  const [showErrorSummary, setShowErrorSummary] = useState(false);
  const [submitState, setSubmitState] = useState({
    status: 'idle', // idle | submitting | success | error
    receipt: null,
    errorMessage: '',
  });

  const urlRef = (searchParams.get('ref') || '').trim();
  const urlService = (searchParams.get('service') || '').trim();
  const initialService = ENQUIRY_SERVICE_VALUES.includes(urlService)
    ? urlService
    : 'hand-embroidery';

  const matchedPlate = urlRef
    ? GALLERY_ITEMS.find((item) => item.id.toLowerCase() === urlRef.toLowerCase())
    : null;

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      serviceCategory: initialService,
      occasion: '',
      requiredDate: '',
      designReference: urlRef,
      message: '',
      website: '',
    },
  });

  const currentReference = watch('designReference');
  const currentOccasion = watch('occasion');
  const minDate = getTodayInKolkata();

  useEffect(() => {
    if (urlRef) {
      setValue('designReference', urlRef, { shouldValidate: true });
    }
    if (ENQUIRY_SERVICE_VALUES.includes(urlService)) {
      setValue('serviceCategory', urlService, { shouldValidate: true });
    }
  }, [urlRef, urlService, setValue]);

  const handleClearReference = () => {
    setValue('designReference', '');
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('ref');
    setSearchParams(nextParams, { replace: true });
  };

  useEffect(() => {
    if (submitState.status === 'success') {
      const timer = window.setTimeout(() => {
        receiptHeadingRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
    if (submitState.status === 'error') {
      const timer = window.setTimeout(() => {
        serverErrorRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [submitState.status]);

  const errorEntries = Object.entries(errors)
    .filter(([field, err]) => FIELD_LABELS[field] && err?.message)
    .sort(([a], [b]) => errorOrderIndex(a) - errorOrderIndex(b));

  useEffect(() => {
    if (showErrorSummary && errorEntries.length === 0) {
      setShowErrorSummary(false);
    }
  }, [showErrorSummary, errorEntries.length]);

  const onInvalid = () => {
    setShowErrorSummary(true);
    window.setTimeout(() => {
      errorSummaryRef.current?.focus();
    }, 30);
  };

  const handleErrorLinkClick = (event, field) => {
    event.preventDefault();
    document.getElementById(field)?.focus();
  };

  const onSubmit = async (data) => {
    if (submittingRef.current) {
      return;
    }

    setShowErrorSummary(false);
    submittingRef.current = true;
    setSubmitState({ status: 'submitting', receipt: null, errorMessage: '' });

    try {
      const { httpStatus, data: responseBody } = await submitEnquiry({
        fullName: data.fullName,
        phone: data.phone,
        email: data.email || '',
        serviceCategory: data.serviceCategory,
        occasion: data.occasion || '',
        requiredDate: data.requiredDate || '',
        designReference: data.designReference || '',
        message: data.message,
        website: data.website || '',
      });

      // Only show confirmed receipt when the backend explicitly persisted (201 Created)
      if (
        httpStatus !== 201 ||
        responseBody?.status !== 'created' ||
        !responseBody?.enquiry?.enquiryNumber
      ) {
        setSubmitState({
          status: 'error',
          receipt: null,
          errorMessage:
            'Your enquiry could not be confirmed as saved. Your details are still in the form — please try again.',
        });
        return;
      }

      const saved = responseBody.enquiry;
      const exactLabel =
        saved.serviceLabel ||
        SERVICE_LABEL_MAP[saved.serviceCategory] ||
        SERVICE_LABEL_MAP[data.serviceCategory] ||
        data.serviceCategory;

      setSubmitState({
        status: 'success',
        receipt: {
          enquiryNumber: saved.enquiryNumber,
          fullName: data.fullName,
          serviceLabel: exactLabel,
          designReference: saved.designReference || '',
          occasion: saved.occasion || '',
          requiredDate: saved.requiredDate || '',
          submittedAt: new Date(saved.submittedAt).toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short',
            timeZone: 'Asia/Kolkata',
          }),
        },
        errorMessage: '',
      });

      reset({
        fullName: '',
        phone: '',
        email: '',
        serviceCategory: 'hand-embroidery',
        occasion: '',
        requiredDate: '',
        designReference: '',
        message: '',
        website: '',
      });

      window.scrollTo({ top: 180, behavior: 'smooth' });
    } catch (error) {
      // Map server field validation errors straight back onto the form inputs
      if (error?.status === 400 && error?.data?.errors) {
        let hasFieldError = false;
        Object.entries(error.data.errors).forEach(([field, msg]) => {
          if (typeof msg === 'string' && field !== 'body' && field !== 'website') {
            setError(field, { type: 'server', message: msg });
            hasFieldError = true;
          }
        });
        if (hasFieldError) {
          setShowErrorSummary(true);
        }
      }

      let message =
        'Unable to reach the server right now. Your details are still in the form — please check your connection and try again.';
      if (error?.status === 503) {
        message =
          'Enquiry submission is temporarily unavailable right now. Your details are still in the form — please try again shortly.';
      } else if (error?.status === 429) {
        message =
          error.message ||
          'Too many attempts from this connection. Please wait a few minutes and try again.';
      } else if (error?.status && error?.message) {
        message = error.message;
      }

      setSubmitState({
        status: 'error',
        receipt: null,
        errorMessage: message,
      });
    } finally {
      submittingRef.current = false;
    }
  };

  const handleStartNewEnquiry = () => {
    setSubmitState({ status: 'idle', receipt: null, errorMessage: '' });
  };

  const renderError = (field, error) =>
    error ? (
      <p
        id={`${field}-error`}
        role="alert"
        className="mt-2 flex items-start gap-1.5 text-[0.82rem] font-medium text-wine"
      >
        <AlertCircle
          className="mt-0.5 h-3.5 w-3.5 shrink-0"
          strokeWidth={1.8}
          aria-hidden="true"
        />
        <span>{error.message}</span>
      </p>
    ) : null;

  const isSubmitting = submitState.status === 'submitting';

  return (
    <>
      <PageHero
        eyebrow={ENQUIRY_PAGE_CONTENT.hero.eyebrow}
        title={ENQUIRY_PAGE_CONTENT.hero.title}
        subtitle={ENQUIRY_PAGE_CONTENT.hero.subtitle}
      />

      <section className="editorial-section bg-ivory text-ink">
        <div className="editorial-container grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {submitState.status === 'success' && submitState.receipt ? (
                <motion.div
                  key="enquiry-success"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                  className="border border-peacock/35 bg-sage p-7 sm:p-10"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-peacock"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="editorial-eyebrow text-peacock">
                        Enquiry Saved
                      </p>
                      <h2
                        ref={receiptHeadingRef}
                        tabIndex={-1}
                        className="type-subheading mt-3 text-[clamp(1.75rem,3vw,2.35rem)] text-ink focus-visible:outline-2 focus-visible:outline-peacock"
                      >
                        Thank you, {submitState.receipt.fullName}.
                      </h2>
                      <p className="mt-3 text-[0.95rem] leading-[1.7] text-ink-secondary">
                        Your enquiry has been saved with Anu&apos;s Designers.
                        Keep your enquiry number handy if you follow up later.
                        No automatic WhatsApp or email message has been sent.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-8 grid gap-4 border-t border-border pt-6 text-[0.9rem] sm:grid-cols-2">
                    <div>
                      <dt className={labelBaseClasses}>Enquiry Number</dt>
                      <dd className="mt-1 font-semibold text-wine">
                        {submitState.receipt.enquiryNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className={labelBaseClasses}>Service</dt>
                      <dd className="mt-1 text-ink">
                        {submitState.receipt.serviceLabel}
                      </dd>
                    </div>
                    {submitState.receipt.designReference && (
                      <div>
                        <dt className={labelBaseClasses}>Photo Code</dt>
                        <dd className="mt-1 text-ink">
                          {submitState.receipt.designReference}
                        </dd>
                      </div>
                    )}
                    {submitState.receipt.occasion && (
                      <div>
                        <dt className={labelBaseClasses}>Occasion</dt>
                        <dd className="mt-1 text-ink">
                          {submitState.receipt.occasion}
                        </dd>
                      </div>
                    )}
                    {submitState.receipt.requiredDate && (
                      <div>
                        <dt className={labelBaseClasses}>Requested Date</dt>
                        <dd className="mt-1 text-ink">
                          {submitState.receipt.requiredDate}
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className={labelBaseClasses}>Submitted (IST)</dt>
                      <dd className="mt-1 text-ink">
                        {submitState.receipt.submittedAt}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-9 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={handleStartNewEnquiry}
                      className="btn-editorial-primary"
                    >
                      Send Another Enquiry
                    </button>
                    <Link
                      to="/gallery"
                      className="inline-flex min-h-[44px] items-center font-display text-[0.75rem] font-semibold tracking-[0.1em] uppercase text-peacock hover:text-peacock-deep"
                    >
                      Back to Gallery
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="enquiry-form"
                  noValidate
                  onSubmit={handleSubmit(onSubmit, onInvalid)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-7 border border-border bg-white p-6 sm:p-9"
                >
                  {showErrorSummary && errorEntries.length > 0 && (
                    <div
                      ref={errorSummaryRef}
                      role="alert"
                      tabIndex={-1}
                      aria-labelledby="enquiry-error-summary-title"
                      className="border border-wine bg-wine/8 px-5 py-4 text-wine focus-visible:outline-2 focus-visible:outline-wine"
                    >
                      <h2
                        id="enquiry-error-summary-title"
                        className="font-display text-[0.8125rem] font-semibold tracking-[0.06em] uppercase"
                      >
                        Please check {errorEntries.length === 1 ? 'this field' : `these ${errorEntries.length} fields`}
                      </h2>
                      <ul className="mt-2.5 flex flex-col gap-1.5 text-[0.875rem] font-medium">
                        {errorEntries.map(([field, err]) => (
                          <li key={field}>
                            <a
                              href={`#${field}`}
                              onClick={(event) => handleErrorLinkClick(event, field)}
                              className="underline decoration-wine/70 underline-offset-4 hover:text-ink"
                            >
                              {FIELD_LABELS[field]}: {err.message}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {submitState.status === 'error' && (
                    <div
                      ref={serverErrorRef}
                      tabIndex={-1}
                      role="alert"
                      aria-live="assertive"
                      className="flex items-start gap-3 border border-wine bg-wine/8 px-5 py-4 text-[0.9rem] font-medium text-wine focus-visible:outline-2 focus-visible:outline-wine"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                      <span>{submitState.errorMessage}</span>
                    </div>
                  )}

                  {/* Design reference link pill when coming from gallery */}
                  {currentReference && (
                    <div className="flex items-center justify-between gap-4 border border-gold bg-sage px-5 py-3.5">
                      <div>
                        <p className="editorial-eyebrow text-wine">
                          Selected Gallery Photo
                        </p>
                        <p className="mt-0.5 text-[0.94rem] text-ink">
                          {currentReference}
                          {matchedPlate ? ` — ${matchedPlate.title}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleClearReference}
                        aria-label="Remove linked design reference"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-border bg-white text-ink transition-colors hover:border-peacock hover:text-peacock"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {/* Honeypot field — hidden from real users & screen readers */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '-9999px',
                      width: '1px',
                      height: '1px',
                      overflow: 'hidden',
                    }}
                  >
                    <label htmlFor="website">Leave this field blank</label>
                    <input
                      id="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register('website')}
                    />
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label htmlFor="serviceCategory" className={labelBaseClasses}>
                      Service Category *
                    </label>
                    <select
                      id="serviceCategory"
                      {...register('serviceCategory')}
                      aria-invalid={Boolean(errors.serviceCategory)}
                      aria-describedby={describedBy(errors.serviceCategory && 'serviceCategory-error')}
                      className={`${inputBaseClasses} cursor-pointer`}
                    >
                      {ENQUIRY_PAGE_CONTENT.serviceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {renderError('serviceCategory', errors.serviceCategory)}
                  </div>

                  {/* Name & Phone */}
                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className={labelBaseClasses}>
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        {...register('fullName')}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={describedBy(errors.fullName && 'fullName-error')}
                        className={inputBaseClasses}
                      />
                      {renderError('fullName', errors.fullName)}
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelBaseClasses}>
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="e.g. +91 98765 43210"
                        {...register('phone')}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={describedBy('phone-hint', errors.phone && 'phone-error')}
                        className={inputBaseClasses}
                      />
                      <p id="phone-hint" className="type-caption mt-1.5 text-ink-secondary">
                        7–15 digits. Spaces, dashes, and +91 are accepted.
                      </p>
                      {renderError('phone', errors.phone)}
                    </div>
                  </div>

                  {/* Email & Reference ID */}
                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className={labelBaseClasses}>
                        Email (Optional)
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="name@example.com"
                        {...register('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={describedBy(errors.email && 'email-error')}
                        className={inputBaseClasses}
                      />
                      {renderError('email', errors.email)}
                    </div>

                    <div>
                      <label htmlFor="designReference" className={labelBaseClasses}>
                        Photo Code (Optional)
                      </label>
                      <input
                        id="designReference"
                        type="text"
                        placeholder="e.g. AD-HE-01"
                        {...register('designReference')}
                        aria-invalid={Boolean(errors.designReference)}
                        aria-describedby={describedBy(errors.designReference && 'designReference-error')}
                        className={inputBaseClasses}
                      />
                      {renderError('designReference', errors.designReference)}
                    </div>
                  </div>

                  {/* Occasion & Date */}
                  <div className="grid gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="occasion" className={labelBaseClasses}>
                        Occasion (Optional)
                      </label>
                      <input
                        id="occasion"
                        type="text"
                        placeholder="Wedding, festive, custom wear..."
                        {...register('occasion')}
                        aria-invalid={Boolean(errors.occasion)}
                        aria-describedby={describedBy(errors.occasion && 'occasion-error')}
                        className={inputBaseClasses}
                      />
                      <div className="mt-3 flex flex-wrap gap-2">
                        {ENQUIRY_PAGE_CONTENT.occasionSuggestions.map((tag) => {
                          const selected = currentOccasion === tag;
                          return (
                            <button
                              key={tag}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setValue('occasion', tag, { shouldValidate: true })}
                              className={`inline-flex min-h-[44px] items-center gap-1.5 border px-3.5 py-2 font-sans text-[0.78125rem] font-medium tracking-[0.02em] transition-colors ${
                                selected
                                  ? 'border-peacock bg-peacock text-white'
                                  : 'border-border bg-ivory text-ink-secondary hover:border-peacock hover:text-peacock'
                              }`}
                            >
                              {selected && (
                                <Check
                                  className="h-3 w-3 shrink-0"
                                  strokeWidth={2.2}
                                  aria-hidden="true"
                                />
                              )}
                              <span>{tag}</span>
                            </button>
                          );
                        })}
                      </div>
                      {renderError('occasion', errors.occasion)}
                    </div>

                    <div>
                      <label htmlFor="requiredDate" className={labelBaseClasses}>
                        Preferred / Required Date (Optional)
                      </label>
                      <input
                        id="requiredDate"
                        type="date"
                        min={minDate}
                        {...register('requiredDate')}
                        aria-invalid={Boolean(errors.requiredDate)}
                        aria-describedby={describedBy('requiredDate-hint', errors.requiredDate && 'requiredDate-error')}
                        className={inputBaseClasses}
                      />
                      <p id="requiredDate-hint" className="type-caption mt-1.5 text-ink-secondary">
                        Optional · today or later (Salem time, IST).
                      </p>
                      {renderError('requiredDate', errors.requiredDate)}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className={labelBaseClasses}>
                      What Do You Need? *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Tell us about your saree, fabric, design idea, or any questions..."
                      {...register('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={describedBy(errors.message && 'message-error')}
                      className={`${inputBaseClasses} resize-y`}
                    />
                    {renderError('message', errors.message)}
                  </div>

                  {/* Brief privacy / channel clarification */}
                  <p className="type-caption border-t border-border pt-5 text-ink-secondary">
                    {ENQUIRY_PAGE_CONTENT.privacyNote}
                  </p>

                  {/* Submit row */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-editorial-primary px-8"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <span>Sending Enquiry...</span>
                        </>
                      ) : (
                        <span>
                          {submitState.status === 'error'
                            ? 'Retry Sending Enquiry'
                            : 'Send Enquiry'}
                        </span>
                      )}
                    </button>

                    <p className="type-caption text-ink-secondary">
                      Fields marked * are required.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Sidebar: Studio Details & WhatsApp Placeholder */}
          <aside className="flex flex-col gap-8 lg:col-span-5 lg:border-l lg:border-border lg:pl-12">
            <div>
              <p className="editorial-eyebrow text-peacock">Studio Contact</p>
              <dl className="mt-6 flex flex-col gap-5">
                {ENQUIRY_CTA_CONTENT.contactPlaceholders.map((item) => (
                  <div key={item.label} className="border-b border-border pb-4">
                    <dt className="editorial-eyebrow text-ink-secondary">
                      {item.label}
                    </dt>
                    <dd className="type-body mt-1.5 text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t-2 border-gold bg-sage p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-peacock">
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                <p className="editorial-eyebrow">WhatsApp</p>
              </div>
              <p className="mt-3 text-[0.94rem] leading-[1.68] text-ink-secondary">
                A quick WhatsApp button will be added here once the owner
                confirms the studio phone number.
              </p>
              <p className="editorial-eyebrow mt-4 text-wine">
                Waiting for Studio Phone Number
              </p>
            </div>

            <div className="type-body text-[0.94rem] text-ink-secondary">
              <p className="editorial-eyebrow text-ink">
                Saw a design you liked?
              </p>
              <p className="mt-2">
                Open any photo in the{' '}
                <Link
                  to="/gallery"
                  className="font-semibold text-peacock underline decoration-gold underline-offset-4 transition-colors hover:text-peacock-deep"
                >
                  Gallery
                </Link>{' '}
                and tap &ldquo;Ask About This Design&rdquo; to add its photo code
                automatically.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default EnquirePage;
