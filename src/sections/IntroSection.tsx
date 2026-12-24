import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { MediaFrame } from '../components/MediaFrame';
import { siteConfig } from '../data/siteConfig';

const MARQUEE_ITEMS = [
  'MUSIC FESTIVALS',
  'RANGREZIA HOLI',
  'GARBA JALSA',
  'CAMPUS NIGHTS',
  'SUNDOWNERS',
  'BRAND ACTIVATIONS',
  'ANTIPRISM SOON',
  'PUNE CULTURE',
];

export function IntroSection() {
  return (
    <section id="brand-intro" className="bg-[#080808] border-t border-[#242424]">
      {/* Architectural Marquee Strip */}
      <div className="border-b border-[#242424] bg-[#151515] py-3.5 overflow-hidden select-none">
        <div className="animate-marquee items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-10 shrink-0">
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#F5F2EC]/80">
                {item}
              </span>
              <span className="w-1.5 h-1.5 bg-[#E63946]" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      {/* Split-screen editorial intro */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Sticky Typography */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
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

            <Reveal delay={0.1}>
              <p className="text-base sm:text-lg text-[#F5F2EC]/80 leading-relaxed max-w-xl">
                Antidote Entertainment is a creative event and experience management company driven
                by ideas, energy, and execution. We transform concepts into unforgettable
                experiences through entertainment, culture, music, and meaningful brand
                connections.
              </p>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="pt-2 flex flex-wrap items-center gap-6">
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

          {/* Right Media Collage */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 sm:gap-5">
            <Reveal className="col-span-12" delay={0.05}>
              <MediaFrame
                src={siteConfig.media.introCollage[0].src}
                alt={siteConfig.media.introCollage[0].label}
                label={siteConfig.media.introCollage[0].label}
                hint={siteConfig.media.introCollage[0].hint}
                aspectClass="aspect-[16/10]"
              />
            </Reveal>
            <Reveal className="col-span-7" delay={0.12}>
              <MediaFrame
                src={siteConfig.media.introCollage[1].src}
                alt={siteConfig.media.introCollage[1].label}
                label={siteConfig.media.introCollage[1].label}
                hint={siteConfig.media.introCollage[1].hint}
                aspectClass="aspect-[4/5]"
              />
            </Reveal>
            <Reveal className="col-span-5 pt-6 sm:pt-10" delay={0.18}>
              <MediaFrame
                src={siteConfig.media.introCollage[2].src}
                alt={siteConfig.media.introCollage[2].label}
                label={siteConfig.media.introCollage[2].label}
                hint={siteConfig.media.introCollage[2].hint}
                aspectClass="aspect-[3/4]"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
