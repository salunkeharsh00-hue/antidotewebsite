import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';

const COMMUNITY_TRACKS = [
  {
    number: '01',
    title: 'Campus Ambassadors',
    roleParam: 'campus-ambassador',
    description:
      'Become the face of Antidote Entertainment at your Pune college. Lead campus ticket drives, hype squads, and student collaborations.',
  },
  {
    number: '02',
    title: 'Event Promoters & PR Team',
    roleParam: 'event-promoters',
    description:
      'Drive city-wide guestlists, nightlife crowds, and influencer outreach while earning rewards and backstage access.',
  },
  {
    number: '03',
    title: 'Creative & Marketing Team',
    roleParam: 'creative-team',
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
                  08 / JOIN OUR COMMUNITY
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
          {COMMUNITY_TRACKS.map((track, idx) => (
            <Reveal key={track.number} delay={idx * 0.06}>
              <div className="h-full bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors p-7 sm:p-8 flex flex-col justify-between gap-8 group">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#E63946]">
                      TRACK {track.number}
                    </span>
                    <span className="w-2 h-2 bg-[#242424] group-hover:bg-[#E63946] transition-colors" />
                  </div>
                  <h3 className="font-display text-3xl uppercase tracking-tight text-[#F5F2EC]">
                    {track.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#858585] leading-relaxed">
                    {track.description}
                  </p>
                </div>

                <Link
                  to={`/join?role=${track.roleParam}`}
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2EC] group-hover:text-[#E63946] transition-colors pt-4 border-t border-[#242424]"
                >
                  APPLY FOR THIS ROLE <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
