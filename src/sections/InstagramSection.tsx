import { useEffect, useState } from 'react';
import { ArrowUpRight, Film, Instagram, Maximize2 } from 'lucide-react';
import { instagramMedia, type InstagramMediaItem } from '../data/instagram';
import { siteConfig } from '../data/siteConfig';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { LightboxModal, type LightboxPayload } from '../components/LightboxModal';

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

export function InstagramSection() {
  const [selected, setSelected] = useState<LightboxPayload | null>(null);

  useEffect(() => {
    const processEmbeds = () => {
      window.instgrm?.Embeds?.process?.();
    };

    const existingScript = document.getElementById(INSTAGRAM_EMBED_SCRIPT_ID);
    if (existingScript) {
      processEmbeds();
      return;
    }

    const script = document.createElement('script');
    script.id = INSTAGRAM_EMBED_SCRIPT_ID;
    script.src = 'https://www.instagram.com/embed.js';
    script.async = true;
    script.onload = processEmbeds;
    document.body.appendChild(script);
  }, []);

  const openViewer = (item: InstagramMediaItem) => {
    setSelected({
      type: item.type,
      src: item.src,
      poster: item.poster,
      title: item.title,
      tag: item.tag,
      caption: item.caption,
      hint: item.hint,
      externalUrl: siteConfig.instagramUrl,
    });
  };

  return (
    <section className="bg-[#151515] py-20 sm:py-28 border-b border-[#242424]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[2px] bg-[#E63946]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                  07 / SOCIAL SHOWCASE · {siteConfig.instagramHandle}
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#F5F2EC] leading-[0.95]">
                THE ANTIDOTE EXPERIENCE.
              </h2>
              <p className="text-sm sm:text-base text-[#858585] max-w-xl">
                Reels, crowd energy, and behind-the-scenes drops straight from Pune’s live
                entertainment floor. Click any frame to preview.
              </p>
            </div>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#E63946] hover:bg-[#c92a37] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 py-4 transition-colors self-start"
            >
              <Instagram className="w-4 h-4" />
              FOLLOW US ON INSTAGRAM
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>

        {/* Official Live Instagram Profile Feed */}
        <Reveal delay={0.04} className="mb-10 sm:mb-12">
          <div className="bg-[#080808] border border-[#242424] p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[#242424]">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5F2EC]">
                <span className="w-2 h-2 rounded-full bg-[#E63946]" />
                LIVE FROM {siteConfig.instagramHandle}
              </span>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#858585] hover:text-[#E63946] transition-colors"
              >
                OPEN IN INSTAGRAM
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="flex justify-center overflow-hidden">
              <blockquote
                className="instagram-media w-full max-w-[540px]"
                data-instgrm-permalink={`${siteConfig.instagramUrl}?utm_source=ig_embed&utm_campaign=loading`}
                data-instgrm-version="14"
                style={{
                  background: '#151515',
                  border: '1px solid #242424',
                  margin: '0 auto',
                  maxWidth: '540px',
                  minWidth: '280px',
                  width: '100%',
                }}
              >
                <div className="p-6 text-center space-y-3">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#858585]">
                    {siteConfig.instagramHandle}
                  </p>
                  <a
                    href={`${siteConfig.instagramUrl}?utm_source=ig_embed&utm_campaign=loading`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#E63946] hover:text-[#F5F2EC] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    View Latest Posts &amp; Reels on Instagram
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </blockquote>
            </div>
          </div>
        </Reveal>

        {/* Mixed Portrait / Landscape / Reel Mosaic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {instagramMedia.map((item, idx) => {
            const colSpan =
              item.aspect === 'landscape'
                ? 'lg:col-span-6'
                : item.aspect === 'portrait'
                ? 'lg:col-span-3'
                : 'lg:col-span-3';
            const aspectClass =
              item.aspect === 'landscape'
                ? 'aspect-[16/10]'
                : item.aspect === 'portrait'
                ? 'aspect-[3/4]'
                : 'aspect-square';

            return (
              <Reveal key={item.id} delay={idx * 0.04} className={`${colSpan} group`}>
                <button
                  type="button"
                  onClick={() => openViewer(item)}
                  className="w-full h-full text-left relative cursor-pointer block border border-[#242424] hover:border-[#E63946] transition-colors overflow-hidden"
                  aria-label={`Open ${item.title}`}
                >
                  <MediaFrame
                    src={item.type === 'video' ? item.poster || item.src : item.src}
                    alt={item.title}
                    label={item.title}
                    hint={item.hint}
                    variant={
                      item.id === 'ig-1'
                        ? 'garba'
                        : item.id === 'ig-2'
                        ? 'holi'
                        : item.id === 'ig-3'
                        ? 'nightlife'
                        : item.id === 'ig-4'
                        ? 'sundowner'
                        : item.id === 'ig-5'
                        ? 'campus'
                        : 'festival'
                    }
                    type={item.type === 'video' && !item.poster ? 'video' : 'image'}
                    aspectClass={`${aspectClass} h-full w-full`}
                    className="border-0"
                    zoomOnHover
                    showCornerTag={false}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-transparent to-[#080808]/30" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] uppercase bg-[#080808]/85 border border-[#242424] text-[#F5F2EC] px-2.5 py-1">
                        {item.type === 'video' && <Film className="w-3 h-3 text-[#E63946]" />}
                        {item.tag}
                      </span>
                      <span className="w-8 h-8 bg-[#080808]/85 border border-[#242424] group-hover:border-[#E63946] group-hover:bg-[#E63946] flex items-center justify-center transition-colors">
                        <Maximize2 className="w-3.5 h-3.5 text-[#F5F2EC]" />
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 z-10">
                      <p className="font-display text-lg uppercase tracking-wide text-[#F5F2EC] leading-tight">
                        {item.title}
                      </p>
                    </div>
                  </MediaFrame>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      <LightboxModal item={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
