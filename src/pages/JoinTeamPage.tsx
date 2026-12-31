import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Mail, Send } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { teamRoles } from '../data/team';
import { siteConfig } from '../data/siteConfig';
import { hasMediaAsset } from '../utils/media';

const ROLE_IMAGES: Record<string, string> = {
  'campus-ambassador': '/media-assets/experiences/community-ambassadors.jpg',
  'event-promoters': '/media-assets/experiences/nightlife.jpg',
  'social-promoters': '/media-assets/experiences/sundowner.jpg',
  'on-ground-marketing': '/media-assets/experiences/campus-stage.jpg',
  'pr-marketing': '/media-assets/experiences/corporate.jpg',
  'creative-team': '/media-assets/experiences/community-creative.jpg',
};

interface ApplicationForm {
  fullName: string;
  email: string;
  phone: string;
  age: string;
  collegeOrCityArea: string;
  role: string;
  instagramHandle: string;
  whyAntidote: string;
}

export function JoinTeamPage() {
  const [searchParams] = useSearchParams();
  const initialRoleParam = searchParams.get('role');
  const matchedRole =
    teamRoles.find((r) => r.id === initialRoleParam)?.title || teamRoles[0].title;

  const [form, setForm] = useState<ApplicationForm>({
    fullName: '',
    email: '',
    phone: '',
    age: '',
    collegeOrCityArea: '',
    role: matchedRole,
    instagramHandle: '',
    whyAntidote: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationForm, string>>>({});
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<
    | { type: 'idle' }
    | { type: 'submitting' }
    | { type: 'submitted' }
    | { type: 'stored'; message: string }
    | { type: 'unconfigured'; mailtoHref: string }
    | { type: 'error'; message: string }
  >({ type: 'idle' });

  useEffect(() => {
    if (initialRoleParam) {
      const roleMatch = teamRoles.find((r) => r.id === initialRoleParam);
      if (roleMatch) {
        setForm((prev) => ({ ...prev, role: roleMatch.title }));
      }
    }
  }, [initialRoleParam]);

  const selectRoleAndScroll = (roleTitle: string) => {
    setForm((prev) => ({ ...prev, role: roleTitle }));
    document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const updateField = <K extends keyof ApplicationForm>(key: K, value: ApplicationForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = () => {
    const next: Partial<Record<keyof ApplicationForm, string>> = {};
    const fullName = form.fullName.trim();
    if (!fullName || fullName.length < 2 || fullName.length > 120) {
      next.fullName = 'Full name is required (2–120 characters).';
    }
    const email = form.email.trim();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Enter a valid email address.';
    }
    const phone = form.phone.trim();
    const digits = phone.replace(/\D/g, '');
    if (!/^[+\d().\s-]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
      next.phone = 'Enter a valid phone number (10–15 digits).';
    }
    if (form.age.trim() && !/^\d{1,2}$/.test(form.age.trim())) {
      next.age = 'Enter age in digits (e.g. 20).';
    }
    const college = form.collegeOrCityArea.trim();
    if (!college || college.length < 2 || college.length > 160) {
      next.collegeOrCityArea = 'Please enter your college or Pune area (2–160 characters).';
    }
    const why = form.whyAntidote.trim();
    if (!why || why.length < 10 || why.length > 5000) {
      next.whyAntidote = 'Tell us briefly about your interest or experience (10–5,000 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Team Application] ${form.role} — ${form.fullName}`
    );
    const body = encodeURIComponent(
      `Full Name: ${form.fullName}\nRole: ${form.role}\nEmail: ${form.email}\nPhone: ${form.phone}\nAge: ${
        form.age || 'N/A'
      }\nCollege / Area: ${form.collegeOrCityArea}\nInstagram: ${
        form.instagramHandle || 'N/A'
      }\n\nPitch:\n${form.whyAntidote}`
    );
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const endpoint = siteConfig.formBackend.applyEndpointUrl.trim();
    if (!endpoint) {
      setStatus({ type: 'unconfigured', mailtoHref: buildMailtoHref() });
      return;
    }

    setStatus({ type: 'submitting' });
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...form, website: honeypot }),
      });
      const rawText = await res.text();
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
      if (!res.ok) {
        if (result.code === 'not_configured') {
          setStatus({ type: 'unconfigured', mailtoHref: buildMailtoHref() });
          return;
        }
        if (result.stored) {
          setStatus({
            type: 'stored',
            message:
              result.error ||
              'Your application was saved, but the notification email could not be sent. Please do not submit it again.',
          });
          return;
        }
        throw new Error(result.error || `Submission failed (${res.status})`);
      }
      setStatus({ type: 'submitted' });
      setForm({
        fullName: '',
        email: '',
        phone: '',
        age: '',
        collegeOrCityArea: '',
        role: matchedRole,
        instagramHandle: '',
        whyAntidote: '',
      });
    } catch (err) {
      setStatus({
        type: 'error',
        message: err instanceof Error ? err.message : 'Unable to send application right now.',
      });
    }
  };

  const inputClass =
    'w-full bg-[#080808] border border-[#242424] focus:border-[#E63946] outline-none px-4 py-3.5 text-sm text-[#F5F2EC] placeholder:text-[#858585]/60 transition-colors';
  const labelClass = 'block font-mono text-[11px] uppercase tracking-[0.18em] text-[#858585] mb-2';

  return (
    <>
      <SeoHead
        title="Join Our Team — ANTIDOTE ENTERTAINMENT | Pune"
        description="Apply to join Antidote Entertainment as a Campus Ambassador, Event Promoter, Social Media Promoter, On-Ground Marketing, PR, or Creative Team member in Pune."
      />

      <PageHeader
        eyebrow="RECRUITMENT & CREW"
        headline="BE PART OF THE MOVEMENT."
        description="We’re always looking for driven students, promoters, storytellers, and creative minds across Pune to build unforgettable live moments together."
      />

      {/* Open Roles */}
      <section className="bg-[#080808] py-16 sm:py-24 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamRoles.map((role, idx) => {
              const roleImg = ROLE_IMAGES[role.id];
              return (
                <Reveal key={role.id} delay={idx * 0.05}>
                  <div className="relative h-full min-h-[320px] overflow-hidden bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors p-7 flex flex-col justify-between gap-6 group">
                    {hasMediaAsset(roleImg) && (
                      <img
                        src={roleImg}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-55 transition-all duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-[#080808]/55" />

                    <div className="relative z-10 space-y-4">
                      <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-[#E63946] bg-[#080808]/80 px-2.5 py-1 border border-[#242424]">
                        {role.tag}
                      </span>
                      <h2 className="font-display text-3xl uppercase tracking-tight text-[#F5F2EC]">
                        {role.title}
                      </h2>
                      <p className="text-sm text-[#F5F2EC]/80 leading-relaxed">{role.summary}</p>
                      <ul className="space-y-2 pt-2">
                        {role.perks.map((perk) => (
                          <li key={perk} className="flex items-start gap-2 text-xs text-[#F5F2EC]/85">
                            <Check className="w-3.5 h-3.5 text-[#E63946] shrink-0 mt-0.5" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectRoleAndScroll(role.title)}
                      className="relative z-10 w-full py-3 border border-[#F5F2EC]/25 bg-[#080808]/75 hover:border-[#E63946] hover:bg-[#E63946] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
                    >
                      APPLY FOR THIS ROLE
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="application-form" className="bg-[#151515] py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="space-y-3 mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
              CREW APPLICATION
            </p>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-[#F5F2EC]">
              SUBMIT YOUR APPLICATION.
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-[#080808] border border-[#242424] p-6 sm:p-10 space-y-5"
          >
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
                <label htmlFor="join-name" className={labelClass}>
                  Full Name *
                </label>
                <input
                  id="join-name"
                  type="text"
                  maxLength={120}
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'join-name-error' : undefined}
                  className={inputClass}
                />
                {errors.fullName && (
                  <p id="join-name-error" className="mt-1.5 text-xs text-[#E63946]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="join-email" className={labelClass}>
                  Email Address *
                </label>
                <input
                  id="join-email"
                  type="email"
                  maxLength={254}
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@email.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'join-email-error' : undefined}
                  className={inputClass}
                />
                {errors.email && (
                  <p id="join-email-error" className="mt-1.5 text-xs text-[#E63946]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label htmlFor="join-phone" className={labelClass}>
                  Phone / WhatsApp *
                </label>
                <input
                  id="join-phone"
                  type="tel"
                  maxLength={32}
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'join-phone-error' : undefined}
                  className={inputClass}
                />
                {errors.phone && (
                  <p id="join-phone-error" className="mt-1.5 text-xs text-[#E63946]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="join-age" className={labelClass}>
                  Age
                </label>
                <input
                  id="join-age"
                  type="text"
                  inputMode="numeric"
                  maxLength={2}
                  value={form.age}
                  onChange={(e) => updateField('age', e.target.value)}
                  placeholder="e.g. 20"
                  aria-invalid={Boolean(errors.age)}
                  aria-describedby={errors.age ? 'join-age-error' : undefined}
                  className={inputClass}
                />
                {errors.age && (
                  <p id="join-age-error" className="mt-1.5 text-xs text-[#E63946]">
                    {errors.age}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="join-ig" className={labelClass}>
                  Instagram Handle
                </label>
                <input
                  id="join-ig"
                  type="text"
                  maxLength={60}
                  value={form.instagramHandle}
                  onChange={(e) => updateField('instagramHandle', e.target.value)}
                  placeholder="@username"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="join-college" className={labelClass}>
                  College / Pune Area *
                </label>
                <input
                  id="join-college"
                  type="text"
                  maxLength={160}
                  value={form.collegeOrCityArea}
                  onChange={(e) => updateField('collegeOrCityArea', e.target.value)}
                  placeholder="e.g. Symbiosis, BVP, MIT, KP, Baner"
                  aria-invalid={Boolean(errors.collegeOrCityArea)}
                  aria-describedby={errors.collegeOrCityArea ? 'join-college-error' : undefined}
                  className={inputClass}
                />
                {errors.collegeOrCityArea && (
                  <p id="join-college-error" className="mt-1.5 text-xs text-[#E63946]">
                    {errors.collegeOrCityArea}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="join-role" className={labelClass}>
                  Preferred Role *
                </label>
                <select
                  id="join-role"
                  value={form.role}
                  onChange={(e) => updateField('role', e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  {teamRoles.map((role) => (
                    <option key={role.id} value={role.title} className="bg-[#080808]">
                      {role.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="join-why" className={labelClass}>
                Why Antidote? / Relevant Experience *
              </label>
              <textarea
                id="join-why"
                rows={4}
                maxLength={5000}
                value={form.whyAntidote}
                onChange={(e) => updateField('whyAntidote', e.target.value)}
                placeholder="Tell us about your campus network, past event work, or creative portfolio link..."
                aria-invalid={Boolean(errors.whyAntidote)}
                aria-describedby={errors.whyAntidote ? 'join-why-error' : undefined}
                className={inputClass}
              />
              {errors.whyAntidote && (
                <p id="join-why-error" className="mt-1.5 text-xs text-[#E63946]">
                  {errors.whyAntidote}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="inline-flex items-center gap-2.5 bg-[#E63946] hover:bg-[#c92a37] disabled:opacity-60 text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-8 py-4 transition-colors cursor-pointer"
            >
              {status.type === 'submitting' ? 'SUBMITTING...' : 'SUBMIT APPLICATION'}
              <Send className="w-3.5 h-3.5" />
            </button>

            {status.type === 'submitted' && (
              <div
                role="status"
                aria-live="polite"
                className="p-4 border border-emerald-500/40 bg-emerald-950/30 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-semibold text-[#F5F2EC]">Application submitted!</p>
                  <p className="text-[#858585] mt-0.5">
                    Our recruitment team will review your profile and reach out for the next
                    onboarding batch.
                  </p>
                </div>
              </div>
            )}

            {status.type === 'stored' && (
              <div
                role="alert"
                className="p-4 border border-amber-500/40 bg-amber-950/20 flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-sm text-[#F5F2EC]">{status.message}</p>
              </div>
            )}

            {status.type === 'unconfigured' && (
              <div
                role="alert"
                className="p-4 border border-[#E63946]/50 bg-[#151515] space-y-3"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
                  <div className="text-sm space-y-1">
                    <p className="font-semibold text-[#F5F2EC]">
                      Your application is ready to send
                    </p>
                    <p className="text-[#858585]">
                      Click below to email your application directly to our recruitment team and we
                      will review your profile for the next onboarding batch.
                    </p>
                  </div>
                </div>
                <a
                  href={status.mailtoHref}
                  className="inline-flex items-center gap-2 border border-[#E63946] text-[#F5F2EC] hover:bg-[#E63946] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Send Application via Email
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {status.type === 'error' && (
              <div
                role="alert"
                className="p-4 border border-[#E63946] bg-[#E63946]/10 text-sm text-[#F5F2EC]"
              >
                {status.message}
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
