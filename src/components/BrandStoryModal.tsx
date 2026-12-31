import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface BrandStoryModalProps {
  open: boolean;
  onClose: () => void;
}

export function BrandStoryModal({ open, onClose }: BrandStoryModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previousFocusRef.current?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[55] flex items-center justify-center overflow-hidden bg-[#080808]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Antidote Entertainment brand story"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(230,57,70,0.18),transparent_32%),linear-gradient(135deg,#080808_0%,#151515_50%,#080808_100%)]" />
          <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(90deg,transparent_49.9%,#F5F2EC_50%,transparent_50.1%),linear-gradient(0deg,transparent_49.9%,#F5F2EC_50%,transparent_50.1%)] bg-[size:48px_48px] sm:bg-[size:72px_72px]" />

          <motion.img
            initial={{ opacity: 0, scale: 1.12, rotate: -8 }}
            animate={{ opacity: 0.07, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            src={siteConfig.media.markWhiteSrc}
            alt=""
            aria-hidden="true"
            className="absolute w-[72vw] sm:w-[42vw] max-w-[620px] aspect-square object-contain -left-[24vw] sm:-left-[8vw] -bottom-[16vw] sm:-bottom-[12vw]"
          />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 sm:top-7 sm:right-7 z-20 w-11 h-11 sm:w-12 sm:h-12 border border-[#F5F2EC]/25 bg-[#080808]/50 text-[#F5F2EC] hover:border-[#E63946] hover:text-[#E63946] transition-colors flex items-center justify-center cursor-pointer"
            aria-label="Close brand story"
          >
            <X className="w-5 h-5" />
          </button>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
            className="relative z-10 w-full max-w-[1180px] px-5 sm:px-8 lg:px-10 text-center"
          >
            <img
              src={siteConfig.media.logoWhiteSrc}
              alt="Antidote Entertainment"
              className="mx-auto h-24 sm:h-28 xl:h-32 w-auto object-contain mb-7 sm:mb-10"
            />

            <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] sm:tracking-[0.38em] text-[#E63946] mb-4 sm:mb-5">
              THIS IS ANTIDOTE
            </p>
            <h2 className="font-display text-4xl sm:text-5xl xl:text-7xl 2xl:text-8xl leading-[0.92] uppercase tracking-tight text-[#F5F2EC]">
              WE ARE THE CURE
              <span className="block text-[#E63946] mt-3">FOR YOUR PARTY ILLNESS.</span>
            </h2>
            <div className="mx-auto mt-8 w-20 h-[3px] bg-[#E63946]" />
          </motion.div>

          <p className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 w-full text-center font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.24em] sm:tracking-[0.32em] text-[#858585]">
            PUNE · MAHARASHTRA · INDIA
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
