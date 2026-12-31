import { useEffect, useState } from 'react';
import { Film, Image as ImageIcon } from 'lucide-react';
import { hasMediaAsset } from '../utils/media';

export type MediaArtVariant =
  | 'festival'
  | 'holi'
  | 'garba'
  | 'campus'
  | 'sundowner'
  | 'nightlife'
  | 'corporate'
  | 'activation'
  | 'editorial';

interface MediaFrameProps {
  src: string;
  avifSrc?: string;
  alt: string;
  hint?: string;
  type?: 'image' | 'video';
  poster?: string;
  label?: string;
  variant?: MediaArtVariant;
  className?: string;
  aspectClass?: string;
  zoomOnHover?: boolean;
  autoPlayVideo?: boolean;
  showCornerTag?: boolean;
  children?: React.ReactNode;
}

const VARIANT_STYLES: Record<
  MediaArtVariant,
  { glow: string; accent: string; code: string }
> = {
  festival: {
    glow: 'radial-gradient(circle at 75% 25%, rgba(230,57,70,0.28), transparent 55%), radial-gradient(circle at 20% 80%, rgba(245,242,236,0.10), transparent 50%)',
    accent: '#E63946',
    code: 'STAGE · LIVE',
  },
  holi: {
    glow: 'radial-gradient(circle at 30% 30%, rgba(230,57,70,0.34), transparent 52%), radial-gradient(circle at 80% 70%, rgba(244,162,97,0.22), transparent 52%)',
    accent: '#F4A261',
    code: 'COLOR · OPEN AIR',
  },
  garba: {
    glow: 'radial-gradient(circle at 70% 30%, rgba(233,196,106,0.26), transparent 55%), radial-gradient(circle at 25% 75%, rgba(230,57,70,0.22), transparent 52%)',
    accent: '#E9C46A',
    code: 'CULTURAL · NAVRATRI',
  },
  campus: {
    glow: 'radial-gradient(circle at 25% 25%, rgba(230,57,70,0.24), transparent 55%), radial-gradient(circle at 80% 80%, rgba(245,242,236,0.10), transparent 50%)',
    accent: '#E63946',
    code: 'CAMPUS · YOUTH',
  },
  sundowner: {
    glow: 'radial-gradient(circle at 50% 20%, rgba(244,162,97,0.28), transparent 58%), radial-gradient(circle at 50% 90%, rgba(230,57,70,0.18), transparent 55%)',
    accent: '#F4A261',
    code: 'DUSK · ROOFTOP',
  },
  nightlife: {
    glow: 'radial-gradient(circle at 75% 20%, rgba(230,57,70,0.32), transparent 50%), radial-gradient(circle at 15% 85%, rgba(133,133,133,0.14), transparent 50%)',
    accent: '#E63946',
    code: 'AFTER DARK · IP',
  },
  corporate: {
    glow: 'radial-gradient(circle at 80% 25%, rgba(245,242,236,0.14), transparent 55%), radial-gradient(circle at 20% 75%, rgba(230,57,70,0.14), transparent 55%)',
    accent: '#F5F2EC',
    code: 'ENTERPRISE · GALA',
  },
  activation: {
    glow: 'radial-gradient(circle at 25% 70%, rgba(230,57,70,0.26), transparent 55%), radial-gradient(circle at 80% 20%, rgba(245,242,236,0.12), transparent 50%)',
    accent: '#E63946',
    code: 'BRAND · EXPERIENTIAL',
  },
  editorial: {
    glow: 'radial-gradient(circle at 65% 30%, rgba(230,57,70,0.22), transparent 55%), radial-gradient(circle at 20% 80%, rgba(245,242,236,0.08), transparent 55%)',
    accent: '#E63946',
    code: 'ANTIDOTE · PUNE',
  },
};

export function MediaFrame({
  src,
  avifSrc,
  alt,
  hint,
  type = 'image',
  poster,
  label,
  variant = 'editorial',
  className = '',
  aspectClass = 'aspect-[4/3]',
  zoomOnHover = false,
  autoPlayVideo = true,
  showCornerTag = true,
  children,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(() => !hasMediaAsset(src));
  const art = VARIANT_STYLES[variant];

  useEffect(() => {
    setFailed(!hasMediaAsset(src));
  }, [src]);

  const safePoster = hasMediaAsset(poster) ? poster : undefined;
  const safeAvif = hasMediaAsset(avifSrc) ? avifSrc : undefined;

  return (
    <div
      className={`relative overflow-hidden bg-[#121212] border border-[#242424] ${aspectClass} ${className}`}
      title={failed && hint ? `Upload media at: ${hint}` : undefined}
    >
      {!failed ? (
        type === 'video' ? (
          <video
            src={src}
            poster={safePoster}
            muted
            loop
            playsInline
            autoPlay={autoPlayVideo}
            preload="metadata"
            onError={() => setFailed(true)}
            className={`w-full h-full object-cover ${
              zoomOnHover ? 'transition-transform duration-700 ease-out group-hover:scale-105' : ''
            }`}
          />
        ) : (
          <picture className="block w-full h-full">
            {safeAvif && <source srcSet={safeAvif} type="image/avif" />}
            <img
              src={src}
              alt={alt}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className={`w-full h-full object-cover ${
                zoomOnHover ? 'transition-transform duration-700 ease-out group-hover:scale-105' : ''
              }`}
            />
          </picture>
        )
      ) : (
        <div
          className={`w-full h-full relative flex flex-col justify-between p-5 sm:p-6 bg-[#0E0E0E] overflow-hidden ${
            zoomOnHover ? 'transition-transform duration-700 ease-out group-hover:scale-[1.03]' : ''
          }`}
          role="img"
          aria-label={alt}
        >
          {/* Bespoke stage-light gradient canvas (abstract graphic art, never fake event photography) */}
          <div className="pointer-events-none absolute inset-0" style={{ background: art.glow }} />

          {/* Architectural grid + prism diagonal */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, #262626 1px, transparent 1px), linear-gradient(to bottom, #262626 1px, transparent 1px)',
              backgroundSize: '42px 42px',
            }}
          />
          <div
            className="pointer-events-none absolute -right-12 -bottom-12 w-56 h-56 border border-[#F5F2EC]/10 rotate-45"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full border border-[#E63946]/25"
            aria-hidden="true"
          />

          {/* Subtle editorial header */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            {showCornerTag ? (
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] uppercase text-[#F5F2EC]/65">
                {type === 'video' ? (
                  <Film className="w-3 h-3 text-[#E63946]" />
                ) : (
                  <ImageIcon className="w-3 h-3 text-[#E63946]" />
                )}
                {art.code}
              </span>
            ) : (
              <span />
            )}
            <span
              className="w-2 h-2 shrink-0"
              style={{ backgroundColor: art.accent }}
              aria-hidden="true"
            />
          </div>

          {/* Editorial typographic frame */}
          <div className="relative z-10 mt-auto space-y-1 max-w-md">
            <p className="font-display text-lg sm:text-xl uppercase tracking-wide text-[#F5F2EC]/90 leading-tight">
              {label || alt}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#858585]">
              ANTIDOTE ENTERTAINMENT · PUNE
            </p>
          </div>
        </div>
      )}

      {children}
    </div>
  );
}
