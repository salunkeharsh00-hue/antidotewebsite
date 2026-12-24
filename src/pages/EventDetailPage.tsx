import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Play } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { MediaFrame } from '../components/MediaFrame';
import { LightboxModal, type LightboxPayload } from '../components/LightboxModal';
import { eventProjects } from '../data/events';

export function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);

  const currentIndex = eventProjects.findIndex((p) => p.slug === slug);
  const project = currentIndex >= 0 ? eventProjects[currentIndex] : null;

  if (!project) {
    return (
      <div className="min-h-[70vh] pt-40 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
        <h1 className="font-display text-5xl uppercase text-[#F5F2EC]">Project Not Found</h1>
        <Link
          to="/work"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#E63946]"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
      </div>
    );
  }

  const prevProject =
    eventProjects[(currentIndex - 1 + eventProjects.length) % eventProjects.length];
  const nextProject = eventProjects[(currentIndex + 1) % eventProjects.length];

  return (
    <>
      <SeoHead
        title={`${project.name} — Case Study | ANTIDOTE ENTERTAINMENT`}
        description={project.shortDesc}
      />

      <article className="pt-28 sm:pt-36 pb-20 bg-[#080808]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Breadcrumb */}
          <Link
            to="/work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#858585] hover:text-[#E63946] transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> BACK TO OUR WORK
          </Link>

          {/* Header */}
          <div className="space-y-4 pb-10 border-b border-[#242424]">
            <div className="flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-[0.2em]">
              <span className="text-[#E63946]">{project.categoryDisplay}</span>
              <span className="text-[#858585]">·</span>
              <span className="text-[#858585]">{project.year}</span>
            </div>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[0.95] text-[#F5F2EC]">
              {project.name}
            </h1>
            <p className="text-base sm:text-xl text-[#858585] max-w-3xl leading-relaxed">
              {project.shortDesc}
            </p>
          </div>

          {/* Cover & Video Trigger */}
          <div className="mt-10 relative">
            <MediaFrame
              src={project.coverImage}
              alt={project.name}
              label={project.name}
              hint={project.coverHint}
              variant={project.variant}
              aspectClass="aspect-[16/9]"
            />
            {project.videoUrl && (
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    type: 'video',
                    src: project.videoUrl!,
                    poster: project.coverImage,
                    title: `${project.name} — Event Highlight`,
                    tag: project.categoryDisplay,
                    hint: project.videoHint,
                  })
                }
                className="mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:right-6 inline-flex items-center gap-2.5 bg-[#E63946] hover:bg-[#c92a37] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4" /> PLAY EVENT HIGHLIGHT VIDEO
              </button>
            )}
          </div>

          {/* Editable Event Spec Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#242424]">
            {[
              { label: 'DATE', value: project.details.date },
              { label: 'VENUE', value: project.details.venue },
              { label: 'ATTENDANCE', value: project.details.attendance },
              { label: 'ARTISTS / LINEUP', value: project.details.artists },
              { label: 'SPONSORS', value: project.details.sponsors },
            ].map((meta) => (
              <div
                key={meta.label}
                className="p-5 bg-[#151515] border-r border-b border-[#242424] space-y-1.5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E63946]">
                  {meta.label}
                </p>
                <p className="text-sm text-[#F5F2EC]">{meta.value}</p>
              </div>
            ))}
          </div>

          {/* Case Study Narrative */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#242424]">
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: '01. CONCEPT', body: project.story.concept },
                { title: '02. EXECUTION', body: project.story.execution },
                { title: '03. OUTCOME', body: project.story.outcome },
              ].map((block) => (
                <div
                  key={block.title}
                  className="bg-[#151515] border border-[#242424] p-6 space-y-3"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#E63946]">
                    {block.title}
                  </p>
                  <p className="text-sm text-[#858585] leading-relaxed">{block.body}</p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 bg-[#151515] border border-[#242424] p-6 space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2EC]">
                KEY HIGHLIGHTS
              </p>
              <ul className="space-y-2.5 text-sm text-[#858585]">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 bg-[#E63946] mt-2 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#E63946] hover:text-[#F5F2EC] transition-colors"
                >
                  PRODUCE A SIMILAR EVENT <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div className="mt-14 space-y-6">
            <h2 className="font-display text-3xl uppercase tracking-tight text-[#F5F2EC]">
              EVENT GALLERY
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.map((item) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() =>
                    setLightbox({
                      type: 'image',
                      src: item.src,
                      title: `${project.name} — ${item.caption}`,
                      tag: project.categoryDisplay,
                      hint: item.hint,
                    })
                  }
                  className="text-left group relative cursor-pointer"
                >
                  <MediaFrame
                    src={item.src}
                    alt={item.caption}
                    label={item.caption}
                    hint={item.hint}
                    variant={project.variant}
                    aspectClass="aspect-[16/10]"
                    zoomOnHover
                  >
                    <span className="absolute top-3 right-3 z-10 w-8 h-8 bg-[#080808]/85 border border-[#242424] group-hover:bg-[#E63946] flex items-center justify-center transition-colors">
                      <Maximize2 className="w-3.5 h-3.5 text-[#F5F2EC]" />
                    </span>
                  </MediaFrame>
                </button>
              ))}
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="mt-16 pt-8 border-t border-[#242424] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <Link
              to={`/work/${prevProject.slug}`}
              className="p-5 bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors flex items-center gap-4"
            >
              <ArrowLeft className="w-5 h-5 text-[#E63946]" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                  PREVIOUS PROJECT
                </p>
                <p className="font-display text-xl uppercase text-[#F5F2EC]">{prevProject.name}</p>
              </div>
            </Link>

            <Link
              to={`/work/${nextProject.slug}`}
              className="p-5 bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors flex items-center justify-end gap-4 text-right"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#858585]">
                  NEXT PROJECT
                </p>
                <p className="font-display text-xl uppercase text-[#F5F2EC]">{nextProject.name}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#E63946]" />
            </Link>
          </div>
        </div>
      </article>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
