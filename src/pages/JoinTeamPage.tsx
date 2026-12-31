import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Mail, Send } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { teamRoles } from '../data/team';
import { siteConfig } from '../data/siteConfig';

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

  const validate = () => {
    const next: Partial<Record<keyof ApplicationForm, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Full name is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!/^[+\d().\s-]+$/.test(form.phone.trim()) || digits.length < 10 || digits.length > 15) {
      next.phone = 'Enter a valid 10-digit phone number.';
    }
    if (form.age.trim() && !/^\d{1,2}$/.test(form.age.trim())) {
      next.age = 'Enter age in digits (e.g. 20).';
    }
    if (!form.collegeOrCityArea.trim() || form.collegeOrCityArea.trim().length < 2) {
      next.collegeOrCityArea = 'Please enter your college or Pune area.';
    }
    if (!form.whyAntidote.trim() || form.whyAntidote.trim().length < 10) {
      next.whyAntidote = 'Tell us briefly about your interest or experience (min 10 characters).';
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
            {teamRoles.map((role, idx) => (
              <Reveal key={role.id} delay={idx * 0.05}>
                <div className="h-full bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors p-7 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E63946]">
                      {role.tag}
                    </span>
                    <h2 className="font-display text-3xl uppercase tracking-tight text-[#F5F2EC]">
                      {role.title}
                    </h2>
                    <p className="text-sm text-[#858585] leading-relaxed">{role.summary}</p>
                    <ul className="space-y-2 pt-2">
                      {role.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2 text-xs text-[#F5F2EC]/80">
                          <Check className="w-3.5 h-3.5 text-[#E63946] shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectRoleAndScroll(role.title)}
                    className="w-full py-3 border border-[#242424] hover:border-[#E63946] hover:bg-[#E63946] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer"
                  >
                    APPLY FOR THIS ROLE
                  </button>
                </div>
              </Reveal>
            ))}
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
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Your full name"
                  className={inputClass}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-[#E63946]">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="join-email" className={labelClass}>
                  Email Address *
                </label>
                <input
                  id="join-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@email.com"
                  className={inputClass}
                />
                {errors.email && <p className="mt-1.5 text-xs text-[#E63946]">{errors.email}</p>}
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
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98XXX XXXXX"
                  className={inputClass}
                />
                {errors.phone && <p className="mt-1.5 text-xs text-[#E63946]">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="join-age" className={labelClass}>
                  Age
                </label>
                <input
                  id="join-age"
                  type="text"
                  value={form.age}
                  onChange={(e) => setForm({ ...form, age: e.target.value })}
                  placeholder="e.g. 20"
                  className={inputClass}
                />
                {errors.age && <p className="mt-1.5 text-xs text-[#E63946]">{errors.age}</p>}
              </div>

              <div>
                <label htmlFor="join-ig" className={labelClass}>
                  Instagram Handle
                </label>
                <input
                  id="join-ig"
                  type="text"
                  value={form.instagramHandle}
                  onChange={(e) => setForm({ ...form, instagramHandle: e.target.value })}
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
                  value={form.collegeOrCityArea}
                  onChange={(e) => setForm({ ...form, collegeOrCityArea: e.target.value })}
                  placeholder="e.g. Symbiosis, BVP, MIT, KP, Baner"
                  className={inputClass}
                />
                {errors.collegeOrCityArea && (
                  <p className="mt-1.5 text-xs text-[#E63946]">{errors.collegeOrCityArea}</p>
                )}
              </div>

              <div>
                <label htmlFor="join-role" className={labelClass}>
                  Preferred Role *
                </label>
                <select
                  id="join-role"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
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
                value={form.whyAntidote}
                onChange={(e) => setForm({ ...form, whyAntidote: e.target.value })}
                placeholder="Tell us about your campus network, past event work, or creative portfolio link..."
                className={inputClass}
              />
              {errors.whyAntidote && (
                <p className="mt-1.5 text-xs text-[#E63946]">{errors.whyAntidote}</p>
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
              <div className="p-4 border border-emerald-500/40 bg-emerald-950/30 flex items-start gap-3">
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
              <div className="p-4 border border-amber-500/40 bg-amber-950/20 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <p className="text-sm text-[#F5F2EC]">{status.message}</p>
              </div>
            )}

            {status.type === 'unconfigured' && (
              <div className="p-4 border border-[#E63946]/50 bg-[#151515] space-y-3">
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
              <div className="p-4 border border-[#E63946] bg-[#E63946]/10 text-sm text-[#F5F2EC]">
                {status.message}
              </div>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
