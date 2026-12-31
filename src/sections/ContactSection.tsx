import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ContactForm, type InquiryType } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';

const VALID_INTERESTS: InquiryType[] = [
  'Event Management',
  'Sponsorship',
  'Brand Collaboration',
  'Artist Collaboration',
  'College Events',
  'Campus Ambassador',
  'Other',
];

export function ContactSection() {
  const [searchParams] = useSearchParams();
  const paramInterest = searchParams.get('interest') as InquiryType | null;
  const defaultInterest =
    paramInterest && VALID_INTERESTS.includes(paramInterest)
      ? paramInterest
      : 'Event Management';

  return (
    <section id="contact" className="relative overflow-hidden bg-[#141414] py-16 sm:py-24">
      <div
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-[#E63946]/10 blur-[150px]"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left info */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-6 h-[2px] bg-[#E63946]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                  03 / CONTACT US
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.94] text-[#F5F2EC]">
                LET&apos;S CREATE SOMETHING{' '}
                <span className="text-[#E63946]">UNFORGETTABLE.</span>
              </h2>
              <p className="text-base text-[#858585] pt-4 leading-relaxed max-w-md">
                Planning a festival, campus event, brand activation, or artist collaboration in
                Pune? Share your brief and let’s build it together.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="border-t border-[#242424] pt-6 space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#858585]">
                      LOCATION
                    </p>
                    <p className="text-sm sm:text-base text-[#F5F2EC] mt-0.5">
                      {siteConfig.city}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#858585]">
                      BUSINESS EMAIL
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-sm sm:text-base text-[#F5F2EC] hover:text-[#E63946] transition-colors break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#858585]">
                      BUSINESS PHONE
                    </p>
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
                      className="text-sm sm:text-base text-[#F5F2EC] mt-0.5 hover:text-[#E63946] transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MessageCircle className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#858585]">
                      WHATSAPP
                    </p>
                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base text-[#F5F2EC] hover:text-[#E63946] transition-colors mt-0.5"
                    >
                      Chat on WhatsApp <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#858585]">
                      BUSINESS HOURS
                    </p>
                    <p className="text-sm sm:text-base text-[#F5F2EC] mt-0.5">
                      {siteConfig.contact.officeHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Instagram className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#858585]">
                      OFFICIAL INSTAGRAM
                    </p>
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm sm:text-base text-[#F5F2EC] hover:text-[#E63946] transition-colors mt-0.5"
                    >
                      {siteConfig.instagramHandle} <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="bg-[#0B0B0B] border border-[#262626] border-t-2 border-t-[#E63946] p-6 sm:p-10 shadow-2xl shadow-black/40">
                <ContactForm defaultInterest={defaultInterest} formContext="Homepage Contact" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
