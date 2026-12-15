import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { STUDIO_CONFIG, buildWhatsAppQuickUrl } from '../config/studio';

interface ContactFormState {
  fullName: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>({
    fullName: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedInfo, setSubmittedInfo] = useState<{
    saved: boolean;
    referenceCode?: string;
    whatsappUrl: string;
  } | null>(null);

  const validate = (state: ContactFormState): ContactErrors => {
    const next: ContactErrors = {};
    if (state.fullName.trim().length < 2) next.fullName = 'Please enter your name.';
    const digits = state.phone.replace(/[\s\-().+]/g, '');
    if (!/^\d{10,15}$/.test(digits)) next.phone = 'Enter a valid 10–15 digit phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(state.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    if (state.message.trim().length < 5) next.message = 'Please enter your message.';
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    const whatsappMessage = [
      `Hello Sanchay (${STUDIO_CONFIG.brandLower}),`,
      `Name: ${form.fullName}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      form.subject ? `Subject: ${form.subject}` : null,
      `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappUrl = buildWhatsAppQuickUrl(whatsappMessage);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setSubmittedInfo({
          saved: true,
          referenceCode: data.referenceCode,
          whatsappUrl,
        });
      } else {
        setSubmittedInfo({ saved: false, whatsappUrl });
      }
    } catch {
      setSubmittedInfo({ saved: false, whatsappUrl });
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = (hasErr?: boolean) =>
    `w-full border bg-[#141412] px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#6E6860] focus:outline-none transition-colors ${
      hasErr ? 'border-rose-400/70' : 'border-white/15 focus:border-[#C69C6D]'
    }`;

  return (
    <div className="bg-[#0D0D0C] pt-28 pb-24 text-[#F4F1EA] sm:pt-36">
      <PageMeta
        title="Contact — IMAGEFACTOR_Y | Sanchay Verma"
        description="Get in touch with photographer Sanchay Verma (IMAGEFACTOR_Y) via phone, WhatsApp, email, or Instagram."
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="border-b border-white/10 pb-10"
        >
          <p className="font-mono text-[11px] tracking-[0.24em] text-[#C69C6D] uppercase">
            Contact Studio · {STUDIO_CONFIG.brandName}
          </p>
          <h1 className="mt-4 font-serif text-5xl font-normal sm:text-6xl">
            Get In Touch
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9A9389] sm:text-base">
            For shoot availability, collaborations, commercial commissions, or general questions,
            reach out directly or send a message below.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Contact Details & Quick Actions */}
          <div className="space-y-8 lg:col-span-5">
            <Reveal>
              <div className="border border-white/10 bg-[#141412] p-6 sm:p-8">
                <p className="font-mono text-[10px] tracking-[0.22em] text-[#9A9389] uppercase">
                  Studio Details
                </p>

                <dl className="mt-6 space-y-5 text-sm">
                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                      Owner &amp; Photographer
                    </dt>
                    <dd className="mt-1 font-serif text-2xl text-[#F4F1EA]">
                      {STUDIO_CONFIG.photographer}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                      Brand
                    </dt>
                    <dd className="mt-1 font-mono text-sm tracking-[0.14em] text-[#C69C6D]">
                      {STUDIO_CONFIG.brandLower}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                      Phone / WhatsApp
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={STUDIO_CONFIG.phoneHref}
                        className="inline-flex items-center gap-2 text-base text-[#F4F1EA] hover:text-[#C69C6D]"
                      >
                        <Phone className="h-4 w-4 text-[#C69C6D]" />
                        <span>{STUDIO_CONFIG.phoneDisplay}</span>
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                      Email
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${STUDIO_CONFIG.email}`}
                        className="inline-flex items-center gap-2 text-sm text-[#F4F1EA] hover:text-[#C69C6D]"
                      >
                        <Mail className="h-4 w-4 text-[#C69C6D]" />
                        <span>{STUDIO_CONFIG.email}</span>
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="font-mono text-[10px] tracking-[0.18em] text-[#9A9389] uppercase">
                      Instagram
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={STUDIO_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-[#F4F1EA] hover:text-[#C69C6D]"
                      >
                        <Instagram className="h-4 w-4 text-[#C69C6D]" />
                        <span>{STUDIO_CONFIG.instagramHandle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#9A9389]" />
                      </a>
                    </dd>
                  </div>
                </dl>

                {/* Action Buttons */}
                <div className="mt-8 grid gap-3 border-t border-white/10 pt-6">
                  <a
                    href={buildWhatsAppQuickUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-[#C69C6D] bg-[#C69C6D] px-5 py-3.5 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-colors hover:border-[#F4F1EA] hover:bg-[#F4F1EA]"
                  >
                    <span className="flex items-center gap-2.5">
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp Contact</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={STUDIO_CONFIG.phoneHref}
                    className="flex items-center justify-between border border-white/20 px-5 py-3.5 text-xs tracking-[0.18em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-[#C69C6D]" />
                      <span>Direct Call</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={STUDIO_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between border border-white/20 px-5 py-3.5 text-xs tracking-[0.18em] text-[#F4F1EA] uppercase transition-colors hover:border-[#C69C6D] hover:text-[#C69C6D]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Instagram className="h-4 w-4 text-[#C69C6D]" />
                      <span>Instagram</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <Link
                    to="/book"
                    className="flex items-center justify-between border border-[#F4F1EA] bg-[#F4F1EA] px-5 py-3.5 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-colors hover:border-[#C69C6D] hover:bg-[#C69C6D]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4" />
                      <span>Book a Shoot</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact Enquiry Form */}
          <div className="lg:col-span-7">
            {submittedInfo ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="border border-[#C69C6D]/40 bg-[#141412] p-8 sm:p-10"
              >
                <CheckCircle2 className="h-7 w-7 text-[#C69C6D]" />
                <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-[#C69C6D] uppercase">
                  {submittedInfo.saved
                    ? `Enquiry Saved · Ref ${submittedInfo.referenceCode}`
                    : 'Message Prepared for Direct Contact'}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-normal">
                  Thank you for reaching out.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9A9389]">
                  {submittedInfo.saved
                    ? 'Your message has been logged. For the quickest response, you can also open the formatted message on WhatsApp or call directly.'
                    : 'Send your enquiry directly on WhatsApp or reach out by phone to connect with Sanchay Verma.'}
                </p>

                <div className="mt-7 flex flex-wrap gap-4">
                  <a
                    href={submittedInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#C69C6D] bg-[#C69C6D] px-6 py-3 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Open in WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedInfo(null)}
                    className="border border-white/20 px-6 py-3 text-xs tracking-[0.18em] text-[#F4F1EA] uppercase hover:border-[#C69C6D]"
                  >
                    Send Another Message
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6 border border-white/10 bg-[#141412]/70 p-6 sm:p-10"
              >
                <div className="border-b border-white/10 pb-4">
                  <p className="font-mono text-[11px] tracking-[0.2em] text-[#9A9389] uppercase">
                    Contact Enquiry Form
                  </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] uppercase"
                    >
                      Full Name <span className="text-[#C69C6D]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, fullName: e.target.value }));
                        setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      placeholder="Your name"
                      className={fieldClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] uppercase"
                    >
                      Phone Number <span className="text-[#C69C6D]">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, phone: e.target.value }));
                        setErrors((p) => ({ ...p, phone: undefined }));
                      }}
                      placeholder="+91 98XXXXXXXX"
                      className={fieldClass(Boolean(errors.phone))}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] uppercase"
                    >
                      Email Address <span className="text-[#C69C6D]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, email: e.target.value }));
                        setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      className={fieldClass(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block font-mono text-[11px] tracking-[0.18em] uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                      placeholder="Collaboration, licensing, shoot enquiry..."
                      className={fieldClass(false)}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-[11px] tracking-[0.18em] uppercase"
                  >
                    Message <span className="text-[#C69C6D]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, message: e.target.value }));
                      setErrors((p) => ({ ...p, message: undefined }));
                    }}
                    placeholder="Write your message for Sanchay Verma..."
                    className={fieldClass(Boolean(errors.message))}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 border border-[#F4F1EA] bg-[#F4F1EA] px-7 py-3.5 text-xs font-medium tracking-[0.18em] text-[#0D0D0C] uppercase transition-colors hover:border-[#C69C6D] hover:bg-[#C69C6D] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
