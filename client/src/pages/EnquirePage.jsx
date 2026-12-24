import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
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
import { ENQUIRY_SERVICE_VALUES, enquirySchema } from '../lib/schemas.js';
import { EASE_EDITORIAL } from '../lib/motion.js';

const inputBaseClasses =
  'w-full border-b border-charcoal/24 bg-transparent py-3 text-[1rem] text-charcoal placeholder:text-charcoal/38 transition-colors focus:border-burgundy focus:outline-none';

const labelBaseClasses =
  'block font-sans text-[0.68rem] font-medium tracking-[0.2em] uppercase text-charcoal/64';

export function EnquirePage() {
  useDocumentTitle("Enquire — Anu's Designers | Salem");
  const [searchParams, setSearchParams] = useSearchParams();
  const [submitState, setSubmitState] = useState({
    status: 'idle', // idle | submitting | success | error
    submission: null,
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
    },
  });

  const currentReference = watch('designReference');
  const currentOccasion = watch('occasion');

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

  const onSubmit = async (data) => {
    setSubmitState({ status: 'submitting', submission: null, errorMessage: '' });

    try {
      // M02 frontend-only boundary: simulate network latency and produce a clear
      // local demo confirmation without falsely claiming delivery to the business.
      await new Promise((resolve) => window.setTimeout(resolve, 650));

      const demoReceiptId = `DEMO-${Date.now().toString().slice(-6)}`;
      setSubmitState({
        status: 'success',
        submission: {
          ...data,
          receiptId: demoReceiptId,
          submittedAt: new Date().toLocaleString('en-IN', {
            dateStyle: 'medium',
            timeStyle: 'short',
          }),
        },
        errorMessage: '',
      });
      window.scrollTo({ top: 180, behavior: 'smooth' });
    } catch {
      setSubmitState({
        status: 'error',
        submission: null,
        errorMessage:
          'Unable to complete the preview submission. Please review your details and try again.',
      });
    }
  };

  const handleResetDemo = () => {
    setSubmitState({ status: 'idle', submission: null, errorMessage: '' });
    reset({
      fullName: '',
      phone: '',
      email: '',
      serviceCategory: 'hand-embroidery',
      occasion: '',
      requiredDate: '',
      designReference: '',
      message: '',
    });
  };

  return (
    <>
      <PageHero
        eyebrow={ENQUIRY_PAGE_CONTENT.hero.eyebrow}
        title={ENQUIRY_PAGE_CONTENT.hero.title}
        subtitle={ENQUIRY_PAGE_CONTENT.hero.subtitle}
      />

      <section className="editorial-section bg-ivory text-charcoal">
        <div className="editorial-container grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="mb-10 border-t border-gold/70 bg-beige/20 px-6 py-4">
              <p className="font-sans text-[0.66rem] font-medium tracking-[0.22em] uppercase text-burgundy">
                {ENQUIRY_PAGE_CONTENT.demoBanner.title}
              </p>
              <p className="mt-1.5 text-[0.88rem] leading-[1.65] text-charcoal/72">
                {ENQUIRY_PAGE_CONTENT.demoBanner.body}
              </p>
            </div>

            <AnimatePresence mode="wait">
              {submitState.status === 'success' && submitState.submission ? (
                <motion.div
                  key="enquiry-success"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                  className="border border-gold/70 bg-beige/22 p-7 sm:p-10"
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-burgundy"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="editorial-eyebrow text-burgundy">
                        Preview Receipt · Not Transmitted to Studio
                      </p>
                      <h2 className="mt-3 font-display text-[2.2rem] font-normal leading-[1.1] text-charcoal">
                        Thank you, {submitState.submission.fullName}.
                      </h2>
                      <p className="mt-3 text-[0.95rem] leading-[1.7] text-charcoal/76">
                        Your details passed validation in preview mode. This
                        demonstration does not send enquiries to Anu&apos;s
                        Designers yet — direct studio delivery will be connected
                        in the backend phase.
                      </p>
                    </div>
                  </div>

                  <dl className="mt-8 grid gap-4 border-t border-beige pt-6 text-[0.9rem] sm:grid-cols-2">
                    <div>
                      <dt className={labelBaseClasses}>Demo Reference</dt>
                      <dd className="mt-1 font-medium text-burgundy">
                        {submitState.submission.receiptId}
                      </dd>
                    </div>
                    <div>
                      <dt className={labelBaseClasses}>Category</dt>
                      <dd className="mt-1 capitalize text-charcoal">
                        {submitState.submission.serviceCategory.replace('-', ' ')}
                      </dd>
                    </div>
                    {submitState.submission.designReference && (
                      <div>
                        <dt className={labelBaseClasses}>Design Reference ID</dt>
                        <dd className="mt-1 text-charcoal">
                          {submitState.submission.designReference}
                        </dd>
                      </div>
                    )}
                    {submitState.submission.occasion && (
                      <div>
                        <dt className={labelBaseClasses}>Occasion</dt>
                        <dd className="mt-1 text-charcoal">
                          {submitState.submission.occasion}
                        </dd>
                      </div>
                    )}
                    {submitState.submission.requiredDate && (
                      <div>
                        <dt className={labelBaseClasses}>Required Date</dt>
                        <dd className="mt-1 text-charcoal">
                          {submitState.submission.requiredDate}
                        </dd>
                      </div>
                    )}
                    <div>
                      <dt className={labelBaseClasses}>Preview Timestamp</dt>
                      <dd className="mt-1 text-charcoal">
                        {submitState.submission.submittedAt}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-9 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={handleResetDemo}
                      className="border border-charcoal bg-charcoal px-6 py-3.5 font-sans text-[0.72rem] font-medium tracking-[0.2em] uppercase text-ivory transition-colors hover:border-burgundy hover:bg-burgundy"
                    >
                      Submit Another Preview
                    </button>
                    <Link
                      to="/gallery"
                      className="font-sans text-[0.72rem] font-medium tracking-[0.18em] uppercase text-charcoal/76 hover:text-burgundy"
                    >
                      Back to Gallery
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="enquiry-form"
                  noValidate
                  onSubmit={handleSubmit(onSubmit)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-9"
                >
                  {submitState.status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 border border-burgundy/50 bg-burgundy/6 px-5 py-4 text-[0.9rem] text-burgundy"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitState.errorMessage}</span>
                    </div>
                  )}

                  {/* Design reference link pill when coming from gallery */}
                  {currentReference && (
                    <div className="flex items-center justify-between gap-4 border border-gold/65 bg-beige/28 px-5 py-3.5">
                      <div>
                        <p className="font-sans text-[0.65rem] font-medium tracking-[0.2em] uppercase text-burgundy">
                          Linked Gallery Reference
                        </p>
                        <p className="mt-0.5 text-[0.94rem] text-charcoal">
                          {currentReference}
                          {matchedPlate ? ` — ${matchedPlate.title}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleClearReference}
                        aria-label="Remove linked design reference"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-charcoal/20 text-charcoal/70 transition-colors hover:border-charcoal hover:text-charcoal"
                      >
                        <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </button>
                    </div>
                  )}

                  {/* Service Selection */}
                  <div>
                    <label htmlFor="serviceCategory" className={labelBaseClasses}>
                      Service Category *
                    </label>
                    <select
                      id="serviceCategory"
                      {...register('serviceCategory')}
                      aria-invalid={Boolean(errors.serviceCategory)}
                      className={`${inputBaseClasses} cursor-pointer`}
                    >
                      {ENQUIRY_PAGE_CONTENT.serviceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.serviceCategory && (
                      <p role="alert" className="mt-2 text-[0.82rem] text-burgundy">
                        {errors.serviceCategory.message}
                      </p>
                    )}
                  </div>

                  {/* Name & Phone */}
                  <div className="grid gap-9 sm:grid-cols-2">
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
                        className={inputBaseClasses}
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-2 text-[0.82rem] text-burgundy">
                          {errors.fullName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelBaseClasses}>
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="Your contact number"
                        {...register('phone')}
                        aria-invalid={Boolean(errors.phone)}
                        className={inputBaseClasses}
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-2 text-[0.82rem] text-burgundy">
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email & Reference ID */}
                  <div className="grid gap-9 sm:grid-cols-2">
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
                        className={inputBaseClasses}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-2 text-[0.82rem] text-burgundy">
                          {errors.email.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="designReference" className={labelBaseClasses}>
                        Gallery Reference ID (Optional)
                      </label>
                      <input
                        id="designReference"
                        type="text"
                        placeholder="e.g. AD-HE-01"
                        {...register('designReference')}
                        aria-invalid={Boolean(errors.designReference)}
                        className={inputBaseClasses}
                      />
                      {errors.designReference && (
                        <p role="alert" className="mt-2 text-[0.82rem] text-burgundy">
                          {errors.designReference.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Occasion & Date */}
                  <div className="grid gap-9 sm:grid-cols-2">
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
                        className={inputBaseClasses}
                      />
                      <div className="mt-3 flex flex-wrap gap-2">
                        {ENQUIRY_PAGE_CONTENT.occasionSuggestions.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setValue('occasion', tag, { shouldValidate: true })}
                            className={`border px-2.5 py-1 font-sans text-[0.65rem] tracking-[0.1em] transition-colors ${
                              currentOccasion === tag
                                ? 'border-burgundy bg-burgundy text-ivory'
                                : 'border-charcoal/18 text-charcoal/64 hover:border-charcoal'
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                      {errors.occasion && (
                        <p role="alert" className="mt-2 text-[0.82rem] text-burgundy">
                          {errors.occasion.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="requiredDate" className={labelBaseClasses}>
                        Preferred / Required Date (Optional)
                      </label>
                      <input
                        id="requiredDate"
                        type="date"
                        {...register('requiredDate')}
                        aria-invalid={Boolean(errors.requiredDate)}
                        className={inputBaseClasses}
                      />
                      {errors.requiredDate && (
                        <p role="alert" className="mt-2 text-[0.82rem] text-burgundy">
                          {errors.requiredDate.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className={labelBaseClasses}>
                      Additional Requirements *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      placeholder="Share fabric notes, motif ideas, or any tailoring questions..."
                      {...register('message')}
                      aria-invalid={Boolean(errors.message)}
                      className={`${inputBaseClasses} resize-y`}
                    />
                    {errors.message && (
                      <p role="alert" className="mt-2 text-[0.82rem] text-burgundy">
                        {errors.message.message}
                      </p>
                    )}
                  </div>

                  {/* Submit row */}
                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={submitState.status === 'submitting'}
                      className="inline-flex items-center justify-center gap-3 border border-charcoal bg-charcoal px-8 py-4 font-sans text-[0.74rem] font-medium tracking-[0.2em] uppercase text-ivory transition-colors hover:border-burgundy hover:bg-burgundy disabled:cursor-not-allowed disabled:opacity-65"
                    >
                      {submitState.status === 'submitting' ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <span>Validating Preview...</span>
                        </>
                      ) : (
                        <span>Complete Preview Enquiry</span>
                      )}
                    </button>

                    <p className="text-[0.78rem] text-charcoal/54">
                      Fields marked * are required.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Sidebar: Studio Details & WhatsApp Placeholder */}
          <aside className="flex flex-col gap-10 lg:col-span-5 lg:border-l lg:border-beige lg:pl-12">
            <div>
              <p className="editorial-eyebrow text-burgundy">Studio Contact</p>
              <dl className="mt-6 flex flex-col gap-5">
                {ENQUIRY_CTA_CONTENT.contactPlaceholders.map((item) => (
                  <div key={item.label} className="border-b border-beige pb-4">
                    <dt className="font-sans text-[0.66rem] font-medium tracking-[0.2em] uppercase text-charcoal/52">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-[0.96rem] leading-[1.6] text-charcoal/80">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="border-t border-gold/70 bg-beige/20 p-6 sm:p-7">
              <div className="flex items-center gap-2.5 text-burgundy">
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                <p className="editorial-eyebrow">WhatsApp Enquiry</p>
              </div>
              <p className="mt-3 text-[0.92rem] leading-[1.68] text-charcoal/74">
                A direct WhatsApp consultation link with pre-filled design
                references will activate once Anu&apos;s Designers confirms the
                verified studio phone number.
              </p>
              <p className="mt-4 font-sans text-[0.66rem] font-medium tracking-[0.2em] uppercase text-charcoal/52">
                Status · Studio Number Pending Verification
              </p>
            </div>

            <div className="text-[0.86rem] leading-[1.68] text-charcoal/62">
              <p className="font-sans text-[0.68rem] font-medium tracking-[0.2em] uppercase text-charcoal/78">
                Want to reference a design?
              </p>
              <p className="mt-2">
                Open any frame in the{' '}
                <Link
                  to="/gallery"
                  className="underline decoration-gold underline-offset-4 transition-colors hover:text-burgundy"
                >
                  Design Gallery
                </Link>{' '}
                and choose &ldquo;Enquire About This Design&rdquo; to pre-fill its
                reference ID automatically.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

export default EnquirePage;
