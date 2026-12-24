import { siteConfig } from '../data/siteConfig';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Reveal } from '../components/Reveal';

export function StatsSection() {
  return (
    <section className="bg-[#151515] border-y border-[#242424]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#242424]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946] mb-2">
              02 / TRACK RECORD
            </p>
            <h2 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#F5F2EC]">
              PROVEN SCALE ON GROUND.
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#858585] max-w-sm">
            Figures reflect individual flagship event milestones, not unique combined attendees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#242424] border-b border-[#242424]">
          {siteConfig.stats.map((stat, idx) => (
            <Reveal
              key={stat.id}
              delay={idx * 0.06}
              className="py-8 sm:py-10 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-4"
            >
              <div className="font-display text-5xl sm:text-6xl font-bold uppercase tracking-tight text-[#F5F2EC]">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  displayText={stat.displayText}
                />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold uppercase tracking-wide text-[#F5F2EC]">
                  {stat.label}
                </p>
                <p className="font-mono text-xs text-[#858585]">{stat.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
