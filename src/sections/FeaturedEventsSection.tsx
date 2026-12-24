import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play, Images } from 'lucide-react';
import { eventProjects, type EventProject } from '../data/events';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { LightboxModal, type LightboxPayload } from '../components/LightboxModal';

export function FeaturedEventsSection() {
  const [activeMedia, setActiveMedia] = useState<LightboxPayload | null>(null);
  const featured = eventProjects.slice(0, 5);

  const openHighlight = (event: EventProject) => {
    setActiveMedia({
      type: event.videoUrl ? 'video' : 'image',
      src: event.videoUrl || event.coverImage,
      poster: event.coverImage,
      title: event.name,
      tag: `${event.categoryDisplay} · ${event.year}`,
      caption: event.shortDesc,
      hint: event.videoHint || event.coverHint,
    });
  };

  return (
    <section className="bg-[#080808] py-20 sm:py-28 border-b border-[#242424]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#242424]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[2px] bg-[#E63946]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                  04 / FEATURED EVENTS
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#F5F2EC] leading-[0.95]">
                THE MOMENTS WE CREATED.
              </h2>
            </div>

            <Link
              to="/work"
              className="inline-flex items-center gap-2 bg-[#F5F2EC] hover:bg-[#E63946] text-[#080808] hover:text-[#F5F2EC] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] transition-colors self-start"
            >
              FULL PORTFOLIO <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
          {featured.map((event, idx) => {
            const spanClass =
              idx === 0
                ? 'lg:col-span-7'
                : idx === 1
                ? 'lg:col-span-5'
                : 'lg:col-span-4';

            return (
              <Reveal key={event.slug} delay={idx * 0.06} className={`${spanClass} group`}>
                <article className="h-full bg-[#151515] border border-[#242424] hover:border-[#E63946]/80 transition-colors flex flex-col">
                  <div className="relative">
                    <MediaFrame
                      src={event.coverImage}
                      alt={event.name}
                      label={event.name}
                      hint={event.coverHint}
                      variant={event.variant}
                      aspectClass={idx < 2 ? 'aspect-[16/10]' : 'aspect-[4/3]'}
                      className="border-0 border-b border-[#242424]"
                      zoomOnHover
                    />
                    <button
                      type="button"
                      onClick={() => openHighlight(event)}
                      className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-[#080808]/90 hover:bg-[#E63946] text-[#F5F2EC] border border-[#242424] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {event.videoUrl ? (
                        <>
                          <Play className="w-3 h-3" /> Highlight
                        </>
                      ) : (
                        <>
                          <Images className="w-3 h-3" /> Gallery
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                        <span className="text-[#E63946]">{event.categoryDisplay}</span>
                        <span className="text-[#858585]">{event.year}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#F5F2EC]">
                        {event.name}
                      </h3>
                      <p className="text-sm text-[#858585] leading-relaxed">{event.shortDesc}</p>
                    </div>

                    <div className="pt-4 border-t border-[#242424] flex items-center justify-between">
                      <span className="font-mono text-[11px] text-[#858585]">
                        {event.milestoneTag}
                      </span>
                      <Link
                        to={`/work/${event.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F2EC] hover:text-[#E63946] transition-colors"
                      >
                        CASE STUDY <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <LightboxModal item={activeMedia} onClose={() => setActiveMedia(null)} />
    </section>
  );
}
