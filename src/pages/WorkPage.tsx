import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Images } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { EventGalleryModal } from '../components/EventGalleryModal';
import { eventProjects, filterCategories, type EventFilterCategory } from '../data/events';
import { findMarqueeEventBySlug, type MarqueeEvent } from '../data/instagram';

export function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<EventFilterCategory>('All');
  const [activeGallery, setActiveGallery] = useState<MarqueeEvent | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? eventProjects
      : eventProjects.filter((project) => project.category === activeFilter);

  return (
    <>
      <SeoHead
        title="Our Work & Portfolio — ANTIDOTE ENTERTAINMENT | Pune"
        description="Explore Antidote Entertainment’s portfolio of Holi celebrations, Garba nights, college freshers events, concerts, nightlife IPs, and brand activations in Pune."
      />

      <PageHeader
        eyebrow="OUR WORK / PORTFOLIO"
        headline="THE MOMENTS WE CREATED."
        description="Filter across our festival IPs, campus productions, concerts, nightlife takeovers, and brand collaborations. Select any project for its case study or click Photos to view Instagram media."
      />

      <section className="bg-[#080808] py-14 sm:py-20 min-h-[60vh]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Category Filter Bar */}
          <div className="flex flex-wrap gap-2.5 pb-10 border-b border-[#242424]">
            {filterCategories.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`font-mono text-xs uppercase tracking-[0.16em] px-4 py-2.5 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E63946] border-[#E63946] text-[#F5F2EC]'
                      : 'bg-[#151515] border-[#242424] text-[#858585] hover:text-[#F5F2EC] hover:border-[#F5F2EC]/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Editorial Grid (photos moved to revolving bar & modal) */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => {
              const galleryEvent = findMarqueeEventBySlug(project.slug);
              return (
                <Reveal key={project.slug} delay={idx * 0.04}>
                  <article className="h-full bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors p-6 sm:p-7 flex flex-col justify-between gap-8 group">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                        <span className="text-[#E63946]">{project.category}</span>
                        <span className="text-[#858585]">{project.year}</span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#F5F2EC]">
                        <Link
                          to={`/work/${project.slug}`}
                          className="hover:text-[#E63946] transition-colors"
                        >
                          {project.name}
                        </Link>
                      </h2>
                      <p className="text-sm text-[#858585] leading-relaxed">{project.shortDesc}</p>
                    </div>

                    <div className="pt-4 border-t border-[#242424] flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-[11px] text-[#858585] truncate pr-2">
                        {project.milestoneTag}
                      </span>

                      <div className="flex items-center gap-4 shrink-0">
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
                          to={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F2EC] hover:text-[#E63946] transition-colors"
                        >
                          OPEN <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <EventGalleryModal
        event={activeGallery}
        onSelectEvent={setActiveGallery}
        onClose={() => setActiveGallery(null)}
      />
    </>
  );
}
