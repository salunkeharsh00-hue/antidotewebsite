import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { hasMediaAsset } from '../utils/media';

const HERO_STAGE_IMAGE = '/media-assets/experiences/festivals.jpg';

export function HeroSection() {
  const [showTeaser, setShowTeaser] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 600], [0, 120]);
  const opacityFade = useTransform(scrollY, [0, 500], [1, 0.25]);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#080808] flex flex-col justify-end pb-14 sm:pb-20 pt-28">
      {/* Atmospheric Festival Stage Canvas */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: yParallax, opacity: opacityFade }}
        className="absolute inset-0 z-0"
      >
        <div className="w-full h-full relative bg-[#080808] overflow-hidden">
          {hasMediaAsset(HERO_STAGE_IMAGE) && (
            <img
              src={HERO_STAGE_IMAGE}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-45 scale-[1.03]"
            />
          )}

          {/* Subtle volumetric crimson & bone glow */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.55, 0.85, 0.55], scale: [1, 1.04, 1] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 65% 50% at 76% 24%, rgba(230, 57, 70, 0.32), transparent 62%), radial-gradient(ellipse 50% 45% at 16% 78%, rgba(245, 242, 236, 0.08), transparent 60%)',
            }}
          />

          {/* Refined diagonal spotlight sheen */}
          {!prefersReducedMotion && (
            <motion.div
              animate={{ x: ['-10%', '10%', '-10%'], rotate: [-12, -8, -12] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-1/3 left-1/4 w-[38vw] h-[160vh] bg-gradient-to-b from-[#E63946]/14 via-[#E63946]/4 to-transparent blur-3xl pointer-events-none"
            />
          )}
        </div>

        {/* Crisp editorial vignette protecting typography contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/68 to-[#080808]/58" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/88 via-[#080808]/40 to-transparent" />
        <div className="absolute inset-0 film-grain opacity-35 pointer-events-none" />
      </motion.div>

      {/* Main Foreground Content */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 sm:gap-8">
          {/* Eyebrow + Upcoming IP Teaser */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242424] pb-4"
          >
            <div className="inline-flex items-center gap-3">
              <span className="w-2 h-2 bg-[#E63946]" />
              <span className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#F5F2EC]/85">
                PUNE · LIVE EVENTS, FESTIVALS &amp; NIGHTLIFE
              </span>
            </div>

            {showTeaser && (
              <div className="inline-flex items-center gap-2.5 border border-[#242424] bg-[#111111]/90 backdrop-blur-sm px-3.5 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E63946]" aria-hidden="true" />
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F5F2EC]/90 hover:text-[#E63946] transition-colors"
                >
                  FEATURED IP · <span className="text-[#E63946]">ANTIPRISM</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowTeaser(false)}
                  aria-label="Dismiss featured IP badge"
                  className="text-[#858585] hover:text-[#F5F2EC] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold uppercase tracking-[-0.015em] text-[#F5F2EC] text-[clamp(2.6rem,6.1vw,5.8rem)] leading-[0.95] max-w-5xl"
          >
            WE DON&apos;T JUST HOST EVENTS.
            <br />
            <span className="text-[#F5F2EC]">WE CREATE </span>
            <span className="text-[#E63946]">CULTURE.</span>
          </motion.h1>

          {/* Supporting copy + CTAs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-2">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="lg:col-span-6 text-base sm:text-lg text-[#F5F2EC]/75 max-w-lg leading-relaxed font-normal"
            >
              A Pune-based event management and brand experience agency delivering music
              festivals, cultural productions, nightlife IPs, and corporate showcases.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="lg:col-span-6 flex flex-wrap lg:justify-end items-center gap-4"
            >
              <Link
                to="/experiences"
                className="inline-flex items-center gap-2.5 bg-[#E63946] hover:bg-[#c92a37] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 sm:px-7 py-4 transition-colors"
              >
                EXPLORE OUR EXPERIENCES
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center gap-2.5 border border-[#F5F2EC]/35 hover:border-[#E63946] bg-[#080808]/60 hover:bg-[#151515] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 sm:px-7 py-4 transition-colors cursor-pointer"
              >
                WORK WITH US
              </button>
            </motion.div>
          </div>

          {/* Bottom baseline */}
          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#242424]/80">
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#858585]">
              PUNE, MAHARASHTRA · LIVE ENTERTAINMENT &amp; BRAND EXPERIENCES
            </span>
            <a
              href="#explore"
              className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#858585] hover:text-[#F5F2EC] transition-colors"
            >
              EXPLORE
              <ArrowDown className="w-3.5 h-3.5 text-[#E63946]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
