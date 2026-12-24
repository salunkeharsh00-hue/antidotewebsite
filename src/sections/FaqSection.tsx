import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqItems } from '../data/faq';
import { Reveal } from '../components/Reveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#151515] py-20 sm:py-28 border-b border-[#242424]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-4">
            <Reveal>
              <div className="inline-flex items-center gap-3 mb-3">
                <span className="w-6 h-[2px] bg-[#E63946]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                  09 / FAQ
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-tight text-[#F5F2EC] leading-[0.95]">
                FREQUENTLY ASKED QUESTIONS.
              </h2>
              <p className="text-sm sm:text-base text-[#858585] leading-relaxed">
                Everything brands, artists, campus leads, and attendees ask before collaborating
                with us.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8 border-t border-[#242424]">
            {faqItems.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-[#242424]">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className="font-mono text-xs text-[#E63946]">0{idx + 1}</span>
                      <span className="font-display text-xl sm:text-2xl uppercase tracking-wide text-[#F5F2EC] group-hover:text-[#E63946] transition-colors">
                        {item.question}
                      </span>
                    </div>
                    <span className="w-8 h-8 shrink-0 border border-[#242424] group-hover:border-[#E63946] flex items-center justify-center text-[#F5F2EC] transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#E63946]" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pl-8 sm:pl-11 pr-6 text-sm sm:text-base text-[#858585] leading-relaxed max-w-3xl">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
