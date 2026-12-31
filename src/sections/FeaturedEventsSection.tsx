import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Images } from 'lucide-react';
import { eventProjects } from '../data/events';
import { findMarqueeEventBySlug, type MarqueeEvent } from '../data/instagram';
import { Reveal } from '../components/Reveal';
import { EventGalleryModal } from '../components/EventGalleryModal';
import { hasMediaAsset } from '../utils/media';

export function FeaturedEventsSection() {
  const [activeGallery, setActiveGallery] = useState<MarqueeEvent | null>(null);
  const featured = eventProjects.slice(0, 5);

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
            const galleryEvent = findMarqueeEventBySlug(event.slug);
            const showImage = hasMediaAsset(event.coverImage);

            return (
              <Reveal key={event.slug} delay={idx * 0.06} className={`${spanClass} group`}>
                <article className="relative h-full min-h-[280px] sm:min-h-[300px] overflow-hidden bg-[#151515] border border-[#242424] hover:border-[#E63946]/80 transition-colors p-6 sm:p-7 flex flex-col justify-between gap-8">
                  {showImage && (
                    <img
                      src={event.coverImage}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/75 to-[#080808]/45 group-hover:via-[#080808]/60 transition-all duration-500" />

                  <div className="relative z-10 space-y-3">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                      <span className="text-[#E63946] bg-[#080808]/80 backdrop-blur-sm px-2.5 py-1 border border-[#242424]">
                        {event.categoryDisplay}
                      </span>
                      <span className="text-[#F5F2EC]/75">{event.year}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#F5F2EC] pt-2">
                      {event.name}
                    </h3>
                    <p className="text-sm text-[#F5F2EC]/80 leading-relaxed max-w-xl">
                      {event.shortDesc}
                    </p>
                  </div>

                  <div className="relative z-10 pt-4 border-t border-[#F5F2EC]/15 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-[#F5F2EC]/70">
                      {event.milestoneTag}
                    </span>

                    <div className="flex items-center gap-4">
                      {galleryEvent && (
                        <button
                          type="button"
                          onClick={() => setActiveGallery(galleryEvent)}
                          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#E63946] hover:text-[#F5F2EC] transition-colors cursor-pointer"
                        >
                          <Images className="w-3.5 h-3.5" />
                          Photos
                        </button>
                      )}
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

      <EventGalleryModal
        event={activeGallery}
        onSelectEvent={setActiveGallery}
        onClose={() => setActiveGallery(null)}
      />
    </section>
  );
}
