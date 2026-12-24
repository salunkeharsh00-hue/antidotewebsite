import { useEffect, useState } from 'react';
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

  useEffect(() => {
    setMediaError(false);
  }, [item?.src]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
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
                    Original Media Not Uploaded Yet
                  </p>
                  <p className="text-sm text-[#858585]">
                    Place your genuine {item.type === 'video' ? 'video reel' : 'event photograph'} at{' '}
                    <code className="text-[#F5F2EC] bg-[#151515] px-1.5 py-0.5 border border-[#242424]">
                      {item.hint || item.src}
                    </code>{' '}
                    to display it here.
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
