import { useEffect } from 'react';
import { ArrowUpRight, Film, Images, Instagram } from 'lucide-react';
import { instagramMedia } from '../data/instagram';
import { siteConfig } from '../data/siteConfig';
import { Reveal } from '../components/Reveal';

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
                Official posts, carousels, and teaser reels straight from{' '}
                <span className="text-[#F5F2EC]">{siteConfig.instagramHandle}</span> in Pune.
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

        {/* Live @antidotentertainment Posts & Reels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
          {instagramMedia.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.04}>
              <article className="bg-[#080808] border border-[#242424] hover:border-[#E63946] transition-colors flex flex-col overflow-hidden">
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
                    <h3 className="font-display text-lg uppercase tracking-wide text-[#F5F2EC] truncate mt-0.5">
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

                <div className="p-3 flex justify-center bg-[#0D0D0D] overflow-hidden">
                  <blockquote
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
                      minWidth: '280px',
                      padding: '0',
                      width: '100%',
                    }}
                  >
                    <div className="p-6 text-center space-y-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                        {item.date} · {siteConfig.instagramHandle}
                      </p>
                      <p className="text-sm text-[#F5F2EC]/85 leading-relaxed">{item.caption}</p>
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
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
