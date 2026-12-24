import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { experienceCategories } from '../data/experiences';

export function ExperiencesPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [location.hash]);

  const jumpToService = (slug: string) => {
    document.getElementById(slug)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <SeoHead
        title="Experiences &amp; Services — ANTIDOTE ENTERTAINMENT | Pune"
        description="Explore Antidote Entertainment services in Pune: concerts, music festivals, Holi &amp; Garba events, college fests, rooftop sundowners, nightlife, corporate events, and brand activations."
      />

      <PageHeader
        eyebrow="EXPERIENCES & SERVICES"
        headline="FULL-SPECTRUM LIVE PRODUCTION."
        description="From 6,000+ attendee open-air festivals to bespoke corporate evenings and brand pop-ups—every experience is crafted from concept to final encore."
      />

      {/* Quick-jump Service Index */}
      <div className="bg-[#151515] border-b border-[#242424] sticky top-18 sm:top-20 z-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-3.5 overflow-x-auto">
          <div className="flex items-center gap-2.5 w-max">
            {experienceCategories.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => jumpToService(service.slug)}
                className="font-mono text-[11px] uppercase tracking-[0.14em] px-3.5 py-2 bg-[#080808] border border-[#242424] hover:border-[#E63946] text-[#F5F2EC]/85 hover:text-[#E63946] transition-colors whitespace-nowrap cursor-pointer"
              >
                {service.number}. {service.title}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-[#080808] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-16 sm:space-y-24">
          {experienceCategories.map((service, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.slug}
                className="scroll-mt-36 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-16 sm:pb-24 border-b border-[#242424] last:border-b-0 last:pb-0"
              >
                <Reveal className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                  <MediaFrame
                    src={service.image}
                    alt={service.title}
                    label={service.title}
                    hint={service.placeholderHint}
                    variant={service.variant}
                    aspectClass="aspect-[16/10]"
                  />
                </Reveal>

                <Reveal
                  delay={0.08}
                  className={`lg:col-span-6 space-y-6 ${reverse ? 'lg:order-1' : ''}`}
                >
                  <div className="space-y-3">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                      SERVICE {service.number}
                    </span>
                    <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#F5F2EC]">
                      {service.title}
                    </h2>
                    <p className="text-base text-[#858585] leading-relaxed">{service.fullDesc}</p>
                  </div>

                  <div className="bg-[#151515] border border-[#242424] p-6 space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5F2EC]">
                      WHAT WE OFFER
                    </p>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-[#858585]">
                          <Check className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={`/?interest=${encodeURIComponent(service.inquiryInterest)}#contact`}
                    className="inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#c92a37] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-colors"
                  >
                    ENQUIRE ABOUT THIS SERVICE <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
