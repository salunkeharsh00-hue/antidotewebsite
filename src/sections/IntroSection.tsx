import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { EventMarquee } from '../components/EventMarquee';

export function IntroSection() {
  return (
    <section id="brand-intro" className="bg-[#080808]">
      {/* Interactive Revolving Event Strip — click any event name for photos & reels */}
      <EventMarquee />

      {/* Editorial Intro */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-7 space-y-4">
            <Reveal>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-6 h-[2px] bg-[#E63946]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                  01 / WHO WE ARE
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.94] text-[#F5F2EC]">
                MORE THAN AN EVENT COMPANY.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={0.08}>
              <p className="text-base sm:text-lg text-[#F5F2EC]/80 leading-relaxed">
                Antidote Entertainment is a creative event and experience management company driven
                by ideas, energy, and execution. We transform concepts into unforgettable
                experiences through entertainment, culture, music, and meaningful brand
                connections.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#858585]">
                Tap any event in the revolving bar above to open its real Instagram photos &amp;
                reels.
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="pt-1 flex flex-wrap items-center gap-6">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2EC] border-b border-[#E63946] pb-1.5 hover:text-[#E63946] transition-colors"
                >
                  READ OUR STORY <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#858585] hover:text-[#F5F2EC] transition-colors"
                >
                  VIEW EVENT ARCHIVE <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
