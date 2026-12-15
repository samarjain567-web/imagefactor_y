import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import {
  BOOKING_SERVICES,
  STUDIO_CONFIG,
  buildWhatsAppBookingUrl,
} from '../config/studio';

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  location: string;
  duration: string;
  budget: string;
  message: string;
}

type FieldErrors = Partial<Record<keyof BookingFormState, string>>;

interface SubmissionReceipt {
  savedToServer: boolean;
  referenceCode?: string;
  whatsappUrl: string;
  submittedData: BookingFormState;
}

export function BookPage() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') ?? '';

  const initialService = BOOKING_SERVICES.includes(
    requestedService as (typeof BOOKING_SERVICES)[number]
  )
    ? requestedService
    : 'Wedding';

  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    email: '',
    service: initialService,
    preferredDate: '',
    location: '',
    duration: '',
    budget: '',
    message: '',
  });

  useEffect(() => {
    if (
      requestedService &&
      BOOKING_SERVICES.includes(requestedService as (typeof BOOKING_SERVICES)[number])
    ) {
      setForm((prev) => ({ ...prev, service: requestedService }));
    }
  }, [requestedService]);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const todayIso = new Date().toISOString().split('T')[0];

  const validate = (state: BookingFormState): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (state.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const phoneDigits = state.phone.replace(/[\s\-().+]/g, '');
    if (!/^\d{10,15}$/.test(phoneDigits)) {
      nextErrors.phone = 'Enter a valid 10–15 digit phone or WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(state.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!state.service) {
      nextErrors.service = 'Please select a photography service.';
    }
    if (!state.preferredDate) {
      nextErrors.preferredDate = 'Please select your preferred shoot date.';
    }
    if (state.location.trim().length < 2) {
      nextErrors.location = 'Please enter the city or venue location.';
    }
    if (state.duration.trim().length < 1) {
      nextErrors.duration = 'Please specify expected hours or days.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof BookingFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json().catch(() => null);

      if (response.ok && data?.success) {
        const whatsappUrl = buildWhatsAppBookingUrl({
          ...form,
          referenceCode: data.referenceCode,
        });
        setReceipt({
          savedToServer: true,
          referenceCode: data.referenceCode,
          whatsappUrl,
          submittedData: { ...form },
        });
      } else if (response.status === 400 && data?.fieldErrors) {
        setErrors(data.fieldErrors);
        setSubmitError(data.error || 'Please review the highlighted fields.');
      } else {
        // Fallback when backend storage isn't reachable — treat cleanly as enquiry via WhatsApp
        const whatsappUrl = buildWhatsAppBookingUrl(form);
        setReceipt({
          savedToServer: false,
          whatsappUrl,
          submittedData: { ...form },
        });
      }
    } catch {
      const whatsappUrl = buildWhatsAppBookingUrl(form);
      setReceipt({
        savedToServer: false,
        whatsappUrl,
        submittedData: { ...form },
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass = (hasError?: boolean) =>
    `w-full border bg-[#141412] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#6E6860] focus:outline-none transition-colors ${
      hasError
        ? 'border-rose-400/70 focus:border-rose-400'
        : 'border-white/15 focus:border-[#C69C6D]'
    }`;

  return (
    <div className="bg-[#0D0D0C] pt-28 pb-24 text-[#F4F1EA] sm:pt-36">
      <PageMeta
        title="Book a Shoot — IMAGEFACTOR_Y | Sanchay Verma"
        description="Submit a photography booking enquiry with Sanchay Verma (IMAGEFACTOR_Y) for wedding, pre-wedding, portrait, product, street, nature, or event shoots."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="border-b border-white/10 pb-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-[11px] tracking-[0.24em] text-[#C69C6D] uppercase">
              Booking Enquiry · {STUDIO_CONFIG.brandName}
            </p>
            <div className="inline-flex items-center gap-2 border border-white/12 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-[#9A9389] uppercase">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  STUDIO_CONFIG.availableForBookings ? 'bg-emerald-400' : 'bg-[#C69C6D]'
                }`}
              />
              <span>
                {STUDIO_CONFIG.availableForBookings
                  ? STUDIO_CONFIG.bookingStatusText
                  : STUDIO_CONFIG.unavailableStatusText}
              </span>
            </div>
          </div>

          <h1 className="mt-4 font-serif text-5xl font-normal sm:text-6xl">
            Book Your Shoot
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#9A9389] sm:text-base">
            Share your shoot requirements below to submit an enquiry to{' '}
            <span className="text-[#F4F1EA]">{STUDIO_CONFIG.photographer}</span>. Once submitted, you
            can send the complete formatted brief directly on WhatsApp or call to check date availability.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Left: Form or Submission Confirmation */}
          <div className="lg:col-span-8">
            {receipt ? (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-[#C69C6D]/40 bg-[#141412] p-6 sm:p-10"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[#C69C6D]" />
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.22em] text-[#C69C6D] uppercase">
                      {receipt.savedToServer
                        ? `Enquiry Recorded · Ref ${receipt.referenceCode}`
                        : 'Enquiry Ready for Direct Submission'}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-normal sm:text-4xl">
                      Thank you, {receipt.submittedData.fullName}.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#9A9389]">
                      {receipt.savedToServer
                        ? 'Your booking enquiry has been saved to our studio register. Please note this is an enquiry — final date confirmation happens once Sanchay reviews availability with you directly.'
                        : 'Your formatted booking enquiry is ready below. Send it directly via WhatsApp or call Sanchay Verma to confirm availability for your preferred date.'}
                    </p>
                  </div>
                </div>

                {/* Enquiry Summary */}
                <div className="mt-8 grid gap-4 border-y border-white/10 py-6 text-sm sm:grid-cols-2">
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                      Service
                    </span>
                    <p className="mt-1 text-[#F4F1EA]">{receipt.submittedData.service}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                      Preferred Date
                    </span>
                    <p className="mt-1 text-[#F4F1EA]">{receipt.submittedData.preferredDate}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                      Location
                    </span>
                    <p className="mt-1 text-[#F4F1EA]">{receipt.submittedData.location}</p>
                  </div>
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                      Duration
                    </span>
                    <p className="mt-1 text-[#F4F1EA]">{receipt.submittedData.duration}</p>
                  </div>
                  {receipt.submittedData.budget && (
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                        Estimated Budget
                      </span>
                      <p className="mt-1 text-[#F4F1EA]">{receipt.submittedData.budget}</p>
                    </div>
                  )}
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                      Contact
                    </span>
                    <p className="mt-1 text-[#F4F1EA]">
                      {receipt.submittedData.phone} · {receipt.submittedData.email}
                    </p>
                  </div>
                </div>

                {/* Two Required Post-Submission Contact Options */}
                <div className="mt-8">
                  <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-[#9A9389] uppercase">
                    Continue Directly With {STUDIO_CONFIG.photographer}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={receipt.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 border border-[#C69C6D] bg-[#C69C6D] px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-colors hover:bg-[#F4F1EA] hover:border-[#F4F1EA]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send Booking via WhatsApp</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>

                    <a
                      href={STUDIO_CONFIG.phoneHref}
                      className="inline-flex items-center gap-2.5 border border-white/25 px-6 py-3.5 text-xs font-medium tracking-[0.18em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                    >
                      <Phone className="h-4 w-4 text-[#C69C6D]" />
                      <span>Call {STUDIO_CONFIG.phoneDisplay}</span>
                    </a>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="editorial-underline font-mono text-xs tracking-[0.16em] text-[#9A9389] uppercase hover:text-[#F4F1EA]"
                  >
                    Edit or Submit Another Enquiry
                  </button>
                  <Link
                    to="/#portfolio"
                    className="editorial-underline font-mono text-xs tracking-[0.16em] text-[#C69C6D] uppercase"
                  >
                    Return to Portfolio
                  </Link>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 border border-white/10 bg-[#141412]/70 p-6 sm:p-10"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#9A9389] uppercase">
                    Shoot Enquiry Form
                  </p>
                  <span className="font-mono text-[10px] text-[#C69C6D]">* Required fields</span>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="border border-rose-400/40 bg-rose-950/25 px-4 py-3 text-sm text-rose-200"
                  >
                    {submitError}
                  </div>
                )}

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/90 uppercase"
                    >
                      Full Name <span className="text-[#C69C6D]">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Your full name"
                      className={inputBaseClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/90 uppercase"
                    >
                      Phone Number <span className="text-[#C69C6D]">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className={inputBaseClass(Boolean(errors.phone))}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/90 uppercase"
                    >
                      Email Address <span className="text-[#C69C6D]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      className={inputBaseClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/90 uppercase"
                    >
                      Photography Service <span className="text-[#C69C6D]">*</span>
                    </label>
                    <select
                      id="service"
                      required
                      value={form.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      className={inputBaseClass(Boolean(errors.service))}
                    >
                      {BOOKING_SERVICES.map((option) => (
                        <option key={option} value={option} className="bg-[#141412] text-[#F4F1EA]">
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.service}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/90 uppercase"
                    >
                      Preferred Shoot Date <span className="text-[#C69C6D]">*</span>
                    </label>
                    <input
                      id="preferredDate"
                      type="date"
                      required
                      min={todayIso}
                      value={form.preferredDate}
                      onChange={(e) => handleChange('preferredDate', e.target.value)}
                      className={inputBaseClass(Boolean(errors.preferredDate))}
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.preferredDate}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/90 uppercase"
                    >
                      Shoot Location <span className="text-[#C69C6D]">*</span>
                    </label>
                    <input
                      id="location"
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) => handleChange('location', e.target.value)}
                      placeholder="City, venue, or studio"
                      className={inputBaseClass(Boolean(errors.location))}
                    />
                    {errors.location && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.location}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="duration"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/90 uppercase"
                    >
                      Number of Hours / Days <span className="text-[#C69C6D]">*</span>
                    </label>
                    <input
                      id="duration"
                      type="text"
                      required
                      value={form.duration}
                      onChange={(e) => handleChange('duration', e.target.value)}
                      placeholder="e.g., 4 hours, 2 days"
                      className={inputBaseClass(Boolean(errors.duration))}
                    />
                    {errors.duration && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.duration}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/90 uppercase"
                    >
                      Estimated Budget <span className="text-[#9A9389]">(Optional)</span>
                    </label>
                    <input
                      id="budget"
                      type="text"
                      value={form.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      placeholder="Optional range in INR"
                      className={inputBaseClass(false)}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-[#F4F1EA]/90 uppercase"
                  >
                    Additional Requirements / Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share your vision, schedule, mood references, or specific deliverables..."
                    className={inputBaseClass(false)}
                  />
                </div>

                <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-2 text-xs text-[#9A9389]">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#C69C6D]" />
                    <span>Submits as an enquiry; WhatsApp &amp; direct call follow-up provided immediately.</span>
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex shrink-0 items-center justify-center gap-2.5 border border-[#F4F1EA] bg-[#F4F1EA] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-colors hover:border-[#C69C6D] hover:bg-[#C69C6D] disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Calendar className="h-4 w-4" />
                        <span>Submit Booking Enquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct Studio Desk */}
          <div className="lg:col-span-4">
            <Reveal delay={0.1}>
              <div className="space-y-6 border border-white/10 bg-[#141412] p-6 sm:p-8">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.22em] text-[#C69C6D] uppercase">
                    Direct Studio Desk
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-normal">
                    {STUDIO_CONFIG.photographer}
                  </h2>
                  <p className="mt-1 font-mono text-xs tracking-[0.14em] text-[#9A9389] uppercase">
                    {STUDIO_CONFIG.brandName}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#9A9389]">
                  Prefer a quick conversation before filling out details? Reach out directly via phone
                  or WhatsApp to discuss dates and creative direction.
                </p>

                <div className="space-y-3 border-t border-white/10 pt-5">
                  <a
                    href={STUDIO_CONFIG.phoneHref}
                    className="flex items-center justify-between border border-white/15 px-4 py-3.5 text-xs tracking-[0.16em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-[#C69C6D]" />
                      <span>Call {STUDIO_CONFIG.phoneDisplay}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={`https://wa.me/${STUDIO_CONFIG.phoneRaw}?text=${encodeURIComponent(
                      `Hello Sanchay (${STUDIO_CONFIG.brandLower}), I'd like to enquire about booking a photography shoot.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-white/15 px-4 py-3.5 text-xs tracking-[0.16em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                  >
                    <span className="flex items-center gap-2.5">
                      <MessageCircle className="h-4 w-4 text-[#C69C6D]" />
                      <span>WhatsApp Enquiry</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div className="border-t border-white/10 pt-5 text-xs text-[#9A9389]">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#F4F1EA]/80 uppercase">
                    How Booking Works
                  </p>
                  <ol className="mt-3 space-y-2.5 leading-relaxed">
                    <li>01 · Submit your shoot brief and preferred date.</li>
                    <li>02 · Continue via WhatsApp or phone for immediate alignment.</li>
                    <li>03 · Receive tailored coverage plan &amp; date confirmation.</li>
                  </ol>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
