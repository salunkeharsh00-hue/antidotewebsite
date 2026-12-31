import { siteConfig } from '../data/siteConfig';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Reveal } from '../components/Reveal';

const FEATURED_VENUES_AND_PARTNERS = [
  'antiSOCIAL Pune',
  'AU Small Finance Bank',
  'Rupee Capitals',
  'Berlin Motors',
  'Rajyog Lawns',
  'TIPSY Kothrud',
  'Kona Community Bar',
  'The Green Hill Resort',
  'It’s Street Coffee',
  'Mr Candles',
  'Evara',
  'Mr Kicks',
  'Pixie Photobooth',
  'Verzii',
  'Kaushal Jewellery',
  'KRA Jewellers',
  'OG Shots',
];

export function StatsSection() {
  return (
    <section className="bg-[#141414] border-b border-[#262626]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[2px] bg-[#E63946]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E63946]">
                01 / TRACK RECORD
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F5F2EC] leading-none">
              PROVEN SCALE ON GROUND.
            </h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#858585] max-w-sm">
            Individual flagship event milestones, not unique combined attendees.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {siteConfig.stats.map((stat, idx) => (
            <Reveal
              key={stat.id}
              delay={idx * 0.05}
              className="group relative overflow-hidden p-6 sm:p-8 bg-[#0C0C0C] border border-[#262626] hover:border-[#E63946]/60 transition-colors flex flex-col justify-between gap-4"
            >
              <span
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63946] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                aria-hidden="true"
              />
              <div className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#F5F2EC]">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  displayText={stat.displayText}
                />
              </div>
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#F5F2EC]">
                  {stat.label}
                </p>
                <p className="font-mono text-[11px] text-[#858585]">{stat.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Selected Venues & Partners Strip */}
        <div className="bg-[#0C0C0C] border border-[#262626] px-6 py-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#E63946] shrink-0 lg:pr-6 lg:border-r lg:border-[#262626]">
            VENUES &amp; PARTNERS
          </span>
          <div className="flex flex-wrap items-center gap-y-2">
            {FEATURED_VENUES_AND_PARTNERS.map((name, idx) => (
              <span key={name} className="inline-flex items-center">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F5F2EC]/75">
                  {name}
                </span>
                {idx < FEATURED_VENUES_AND_PARTNERS.length - 1 && (
                  <span
                    className="mx-3 sm:mx-4 text-[#E63946]/60 font-mono text-[11px]"
                    aria-hidden="true"
                  >
                    |
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
