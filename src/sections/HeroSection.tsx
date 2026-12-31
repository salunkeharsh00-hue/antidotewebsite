import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Radio, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { hasMediaAsset } from '../utils/media';

export function HeroSection() {
  const [videoFailed, setVideoFailed] = useState(
    () => !hasMediaAsset(siteConfig.media.heroVideoSrc)
  );
  const heroPoster = hasMediaAsset(siteConfig.media.heroPosterSrc)
    ? siteConfig.media.heroPosterSrc
    : undefined;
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
      {/* Background Video Layer + Kinetic Stage-Light Canvas */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: yParallax, opacity: opacityFade }}
        className="absolute inset-0 z-0"
      >
        {!videoFailed ? (
          <video
            src={siteConfig.media.heroVideoSrc}
            poster={heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full relative bg-[#080808] overflow-hidden">
            {/* Animated volumetric festival beams */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0.55, 0.9, 0.55], scale: [1, 1.06, 1] }
              }
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 68% 52% at 74% 24%, rgba(230, 57, 70, 0.30), transparent 62%), radial-gradient(ellipse 55% 48% at 18% 78%, rgba(245, 242, 236, 0.09), transparent 60%)',
              }}
            />

            {/* Diagonal stage spotlight sweep */}
            {!prefersReducedMotion && (
              <motion.div
                animate={{ x: ['-12%', '12%', '-12%'], rotate: [-14, -8, -14] }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-1/3 left-1/4 w-[42vw] h-[160vh] bg-gradient-to-b from-[#E63946]/14 via-[#E63946]/4 to-transparent blur-3xl pointer-events-none"
              />
            )}

            {/* Architectural grid lines */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, #242424 1px, transparent 1px), linear-gradient(to bottom, #242424 1px, transparent 1px)',
                backgroundSize: '72px 72px',
              }}
            />
          </div>
        )}

        {/* Dark vignette + grain overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-[#080808]/55" />
        <div className="absolute inset-0 film-grain opacity-45 pointer-events-none" />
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
              <div className="inline-flex items-center gap-3 border border-[#242424] bg-[#151515]/90 backdrop-blur-sm px-3.5 py-1.5">
                <Radio className="w-3.5 h-3.5 text-[#E63946] animate-pulse" />
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F5F2EC] hover:text-[#E63946] transition-colors"
                >
                  UPCOMING DROP: <span className="text-[#E63946]">ANTIPRISM</span> SOON
                </a>
                <button
                  type="button"
                  onClick={() => setShowTeaser(false)}
                  aria-label="Dismiss drop teaser"
                  className="text-[#858585] hover:text-[#F5F2EC] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold uppercase tracking-tight text-[#F5F2EC] text-[clamp(2.85rem,7.8vw,7.4rem)] leading-[0.92] max-w-6xl"
          >
            WE DON&apos;T JUST HOST EVENTS.
            <br />
            <span className="text-[#F5F2EC]">WE CREATE </span>
            <span className="text-[#E63946]">CULTURE.</span>
          </motion.h1>

          {/* Supporting copy + CTAs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-2">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="lg:col-span-6 text-base sm:text-lg lg:text-xl text-[#F5F2EC]/80 max-w-xl leading-relaxed"
            >
              From electrifying festivals to unforgettable nightlife experiences, we bring people,
              brands, music, and moments together.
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

          {/* Scroll indicator */}
          <div className="pt-4 flex items-center justify-between border-t border-[#242424]/80">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#858585]">
              ANTIDOTE ENTERTAINMENT · EST. PUNE
            </span>
            <a
              href="#brand-intro"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#858585] hover:text-[#F5F2EC] transition-colors"
            >
              SCROLL TO EXPLORE
              <ArrowDown className="w-3.5 h-3.5 text-[#E63946] animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
