import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Film, Images, Instagram, X } from 'lucide-react';
import { marqueeEvents, type MarqueeEvent } from '../data/instagram';
import { siteConfig } from '../data/siteConfig';

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process?: () => void;
      };
    };
  }
}

const INSTAGRAM_EMBED_SCRIPT_ID = 'instagram-embed-script';

interface EventGalleryModalProps {
  event: MarqueeEvent | null;
  onSelectEvent: (event: MarqueeEvent) => void;
  onClose: () => void;
}

export function EventGalleryModal({
  event,
  onSelectEvent,
  onClose,
}: EventGalleryModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!event) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], iframe, [tabindex]:not([tabindex="-1"])'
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
  }, [event, onClose]);

  useEffect(() => {
    if (!event) return;

    const processEmbeds = () => {
      window.instgrm?.Embeds?.process?.();
    };

    const existingScript = document.getElementById(INSTAGRAM_EMBED_SCRIPT_ID);
    if (existingScript) {
      const timer = window.setTimeout(processEmbeds, 50);
      return () => window.clearTimeout(timer);
    }

    const script = document.createElement('script');
    script.id = INSTAGRAM_EMBED_SCRIPT_ID;
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.onload = processEmbeds;
    document.body.appendChild(script);
  }, [event?.id]);

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[58] bg-[#080808]/95 backdrop-blur-md flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${event.title} photos and videos`}
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1280px] max-h-[92svh] flex flex-col bg-[#151515] border border-[#242424] overflow-hidden my-auto"
          >
            {/* Header */}
            <div className="px-5 sm:px-7 py-5 border-b border-[#242424] flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1.5 min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E63946]">
                  {event.eyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight text-[#F5F2EC] leading-none">
                  {event.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#858585] max-w-2xl leading-relaxed">
                  {event.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 border border-[#242424] hover:border-[#E63946] bg-[#080808] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#E63946]" />
                  {siteConfig.instagramHandle}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close event gallery"
                  className="w-10 h-10 border border-[#242424] bg-[#080808] text-[#F5F2EC] hover:border-[#E63946] hover:text-[#E63946] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Event Switcher Bar */}
            <div className="px-5 sm:px-7 py-3 bg-[#080808] border-b border-[#242424] overflow-x-auto shrink-0">
              <div className="flex items-center gap-2 w-max">
                {marqueeEvents.map((ev) => {
                  const active = ev.id === event.id;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => onSelectEvent(ev)}
                      className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] px-3 py-1.5 border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#E63946] border-[#E63946] text-[#F5F2EC]'
                          : 'bg-[#151515] border-[#242424] text-[#858585] hover:border-[#E63946] hover:text-[#F5F2EC]'
                      }`}
                    >
                      {ev.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Embed Grid */}
            <div className="p-5 sm:p-7 overflow-y-auto flex-1 bg-[#0D0D0D]">
              <div
                className={`grid grid-cols-1 gap-6 items-start ${
                  event.items.length === 1
                    ? 'max-w-[560px] mx-auto'
                    : event.items.length === 2
                    ? 'md:grid-cols-2 max-w-[1040px] mx-auto'
                    : 'md:grid-cols-2 xl:grid-cols-3'
                }`}
              >
                {event.items.map((item) => (
                  <article
                    key={item.id}
                    className="bg-[#080808] border border-[#242424] hover:border-[#E63946] transition-colors flex flex-col overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-[#242424] flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[#E63946]">
                          {item.type === 'video' ? (
                            <Film className="w-3 h-3 shrink-0" />
                          ) : item.type === 'carousel' ? (
                            <Images className="w-3 h-3 shrink-0" />
                          ) : (
                            <Instagram className="w-3 h-3 shrink-0" />
                          )}
                          {item.tag}
                        </span>
                        <h3 className="font-display text-base sm:text-lg uppercase tracking-wide text-[#F5F2EC] truncate mt-0.5">
                          {item.title}
                        </h3>
                      </div>

                      <a
                        href={item.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.title} on Instagram`}
                        className="w-8 h-8 shrink-0 bg-[#151515] border border-[#242424] hover:border-[#E63946] hover:bg-[#E63946] text-[#F5F2EC] flex items-center justify-center transition-colors"
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <div className="p-3 flex justify-center bg-[#0D0D0D] overflow-hidden min-w-0 max-w-full [&>iframe]:!max-w-full [&>iframe]:!min-w-0">
                      <blockquote
                        key={item.permalink}
                        className="instagram-media"
                        data-instgrm-permalink={`${item.permalink}?utm_source=ig_embed&utm_campaign=loading`}
                        data-instgrm-version="14"
                        style={{
                          background: '#151515',
                          border: '0',
                          borderRadius: '0',
                          boxShadow: 'none',
                          margin: '0 auto',
                          maxWidth: '540px',
                          minWidth: '260px',
                          padding: '0',
                          width: '100%',
                        }}
                      >
                        <div className="p-6 text-center space-y-3">
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                            {item.date} · {siteConfig.instagramHandle}
                          </p>
                          <p className="text-sm text-[#F5F2EC]/85 leading-relaxed">
                            {item.caption}
                          </p>
                          <a
                            href={item.permalink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#E63946] hover:text-[#F5F2EC] transition-colors"
                          >
                            View on Instagram
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </blockquote>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
