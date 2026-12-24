import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { MediaFrame } from '../components/MediaFrame';
import { Reveal } from '../components/Reveal';
import { LightboxModal, type LightboxPayload } from '../components/LightboxModal';
import { eventProjects, filterCategories, type EventFilterCategory } from '../data/events';

export function WorkPage() {
  const [activeFilter, setActiveFilter] = useState<EventFilterCategory>('All');
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? eventProjects
      : eventProjects.filter((project) => project.category === activeFilter);

  return (
    <>
      <SeoHead
        title="Our Work &amp; Portfolio — ANTIDOTE ENTERTAINMENT | Pune"
        description="Explore Antidote Entertainment’s portfolio of Holi celebrations, Garba nights, college freshers events, concerts, nightlife IPs, and brand activations in Pune."
      />

      <PageHeader
        eyebrow="OUR WORK / PORTFOLIO"
        headline="THE MOMENTS WE CREATED."
        description="Filter across our festival IPs, campus productions, concerts, nightlife takeovers, and brand collaborations. Select any project for the full case study."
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

          {/* Grid */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.05}>
                <article className="h-full bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors flex flex-col group">
                  <div className="relative">
                    <Link to={`/work/${project.slug}`} className="block">
                      <MediaFrame
                        src={project.coverImage}
                        alt={project.name}
                        label={project.name}
                        hint={project.coverHint}
                        variant={project.variant}
                        aspectClass="aspect-[4/3]"
                        className="border-0 border-b border-[#242424]"
                        zoomOnHover
                      />
                    </Link>

                    {project.videoUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setLightbox({
                            type: 'video',
                            src: project.videoUrl!,
                            poster: project.coverImage,
                            title: `${project.name} — Highlight Video`,
                            tag: project.categoryDisplay,
                            caption: project.shortDesc,
                            hint: project.videoHint,
                          })
                        }
                        className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 bg-[#080808]/90 hover:bg-[#E63946] text-[#F5F2EC] border border-[#242424] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        <Play className="w-3 h-3" /> Play Highlight
                      </button>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                        <span className="text-[#E63946]">{project.category}</span>
                        <span className="text-[#858585]">{project.year}</span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#F5F2EC]">
                        <Link to={`/work/${project.slug}`} className="hover:text-[#E63946] transition-colors">
                          {project.name}
                        </Link>
                      </h2>
                      <p className="text-sm text-[#858585] leading-relaxed">{project.shortDesc}</p>
                    </div>

                    <div className="pt-4 border-t border-[#242424] flex items-center justify-between">
                      <span className="font-mono text-[11px] text-[#858585] truncate pr-3">
                        {project.milestoneTag}
                      </span>
                      <Link
                        to={`/work/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F2EC] hover:text-[#E63946] shrink-0 transition-colors"
                      >
                        OPEN <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
