import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { experienceCategories } from '../data/experiences';
import { Reveal } from '../components/Reveal';

export function ExperiencesSection() {
  return (
    <section className="bg-[#080808] py-20 sm:py-28 border-b border-[#242424]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[2px] bg-[#E63946]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                  03 / FEATURED EXPERIENCES
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#F5F2EC] leading-[0.95]">
                EXPERIENCES WE PRODUCE.
              </h2>
            </div>

            <Link
              to="/experiences"
              className="inline-flex items-center gap-2 border border-[#242424] hover:border-[#E63946] bg-[#151515] px-5 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2EC] transition-colors self-start"
            >
              ALL SERVICES <ArrowUpRight className="w-4 h-4 text-[#E63946]" />
            </Link>
          </div>
        </Reveal>

        {/* Clean Editorial Bento Grid (no media frames) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {experienceCategories.map((cat, idx) => (
            <Reveal
              key={cat.id}
              delay={Math.min(idx * 0.04, 0.24)}
              className={`${cat.gridSpan} group relative`}
            >
              <Link
                to={`/experiences#${cat.slug}`}
                className="flex flex-col justify-between gap-10 w-full h-full min-h-[210px] sm:min-h-[230px] p-6 sm:p-7 bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#E63946] bg-[#080808] px-2.5 py-1 border border-[#242424]">
                    {cat.number}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#858585] group-hover:text-[#E63946] transition-colors">
                    EXPLORE <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#F5F2EC] group-hover:text-[#E63946] transition-colors leading-tight">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#858585] leading-relaxed max-w-md">
                    {cat.shortDesc}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
