import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { StatsSection } from '../sections/StatsSection';
import { timelineMilestones } from '../data/team';
import { hasMediaAsset } from '../utils/media';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Us — ANTIDOTE ENTERTAINMENT | Pune"
        description="Learn about Antidote Entertainment—our vision, mission, creative approach, and journey shaping festivals, campus events, and nightlife in Pune."
      />

      <PageHeader
        eyebrow="ABOUT ANTIDOTE ENTERTAINMENT"
        headline="WE ARE THE ENERGY BEHIND THE EXPERIENCE."
        description="An independent Pune-based event management and entertainment collective uniting bold ideas, cultural moments, music, and brand partnerships."
      />

      {/* Editorial Story */}
      <section className="bg-[#080808] py-16 sm:py-24 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                WHO WE ARE &amp; WHAT WE DO
              </p>
              <h2 className="font-display text-3xl sm:text-5xl uppercase tracking-tight text-[#F5F2EC] mt-2">
                BUILT FOR LIVE CULTURE IN PUNE.
              </h2>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-4">
              <p className="text-base sm:text-lg text-[#858585] leading-relaxed">
                Antidote Entertainment exists to bridge creative direction with relentless
                on-ground execution. From large-format Holi and Navratri celebrations drawing
                thousands of attendees to college freshers nights, rooftop sundowners, and
                underground club concepts, we engineer moments people carry with them long after
                the house lights turn on.
              </p>
              <p className="text-base sm:text-lg text-[#858585] leading-relaxed">
                Every production is treated as an original cultural drop—combining sound, light,
                campus communities, creators, artists, and sponsor storytelling into one cohesive
                experience.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Approach */}
      <section className="bg-[#151515] py-16 sm:py-24 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                tag: 'OUR VISION',
                image: '/media-assets/experiences/festivals.jpg',
                title: 'SHAPE THE CITY’S PULSE.',
                text: 'To stand as Pune’s most trusted creative entertainment powerhouse—setting new benchmarks for festivals, campus culture, nightlife IPs, and experiential brand storytelling.',
              },
              {
                tag: 'OUR MISSION',
                image: '/media-assets/experiences/campus-stage.jpg',
                title: 'IDEAS INTO LIVE IMPACT.',
                text: 'To craft high-energy, safe, and memorable live experiences that empower artists, excite youth audiences, and deliver measurable cultural value to partner brands.',
              },
              {
                tag: 'OUR APPROACH',
                image: '/media-assets/experiences/community-creative.jpg',
                title: 'CONCEPT TO SHOW-CALL.',
                text: 'Every event starts with a sharp identity, backed by disciplined production timelines, curated talent, creator amplification, and hands-on venue leadership.',
              },
            ].map((card, idx) => (
              <Reveal key={card.tag} delay={idx * 0.06}>
                <div className="relative h-full min-h-[260px] overflow-hidden bg-[#080808] border border-[#242424] hover:border-[#E63946] transition-colors p-7 sm:p-8 space-y-4 group">
                  {hasMediaAsset(card.image) && (
                    <img
                      src={card.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-50 transition-all duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-[#080808]/60" />
                  <div className="relative z-10 space-y-4">
                    <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#E63946] bg-[#080808]/80 px-2.5 py-1 border border-[#242424]">
                      {card.tag}
                    </span>
                    <h3 className="font-display text-3xl uppercase tracking-tight text-[#F5F2EC]">
                      {card.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#F5F2EC]/80 leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Production Blueprint */}
      <section className="bg-[#151515] py-16 sm:py-24 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="space-y-3 pb-10 border-b border-[#242424]">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
              PRODUCTION BLUEPRINT
            </p>
            <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-[#F5F2EC]">
              HOW EVERY ANTIDOTE EVENT COMES ALIVE.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-l border-[#242424]">
            {[
              {
                step: '01',
                name: 'Concept & Identity',
                desc: 'Original IP naming, moodboards, sonic direction, and visual artwork.',
              },
              {
                step: '02',
                name: 'Venue & Lineup',
                desc: 'Venue acquisition, acoustics, stage architecture, and curated DJ/artist bookings.',
              },
              {
                step: '03',
                name: 'Campus & Creator Buzz',
                desc: 'Reels rollout, influencer seeding, and Pune-wide promoter mobilization.',
              },
              {
                step: '04',
                name: 'Show-Day Execution',
                desc: 'Gate operations, security, sponsor stalls, hospitality, and live show-calling.',
              },
              {
                step: '05',
                name: 'Aftermovie & Impact',
                desc: 'Recap content drops, sponsor visibility metrics, and community retention.',
              },
            ].map((stage, idx) => (
              <Reveal
                key={stage.step}
                delay={idx * 0.05}
                className="p-6 bg-[#080808] border-r border-b border-[#242424] flex flex-col justify-between gap-6"
              >
                <span className="font-mono text-2xl font-bold text-[#E63946]">{stage.step}</span>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl uppercase text-[#F5F2EC]">{stage.name}</h3>
                  <p className="text-xs sm:text-sm text-[#858585] leading-relaxed">{stage.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#080808] py-16 sm:py-24 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-4">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                  OUR JOURNEY
                </p>
                <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-[#F5F2EC]">
                  MILESTONES &amp; EVOLUTION.
                </h2>
                <p className="text-sm sm:text-base text-[#858585] leading-relaxed pt-2 max-w-md">
                  From campus nights to 6,000+ attendee cultural IPs and underground nightlife
                  takeovers across Pune. Use the revolving event bar below to open photos and reels
                  from each chapter.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7 border-t border-[#242424]">
              {timelineMilestones.map((item, idx) => (
                <Reveal key={item.phase} delay={idx * 0.05}>
                  <div className="py-7 border-b border-[#242424] flex flex-col sm:flex-row gap-4 sm:gap-8">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E63946] shrink-0 sm:w-28 pt-1">
                      {item.phase}
                    </span>
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#F5F2EC]">
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#858585] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-[#242424] flex flex-wrap items-center justify-between gap-6">
            <p className="font-display text-2xl sm:text-3xl uppercase text-[#F5F2EC]">
              READY TO BUILD SOMETHING WITH US?
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/partnerships"
                className="inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#c92a37] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-colors"
              >
                EXPLORE PARTNERSHIPS <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 border border-[#242424] hover:border-[#E63946] text-[#F5F2EC] font-mono text-xs uppercase tracking-[0.18em] px-6 py-3.5 transition-colors"
              >
                GET IN TOUCH
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
