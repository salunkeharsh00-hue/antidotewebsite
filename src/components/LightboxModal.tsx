import { useEffect, useRef, useState } from 'react';
import { X, Film, Image as ImageIcon, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export interface LightboxPayload {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  title: string;
  tag?: string;
  caption?: string;
  hint?: string;
  externalUrl?: string;
}

interface LightboxModalProps {
  item: LightboxPayload | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  const [mediaError, setMediaError] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMediaError(false);
  }, [item?.src]);

  useEffect(() => {
    if (!item) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], video[controls], [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      previousFocusRef.current?.focus();
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#151515] border border-[#242424] overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#242424]">
              <div className="min-w-0">
                {item.tag && (
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E63946]">
                    {item.tag}
                  </p>
                )}
                <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide text-[#F5F2EC] truncate">
                  {item.title}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                className="p-2 border border-[#242424] text-[#F5F2EC] hover:border-[#E63946] hover:text-[#E63946] transition-colors cursor-pointer"
                aria-label="Close media viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#080808] flex items-center justify-center max-h-[65vh] min-h-[300px]">
              {!mediaError ? (
                item.type === 'video' ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    controls
                    autoPlay
                    playsInline
                    onError={() => setMediaError(true)}
                    className="w-full max-h-[65vh] object-contain"
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    onError={() => setMediaError(true)}
                    className="w-full max-h-[65vh] object-contain"
                  />
                )
              ) : (
                <div className="p-10 text-center space-y-3 max-w-lg">
                  <div className="mx-auto w-12 h-12 border border-[#242424] bg-[#151515] flex items-center justify-center">
                    {item.type === 'video' ? (
                      <Film className="w-5 h-5 text-[#E63946]" />
                    ) : (
                      <ImageIcon className="w-5 h-5 text-[#E63946]" />
                    )}
                  </div>
                  <p className="font-display text-xl uppercase text-[#F5F2EC]">
                    Preview Coming Soon
                  </p>
                  <p className="text-sm text-[#858585]">
                    This {item.type === 'video' ? 'highlight reel' : 'event photograph'} isn&apos;t
                    available in the gallery yet. Follow{' '}
                    <span className="text-[#F5F2EC]">@antidotentertainment</span> on Instagram for
                    the latest drops and recaps.
                  </p>
                </div>
              )}
            </div>

            {(item.caption || item.externalUrl) && (
              <div className="px-5 py-4 border-t border-[#242424] flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#858585]">{item.caption}</p>
                {item.externalUrl && (
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F5F2EC] hover:text-[#E63946] transition-colors"
                  >
                    Open on Instagram <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
