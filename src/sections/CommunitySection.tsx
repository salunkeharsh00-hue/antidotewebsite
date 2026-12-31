import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { hasMediaAsset } from '../utils/media';

const COMMUNITY_TRACKS = [
  {
    number: '01',
    title: 'Campus Ambassadors',
    roleParam: 'campus-ambassador',
    image: '/media-assets/experiences/community-ambassadors.jpg',
    description:
      'Become the face of Antidote Entertainment at your Pune college. Lead campus ticket drives, hype squads, and student collaborations.',
  },
  {
    number: '02',
    title: 'Event Promoters & PR Team',
    roleParam: 'event-promoters',
    image: '/media-assets/experiences/nightlife.jpg',
    description:
      'Drive city-wide guestlists, nightlife crowds, and influencer outreach while earning rewards and backstage access.',
  },
  {
    number: '03',
    title: 'Creative & Marketing Team',
    roleParam: 'creative-team',
    image: '/media-assets/experiences/community-creative.jpg',
    description:
      'Shape visual drops, shoot festival reels, design posters, and craft digital campaigns that move Pune’s youth culture.',
  },
];

export function CommunitySection() {
  return (
    <section className="bg-[#080808] py-20 sm:py-28 border-b border-[#242424]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-3">
                <span className="w-6 h-[2px] bg-[#E63946]" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E63946]">
                  07 / JOIN OUR COMMUNITY
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#F5F2EC] leading-[0.95]">
                BE PART OF THE MOVEMENT.
              </h2>
            </div>

            <Link
              to="/join"
              className="inline-flex items-center gap-2 bg-[#E63946] hover:bg-[#c92a37] text-[#F5F2EC] px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors self-start"
            >
              APPLY NOW <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {COMMUNITY_TRACKS.map((track, idx) => {
            const showImage = hasMediaAsset(track.image);
            return (
              <Reveal key={track.number} delay={idx * 0.06}>
                <div className="relative h-full min-h-[290px] overflow-hidden bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors p-7 sm:p-8 flex flex-col justify-between gap-8 group">
                  {showImage && (
                    <img
                      src={track.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-[#080808]/55 group-hover:via-[#080808]/65 transition-all duration-500" />

                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.2em] text-[#E63946] bg-[#080808]/80 backdrop-blur-sm px-2.5 py-1 border border-[#242424]">
                        TRACK {track.number}
                      </span>
                      <span className="w-2 h-2 bg-[#F5F2EC]/30 group-hover:bg-[#E63946] transition-colors" />
                    </div>
                    <h3 className="font-display text-3xl uppercase tracking-tight text-[#F5F2EC]">
                      {track.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#F5F2EC]/80 leading-relaxed">
                      {track.description}
                    </p>
                  </div>

                  <Link
                    to={`/join?role=${track.roleParam}`}
                    className="relative z-10 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2EC] group-hover:text-[#E63946] transition-colors pt-4 border-t border-[#F5F2EC]/15"
                  >
                    APPLY FOR THIS ROLE <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
