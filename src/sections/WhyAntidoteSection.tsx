import { useState } from 'react';
import { whyAntidoteItems } from '../data/team';
import { Reveal } from '../components/Reveal';
import { hasMediaAsset } from '../utils/media';

const PILLAR_IMAGES = [
  '/media-assets/experiences/festivals.jpg',
  '/media-assets/experiences/corporate.jpg',
  '/media-assets/experiences/campus-stage.jpg',
  '/media-assets/experiences/activations.jpg',
  '/media-assets/experiences/sundowner.jpg',
  '/media-assets/experiences/nightlife.jpg',
];

export function WhyAntidoteSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = whyAntidoteItems[activeIdx];

  return (
    <section className="bg-[#151515] py-20 sm:py-28 border-b border-[#242424]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-6">
            <Reveal>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-6 h-[2px] bg-[#E63946]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                  05 / WHY ANTIDOTE
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.94] text-[#F5F2EC]">
                IDEAS ARE EASY.
                <br />
                <span className="text-[#E63946]">EXECUTION</span> IS EVERYTHING.
              </h2>
              <p className="text-base text-[#858585] max-w-md pt-3 leading-relaxed">
                Great event production happens when creative direction, campus culture, and
                military-grade on-ground logistics operate as one unit.
              </p>
            </Reveal>

            {/* Live active strength spotlight */}
            <div className="hidden lg:block relative overflow-hidden bg-[#080808] border border-[#242424] min-h-[210px] p-6 space-y-3">
              {hasMediaAsset(PILLAR_IMAGES[activeIdx]) && (
                <img
                  key={PILLAR_IMAGES[activeIdx]}
                  src={PILLAR_IMAGES[activeIdx]}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-[#080808]/55" />
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E63946] bg-[#080808]/80 px-2.5 py-1 border border-[#242424]">
                    ACTIVE PILLAR · {current.number}/06
                  </span>
                  <span className="w-2 h-2 bg-[#E63946]" />
                </div>
                <p className="font-display text-2xl uppercase text-[#F5F2EC]">{current.title}</p>
                <p className="text-sm text-[#F5F2EC]/80 leading-relaxed">{current.description}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#242424] border-y border-[#242424]">
            {whyAntidoteItems.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <Reveal key={item.number} delay={idx * 0.04}>
                  <div
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`group py-7 sm:py-8 px-3 sm:px-5 transition-colors flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8 cursor-default ${
                      isActive ? 'bg-[#080808]/90' : 'hover:bg-[#080808]/50'
                    }`}
                  >
                    <span
                      className={`font-mono text-2xl sm:text-3xl font-bold transition-colors shrink-0 ${
                        isActive ? 'text-[#E63946]' : 'text-[#858585]/60 group-hover:text-[#E63946]'
                      }`}
                    >
                      {item.number}.
                    </span>
                    <div className="space-y-1.5">
                      <h3
                        className={`font-display text-2xl sm:text-3xl uppercase tracking-tight transition-all ${
                          isActive
                            ? 'text-[#F5F2EC] translate-x-1'
                            : 'text-[#F5F2EC]/70 group-hover:text-[#F5F2EC] group-hover:translate-x-1'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#858585] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
