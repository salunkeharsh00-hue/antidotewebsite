import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Images, Minus, Plus } from 'lucide-react';
import { experienceCategories } from '../data/experiences';
import { eventProjects } from '../data/events';
import { findMarqueeEventBySlug, type MarqueeEvent } from '../data/instagram';
import { partnershipServices, teamRoles, whyAntidoteItems } from '../data/team';
import { faqItems } from '../data/faq';
import { EventGalleryModal } from './EventGalleryModal';
import { hasMediaAsset } from '../utils/media';

type HubTab = 'experiences' | 'events' | 'why' | 'partners' | 'faq';

const HUB_TABS: { id: HubTab; label: string }[] = [
  { id: 'experiences', label: 'Experiences' },
  { id: 'events', label: 'Events' },
  { id: 'why', label: 'Why Us' },
  { id: 'partners', label: 'Partners & Crew' },
  { id: 'faq', label: 'FAQ' },
];

const PARTNER_IMAGES = [
  '/media-assets/experiences/festivals.jpg',
  '/media-assets/experiences/garba.jpg',
  '/media-assets/experiences/activations.jpg',
  '/media-assets/experiences/corporate.jpg',
  '/media-assets/experiences/campus-stage.jpg',
  '/media-assets/experiences/sundowner.jpg',
  '/media-assets/experiences/nightlife.jpg',
  '/media-assets/experiences/holi.jpg',
];

const ROLE_PREVIEW_IMAGES: Record<string, string> = {
  'campus-ambassador': '/media-assets/experiences/community-ambassadors.jpg',
  'event-promoters': '/media-assets/experiences/nightlife.jpg',
  'creative-team': '/media-assets/experiences/community-creative.jpg',
};

