import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface BrandStoryModalProps {
  open: boolean;
  onClose: () => void;
}

export function BrandStoryModal({ open, onClose }: BrandStoryModalProps) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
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
          className="fixed inset-0 z-[55] hidden lg:flex items-center justify-center overflow-hidden bg-[#080808]"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Antidote Entertainment brand story"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(230,57,70,0.18),transparent_32%),linear-gradient(135deg,#080808_0%,#151515_50%,#080808_100%)]" />
          <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(90deg,transparent_49.9%,#F5F2EC_50%,transparent_50.1%),linear-gradient(0deg,transparent_49.9%,#F5F2EC_50%,transparent_50.1%)] bg-[size:72px_72px]" />

          <motion.img
            initial={{ opacity: 0, scale: 1.12, rotate: -8 }}
            animate={{ opacity: 0.07, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            src={siteConfig.media.markWhiteSrc}
            alt=""
            aria-hidden="true"
            className="absolute w-[42vw] max-w-[620px] aspect-square object-contain -left-[8vw] -bottom-[12vw]"
          />

          <button
            type="button"
            onClick={onClose}
            className="absolute top-7 right-7 z-20 w-12 h-12 border border-[#F5F2EC]/25 bg-[#080808]/50 text-[#F5F2EC] hover:border-[#E63946] hover:text-[#E63946] transition-colors flex items-center justify-center cursor-pointer"
            aria-label="Close brand story"
          >
            <X className="w-5 h-5" />
          </button>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
            className="relative z-10 max-w-[1180px] px-10 text-center"
          >
            <img
              src={siteConfig.media.logoWhiteSrc}
              alt="Antidote Entertainment"
              className="mx-auto h-28 xl:h-32 w-auto object-contain mb-10"
            />

            <p className="font-mono text-xs uppercase tracking-[0.38em] text-[#E63946] mb-5">
              THIS IS ANTIDOTE
            </p>
            <h2 className="font-display text-5xl xl:text-7xl 2xl:text-8xl leading-[0.9] uppercase tracking-tight text-[#F5F2EC]">
              WE ARE THE CURE
              <span className="block text-[#E63946] mt-3">FOR YOUR PARTY ILLNESS.</span>
            </h2>
            <div className="mx-auto mt-8 w-20 h-[3px] bg-[#E63946]" />
          </motion.div>

          <p className="absolute bottom-7 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.32em] text-[#858585]">
            PUNE · MAHARASHTRA · INDIA
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
