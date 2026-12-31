import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { partnershipServices } from '../data/team';
import { Reveal } from '../components/Reveal';
import { hasMediaAsset } from '../utils/media';

const PARTNER_TILE_IMAGES = [
  '/media-assets/experiences/festivals.jpg',
  '/media-assets/experiences/garba.jpg',
  '/media-assets/experiences/activations.jpg',
  '/media-assets/experiences/corporate.jpg',
  '/media-assets/experiences/campus-stage.jpg',
  '/media-assets/experiences/sundowner.jpg',
  '/media-assets/experiences/nightlife.jpg',
  '/media-assets/experiences/holi.jpg',
];

export function PartnershipsSection() {
  return (
    <section className="bg-[#080808] py-20 sm:py-28 border-b border-[#242424] relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-[#E63946]/10 blur-[140px]" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-6 h-[2px] bg-[#E63946]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                  06 / BRAND PARTNERSHIPS
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.94] text-[#F5F2EC]">
                YOUR BRAND. OUR AUDIENCE.{' '}
                <span className="text-[#E63946]">ONE BIG EXPERIENCE.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-base sm:text-lg text-[#858585] max-w-xl leading-relaxed">
                We help brands connect with young audiences through immersive event integrations,
                strategic collaborations, and on-ground experiences.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="pt-2">
                <Link
                  to="/partnerships"
                  className="inline-flex items-center gap-2.5 bg-[#E63946] hover:bg-[#c92a37] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-7 py-4 transition-colors"
                >
                  BECOME A PARTNER <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#242424]">
              {partnershipServices.map((service, idx) => {
                const img = PARTNER_TILE_IMAGES[idx % PARTNER_TILE_IMAGES.length];
                return (
                  <Reveal
                    key={service}
                    delay={idx * 0.04}
                    className="relative overflow-hidden min-h-[112px] p-6 bg-[#151515] border-r border-b border-[#242424] flex items-center justify-between gap-4 group transition-colors"
                  >
                    {hasMediaAsset(img) && (
                      <img
                        src={img}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-55 transition-all duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/75 to-[#080808]/60" />
                    <div className="relative z-10 space-y-1">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-[#E63946]">
                        0{idx + 1}
                      </span>
                      <p className="font-display text-xl uppercase tracking-wide text-[#F5F2EC] group-hover:text-[#E63946] transition-colors">
                        {service}
                      </p>
                    </div>
                    <Check className="relative z-10 w-4 h-4 text-[#E63946] shrink-0" />
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
