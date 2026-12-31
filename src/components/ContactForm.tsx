import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export type InquiryType =
  | 'Event Management'
  | 'Sponsorship'
  | 'Brand Collaboration'
  | 'Artist Collaboration'
  | 'College Events'
  | 'Campus Ambassador'
  | 'Other';

const INQUIRY_OPTIONS: InquiryType[] = [
  'Event Management',
  'Sponsorship',
  'Brand Collaboration',
  'Artist Collaboration',
  'College Events',
  'Campus Ambassador',
  'Other',
];

interface ContactFormProps {
  defaultInterest?: InquiryType;
  formContext?: string;
}

interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  interest: InquiryType;
  details: string;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'submitted' }
  | { status: 'stored'; message: string }
  | { status: 'unconfigured'; mailtoHref: string }
  | { status: 'error'; message: string };

export function ContactForm({
  defaultInterest = 'Event Management',
  formContext = 'General Contact',
}: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    interest: defaultInterest,
    details: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [honeypot, setHoneypot] = useState('');

  useEffect(() => {
    setValues((prev) => ({ ...prev, interest: defaultInterest }));
  }, [defaultInterest]);

  const updateField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};
    const name = values.fullName.trim();
    if (!name || name.length < 2 || name.length > 120) {
      nextErrors.fullName = 'Please enter your full name (2–120 characters).';
    }
    const email = values.email.trim();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phone = values.phone.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    if (
      !phone ||
      !/^[+\d().\s-]+$/.test(phone) ||
      digitsOnly.length < 10 ||
      digitsOnly.length > 15
    ) {
      nextErrors.phone = 'Please enter a valid phone number (10–15 digits).';
    }
    if (values.company.trim().length > 160) {
      nextErrors.company = 'Company name must be 160 characters or fewer.';
    }
    const details = values.details.trim();
    if (!details || details.length < 10 || details.length > 5000) {
      nextErrors.details = 'Please share a brief overview (10–5,000 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Antidote Website · ${formContext}] ${values.interest} — ${values.fullName}`
    );
    const body = encodeURIComponent(
      `Full Name: ${values.fullName}\nEmail: ${values.email}\nPhone: ${values.phone}\nCompany / Brand: ${
        values.company || 'N/A'
      }\nInterested In: ${values.interest}\n\nDetails:\n${values.details}`
    );
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const endpoint = siteConfig.formBackend.contactEndpointUrl.trim();
    if (!endpoint) {
      setSubmission({ status: 'unconfigured', mailtoHref: buildMailtoHref() });
      return;
    }

    setSubmission({ status: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          source: formContext,
          ...values,
          website: honeypot,
        }),
      });
      const rawText = await response.text();
      let result: { code?: string; error?: string; stored?: boolean } = {};
      if (rawText) {
        try {
          result = JSON.parse(rawText) as {
            code?: string;
            error?: string;
            stored?: boolean;
          };
        } catch {
          result = {};
        }
      }
      if (!response.ok) {
        if (result.code === 'not_configured') {
          setSubmission({ status: 'unconfigured', mailtoHref: buildMailtoHref() });
          return;
        }
        if (result.stored) {
          setSubmission({
            status: 'stored',
            message:
              result.error ||
              'Your inquiry was saved, but the notification email could not be sent. Please do not submit it again.',
          });
          return;
        }
        throw new Error(result.error || `Submission failed (${response.status})`);
      }
      setSubmission({ status: 'submitted' });
      setValues({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        interest: defaultInterest,
        details: '',
      });
    } catch (err) {
      setSubmission({
        status: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit form right now. Please try again or email us directly.',
      });
    }
  };

  const inputClass =
    'w-full bg-[#080808] border border-[#242424] focus:border-[#E63946] outline-none px-4 py-3.5 text-sm text-[#F5F2EC] placeholder:text-[#858585]/60 transition-colors';
  const labelClass = 'block font-mono text-[11px] uppercase tracking-[0.18em] text-[#858585] mb-2';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <label className="absolute -left-[9999px]" aria-hidden="true">
        Leave this field empty
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${formContext}-fullName`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`${formContext}-fullName`}
            type="text"
            maxLength={120}
            value={values.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${formContext}-fullName-error` : undefined}
            className={inputClass}
          />
          {errors.fullName && (
            <p id={`${formContext}-fullName-error`} className="mt-1.5 text-xs text-[#E63946]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formContext}-email`} className={labelClass}>
            Email Address *
          </label>
          <input
            id={`${formContext}-email`}
            type="email"
            maxLength={254}
            value={values.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="you@brand.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formContext}-email-error` : undefined}
            className={inputClass}
          />
          {errors.email && (
            <p id={`${formContext}-email-error`} className="mt-1.5 text-xs text-[#E63946]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${formContext}-phone`} className={labelClass}>
            Phone Number *
          </label>
          <input
            id={`${formContext}-phone`}
            type="tel"
            maxLength={32}
            value={values.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+91 98XXX XXXXX"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formContext}-phone-error` : undefined}
            className={inputClass}
          />
          {errors.phone && (
            <p id={`${formContext}-phone-error`} className="mt-1.5 text-xs text-[#E63946]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${formContext}-company`} className={labelClass}>
            Company / Brand Name
          </label>
          <input
            id={`${formContext}-company`}
            type="text"
            maxLength={160}
            value={values.company}
            onChange={(e) => updateField('company', e.target.value)}
            placeholder="Brand, College, or Agency (optional)"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? `${formContext}-company-error` : undefined}
            className={inputClass}
          />
          {errors.company && (
            <p id={`${formContext}-company-error`} className="mt-1.5 text-xs text-[#E63946]">
              {errors.company}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={`${formContext}-interest`} className={labelClass}>
          I&apos;m interested in *
        </label>
        <select
          id={`${formContext}-interest`}
          value={values.interest}
          onChange={(e) => updateField('interest', e.target.value as InquiryType)}
          className={`${inputClass} cursor-pointer`}
        >
          {INQUIRY_OPTIONS.map((option) => (
            <option key={option} value={option} className="bg-[#080808] text-[#F5F2EC]">
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor={`${formContext}-details`} className={labelClass}>
          Event / Collaboration Details *
        </label>
        <textarea
          id={`${formContext}-details`}
          rows={4}
          maxLength={5000}
          value={values.details}
          onChange={(e) => updateField('details', e.target.value)}
          placeholder="Tell us about your event vision, timeline, sponsorship goals, or collaboration idea..."
          aria-invalid={Boolean(errors.details)}
          aria-describedby={errors.details ? `${formContext}-details-error` : undefined}
          className={`${inputClass} resize-y`}
        />
        {errors.details && (
          <p id={`${formContext}-details-error`} className="mt-1.5 text-xs text-[#E63946]">
            {errors.details}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submission.status === 'submitting'}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E63946] hover:bg-[#c92a37] disabled:opacity-60 text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-8 py-4 transition-colors cursor-pointer"
      >
        {submission.status === 'submitting' ? 'SENDING...' : 'SEND INQUIRY'}
        <Send className="w-3.5 h-3.5" />
      </button>

      {submission.status === 'submitted' && (
        <div
          role="status"
          aria-live="polite"
          className="p-4 border border-emerald-500/40 bg-emerald-950/30 flex items-start gap-3"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-[#F5F2EC]">Inquiry sent successfully.</p>
            <p className="text-[#858585] mt-0.5">
              Thank you for reaching out to Antidote Entertainment. Our team will review your brief
              and respond shortly.
            </p>
          </div>
        </div>
      )}

      {submission.status === 'stored' && (
        <div
          role="alert"
          className="p-4 border border-amber-500/40 bg-amber-950/20 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-sm text-[#F5F2EC]">{submission.message}</p>
        </div>
      )}

      {submission.status === 'unconfigured' && (
        <div
          role="alert"
          className="p-4 border border-[#E63946]/50 bg-[#151515] space-y-3"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
            <div className="text-sm space-y-1">
              <p className="font-semibold text-[#F5F2EC]">
                Unable to submit automatically right now
              </p>
              <p className="text-[#858585]">
                Please send your inquiry directly via email or WhatsApp and our team will respond
                shortly.
              </p>
            </div>
          </div>
          <a
            href={submission.mailtoHref}
            className="inline-flex items-center gap-2 border border-[#E63946] text-[#F5F2EC] hover:bg-[#E63946] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            Send via Email Client
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}

      {submission.status === 'error' && (
        <div
          role="alert"
          className="p-4 border border-[#E63946] bg-[#E63946]/10 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
          <p className="text-sm text-[#F5F2EC]">{submission.message}</p>
        </div>
      )}
    </form>
  );
}