export function HomeSectionHub() {
  const [activeTab, setActiveTab] = useState<HubTab>('experiences');
  const [activeGallery, setActiveGallery] = useState<MarqueeEvent | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqItems[0].id);
  const prefersReducedMotion = useReducedMotion();

  const featuredEvents = eventProjects.slice(0, 6);
  const featuredRoles = teamRoles.filter((r) =>
    ['campus-ambassador', 'event-promoters', 'creative-team'].includes(r.id)
  );

  return (
    <section id="explore" className="bg-[#080808] py-16 sm:py-24 border-b border-[#262626]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header + Executive Underline Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#242424]">
          <div className="space-y-2 pb-5">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 h-[2px] bg-[#E63946]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E63946]">
                02 / EXPLORE ANTIDOTE
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight text-[#F5F2EC] leading-[0.95]">
              {activeTab === 'experiences' && 'EXPERIENCES WE SERVE.'}
              {activeTab === 'events' && 'FEATURED EVENTS.'}
              {activeTab === 'why' && 'WHY ANTIDOTE.'}
              {activeTab === 'partners' && 'PARTNERSHIPS & CREW.'}
              {activeTab === 'faq' && 'FREQUENTLY ASKED.'}
            </h2>
          </div>

          <div
            className="flex flex-wrap lg:flex-nowrap shrink-0 gap-1 sm:gap-5 -mb-[1px]"
            role="tablist"
            aria-label="Explore Antidote sections"
          >
            {HUB_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`font-mono text-[11px] uppercase tracking-[0.16em] px-2.5 sm:px-1 py-4 border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'border-[#E63946] text-[#F5F2EC]'
                      : 'border-transparent text-[#858585] hover:text-[#F5F2EC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="pt-10"
            role="tabpanel"
          >
            {activeTab === 'experiences' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {experienceCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/experiences#${cat.slug}`}
                      className="group relative h-[240px] overflow-hidden bg-[#151515] border border-[#262626] hover:border-[#E63946]/80 transition-colors p-5 flex flex-col justify-between"
                    >
                      {hasMediaAsset(cat.image) && (
                        <img
                          src={cat.image}
                          alt={cat.title}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/60 to-[#080808]/20 group-hover:via-[#080808]/40 transition-all duration-500" />
                      <span
                        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63946] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-20"
                        aria-hidden="true"
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#E63946] bg-[#080808]/75 backdrop-blur-md px-2.5 py-1 border border-[#F5F2EC]/12">
                          {cat.number}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#F5F2EC]/80 group-hover:text-[#E63946] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                      <div className="relative z-10 space-y-1">
                        <h3 className="font-display text-xl sm:text-2xl uppercase tracking-tight text-[#F5F2EC] leading-tight">
                          {cat.title}
                        </h3>
                        <p className="text-xs text-[#F5F2EC]/75 line-clamp-2">{cat.shortDesc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="flex justify-end">
                  <Link
                    to="/experiences"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2EC] hover:text-[#E63946] transition-colors"
                  >
                    View All Services <ArrowUpRight className="w-4 h-4 text-[#E63946]" />
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'events' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {featuredEvents.map((event) => {
                    const galleryEvent = findMarqueeEventBySlug(event.slug);
                    return (
                      <article
                        key={event.slug}
                        className="group relative h-[245px] overflow-hidden bg-[#151515] border border-[#262626] hover:border-[#E63946]/80 transition-colors p-5 flex flex-col justify-between"
                      >
                        {hasMediaAsset(event.coverImage) && (
                          <img
                            src={event.coverImage}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/70 to-[#080808]/35 group-hover:via-[#080808]/55 transition-all duration-500" />
                        <span
                          className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63946] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-20"
                          aria-hidden="true"
                        />

                        <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                          <span className="text-[#E63946] bg-[#080808]/75 backdrop-blur-md px-2.5 py-1 border border-[#F5F2EC]/12">
                            {event.category}
                          </span>
                          <span className="text-[#F5F2EC]/75">{event.year}</span>
                        </div>

                        <div className="relative z-10 space-y-3">
                          <div>
                            <h3 className="font-display text-2xl uppercase tracking-tight text-[#F5F2EC] leading-tight">
                              {event.name}
                            </h3>
                            <p className="font-mono text-[10px] text-[#F5F2EC]/70 mt-1">
                              {event.milestoneTag}
                            </p>
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t border-[#F5F2EC]/15">
                            {galleryEvent ? (
                              <button
                                type="button"
                                onClick={() => setActiveGallery(galleryEvent)}
                                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E63946] hover:text-[#F5F2EC] transition-colors cursor-pointer"
                              >
                                <Images className="w-3.5 h-3.5" />
                                Photos
                              </button>
                            ) : (
                              <span />
                            )}
                            <Link
                              to={`/work/${event.slug}`}
                              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC] hover:text-[#E63946] transition-colors"
                            >
                              Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
                <div className="flex justify-end">
                  <Link
                    to="/work"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2EC] hover:text-[#E63946] transition-colors"
                  >
                    Full Portfolio <ArrowUpRight className="w-4 h-4 text-[#E63946]" />
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'why' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {whyAntidoteItems.map((item, idx) => (
                    <div
                      key={item.number}
                      className="relative overflow-hidden bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors p-6 space-y-2.5"
                    >
                      {hasMediaAsset(PARTNER_IMAGES[idx % PARTNER_IMAGES.length]) && (
                        <img
                          src={PARTNER_IMAGES[idx % PARTNER_IMAGES.length]}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 w-full h-full object-cover opacity-25"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/95 via-[#080808]/80 to-[#080808]/65" />
                      <div className="relative z-10 space-y-2">
                        <span className="font-mono text-sm font-bold text-[#E63946]">
                          {item.number}
                        </span>
                        <h3 className="font-display text-2xl uppercase tracking-tight text-[#F5F2EC]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#F5F2EC]/80 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2EC] hover:text-[#E63946] transition-colors"
                  >
                    Read Our Story <ArrowUpRight className="w-4 h-4 text-[#E63946]" />
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'partners' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Partnerships */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E63946]">
                      BRAND PARTNERSHIPS
                    </span>
                    <Link
                      to="/partnerships"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC] hover:text-[#E63946]"
                    >
                      Explore <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 border-t border-l border-[#242424]">
                    {partnershipServices.map((service, idx) => (
                      <div
                        key={service}
                        className="relative overflow-hidden p-4 bg-[#151515] border-r border-b border-[#242424] flex items-center justify-between gap-2"
                      >
                        {hasMediaAsset(PARTNER_IMAGES[idx % PARTNER_IMAGES.length]) && (
                          <img
                            src={PARTNER_IMAGES[idx % PARTNER_IMAGES.length]}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover opacity-30"
                          />
                        )}
                        <div className="absolute inset-0 bg-[#080808]/65" />
                        <span className="relative z-10 font-display text-base sm:text-lg uppercase text-[#F5F2EC]">
                          {service}
                        </span>
                        <Check className="relative z-10 w-3.5 h-3.5 text-[#E63946] shrink-0" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Join Crew */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E63946]">
                      JOIN OUR CREW
                    </span>
                    <Link
                      to="/join"
                      className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC] hover:text-[#E63946]"
                    >
                      All Roles <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                    {featuredRoles.map((role) => (
                      <Link
                        key={role.id}
                        to={`/join?role=${role.id}`}
                        className="group relative overflow-hidden p-4 bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors flex items-center justify-between gap-4"
                      >
                        {hasMediaAsset(ROLE_PREVIEW_IMAGES[role.id]) && (
                          <img
                            src={ROLE_PREVIEW_IMAGES[role.id]}
                            alt=""
                            aria-hidden="true"
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-55 transition-opacity"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/90 via-[#080808]/75 to-[#080808]/55" />
                        <div className="relative z-10">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E63946]">
                            {role.tag}
                          </p>
                          <p className="font-display text-xl uppercase text-[#F5F2EC]">
                            {role.title}
                          </p>
                        </div>
                        <ArrowUpRight className="relative z-10 w-4 h-4 text-[#F5F2EC] group-hover:text-[#E63946] shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="max-w-4xl border-t border-[#242424]">
                {faqItems.map((item, idx) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="border-b border-[#242424]">
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left group cursor-pointer"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-[#E63946]">0{idx + 1}</span>
                          <span className="font-display text-lg sm:text-xl uppercase tracking-wide text-[#F5F2EC] group-hover:text-[#E63946] transition-colors">
                            {item.question}
                          </span>
                        </div>
                        <span className="w-7 h-7 shrink-0 border border-[#242424] group-hover:border-[#E63946] flex items-center justify-center text-[#F5F2EC]">
                          {isOpen ? (
                            <Minus className="w-3.5 h-3.5 text-[#E63946]" />
                          ) : (
                            <Plus className="w-3.5 h-3.5" />
                          )}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="pb-4 pl-8 pr-4 text-sm text-[#858585] leading-relaxed">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <EventGalleryModal
        event={activeGallery}
        onSelectEvent={setActiveGallery}
        onClose={() => setActiveGallery(null)}
      />
    </section>
  );
}
