import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem('antidote_preloader_seen');
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion) {
      window.sessionStorage.setItem('antidote_preloader_seen', '1');
      setVisible(false);
      return;
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current = Math.min(current + Math.floor(Math.random() * 18) + 12, 100);
      setProgress(current);
      if (current >= 100) {
        window.clearInterval(interval);
        window.setTimeout(() => {
          window.sessionStorage.setItem('antidote_preloader_seen', '1');
          setVisible(false);
        }, 220);
      }
    }, 65);

    return () => window.clearInterval(interval);
  }, [visible, prefersReducedMotion]);

  const dismiss = () => {
    window.sessionStorage.setItem('antidote_preloader_seen', '1');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[60] bg-[#080808] flex flex-col justify-between p-6 sm:p-10 border-b border-[#242424]"
          aria-label="Loading Antidote Entertainment"
        >
          <div className="flex items-center justify-between">
            <img
              src={siteConfig.media.logoWhiteSrc}
              alt="Antidote Entertainment"
              className="h-14 sm:h-16 w-auto object-contain"
            />
            <button
              type="button"
              onClick={dismiss}
              className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#858585] hover:text-[#F5F2EC] transition-colors cursor-pointer"
            >
              SKIP
            </button>
          </div>

          <div className="space-y-4">
            <p className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight text-[#F5F2EC] leading-[0.95]">
              WE CREATE <span className="text-[#E63946]">CULTURE.</span>
            </p>
            <div className="w-full h-[2px] bg-[#242424] overflow-hidden">
              <div
                className="h-full bg-[#E63946] transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#858585]">
              EXPERIENCE CURATION &amp; PRODUCTION
            </span>
            <span className="font-display text-4xl sm:text-5xl font-bold tabular-nums text-[#F5F2EC]">
              {String(progress).padStart(3, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
