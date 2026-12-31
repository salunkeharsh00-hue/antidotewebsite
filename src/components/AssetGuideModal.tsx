import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FolderOpen, Mail, Settings, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface AssetGuideModalProps {
  open: boolean;
  onClose: () => void;
}

const ASSET_GROUPS = [
  {
    folder: 'public/media-assets/logos/',
    files: ['antidote-logo.svg (or .png)', 'antidote-mark.svg (favicon & navbar emblem)'],
  },
  {
    folder: 'public/media-assets/hero/',
    files: [
      'hero-reel.mp4 (looping hero background video)',
      'hero-poster.webp (video poster fallback)',
      'intro-1.webp, intro-2.webp, intro-3.webp (brand intro collage)',
    ],
  },
  {
    folder: 'public/media-assets/experiences/',
    files: [
      'festivals.webp, holi.webp, garba.webp, college.webp',
      'sundowner.webp, nightlife.webp, corporate.webp, activations.webp',
    ],
  },
  {
    folder: 'public/media-assets/events/',
    files: [
      'rangrezia/cover.webp, gallery-1.webp, gallery-2.webp, highlight.mp4',
      'garba-jalsa/cover.webp, gallery-1.webp, gallery-2.webp, highlight.mp4',
      'freshers/, nightlife/, campus/, aftersun/ (cover.webp + gallery images)',
    ],
  },
  {
    folder: 'public/media-assets/instagram/',
    files: ['ig-01.mp4 / .webp through ig-06.mp4 / .webp'],
  },
  {
    folder: 'public/media-assets/about/',
    files: ['about-hero.webp, about-story.webp'],
  },
];

export function AssetGuideModal({ open, onClose }: AssetGuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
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
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Owner Asset & Setup Checklist"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-[#151515] border border-[#242424]"
          >
            <div className="sticky top-0 bg-[#151515] px-6 py-5 border-b border-[#242424] flex items-center justify-between gap-4 z-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E63946]">
                  OWNER SETUP CHECKLIST
                </p>
                <h3 className="font-display text-2xl sm:text-3xl uppercase text-[#F5F2EC]">
                  MEDIA ASSETS &amp; CONFIGURATION
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 border border-[#242424] text-[#F5F2EC] hover:border-[#E63946] hover:text-[#E63946] cursor-pointer"
                aria-label="Close setup checklist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Config status */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-[#080808] border border-[#242424] space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#E63946]">
                    <Settings className="w-3.5 h-3.5" /> CONTACT &amp; STATS CONFIG
                  </div>
                  <p className="text-xs text-[#858585]">
                    Edit <code className="text-[#F5F2EC]">src/data/siteConfig.ts</code> to set your
                    phone number, confirm email ({siteConfig.contact.email}), and adjust counter
                    numbers.
                  </p>
                </div>

                <div className="p-4 bg-[#080808] border border-[#242424] space-y-1.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#E63946]">
                    <Mail className="w-3.5 h-3.5" /> FORM BACKEND STATUS
                  </div>
                  <p className="text-xs text-[#858585]">
                    Contact inquiries: {siteConfig.formBackend.contactEndpointUrl} · Team
                    applications: {siteConfig.formBackend.applyEndpointUrl} via{' '}
                    {siteConfig.formBackend.providerLabel}. Run both SQL schemas in Supabase and set
                    the server environment variables to activate delivery.
                  </p>
                </div>
              </div>

              {/* Media folder map */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2EC]">
                  <FolderOpen className="w-4 h-4 text-[#E63946]" /> DROP REAL PHOTOS &amp; VIDEOS HERE
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ASSET_GROUPS.map((group) => (
                    <div
                      key={group.folder}
                      className="p-4 bg-[#080808] border border-[#242424] space-y-2"
                    >
                      <p className="font-mono text-[11px] text-[#E63946] break-all">
                        {group.folder}
                      </p>
                      <ul className="space-y-1 text-xs text-[#858585]">
                        {group.files.map((file) => (
                          <li key={file} className="leading-relaxed">
                            • {file}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
