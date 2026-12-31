import { Check, Sparkles } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { PageHeader } from '../components/PageHeader';
import { Reveal } from '../components/Reveal';
import { ContactForm } from '../components/ContactForm';
import { partnershipServices } from '../data/team';
import { hasMediaAsset } from '../utils/media';

const COLLABORATION_PILLARS = [
  {
    number: '01',
    title: 'Sponsorship Opportunities',
    image: '/media-assets/experiences/festivals.jpg',
    description:
      'Title, Co-Powered, and Category Sponsorship tiers across flagship IPs like Rangrezia Holi, Garba Jalsa, and upcoming nightlife drops.',
    deliverables: ['Stage & gate brand dominance', 'VIP hospitality passes', 'Digital & ticketing co-branding'],
  },
  {
    number: '02',
    title: 'Brand Partnerships & Activations',
    image: '/media-assets/experiences/activations.jpg',
    description:
      'Custom experiential pop-ups, product sampling zones, interactive photo booths, and immersive brand worlds inside live festival venues.',
    deliverables: ['Custom booth fabrication', 'Dedicated promo crew', 'Direct product trial with youth crowds'],
  },
  {
    number: '03',
    title: 'College Collaborations',
    image: '/media-assets/experiences/campus-stage.jpg',
    description:
      'Reach thousands of Pune college students through campus fests, freshers nights, inter-college promotions, and student ambassador networks.',
    deliverables: ['Campus-wide sampling & stalls', 'Student committee integrations', 'Campus ambassador seeding'],
  },
  {
    number: '04',
    title: 'Artist Management & Collaborations',
    image: '/media-assets/experiences/sundowner.jpg',
    description:
      'Stage bookings, curated club tours, technical production support, and brand-backed artist showcases for DJs, singers, and live performers.',
    deliverables: ['Headline & support slot curation', 'Technical & hospitality rider execution', 'Co-branded promo reels'],
  },
  {
    number: '05',
    title: 'Influencer Marketing',
    image: '/media-assets/experiences/community-creative.jpg',
    description:
      'Authentic creator collaborations across Pune’s lifestyle, music, and campus creators—combining pre-event buzz with live story coverage.',
    deliverables: ['Creator guestlist & VIP hosting', 'Collab Reels & meme formats', 'Trackable campaign amplification'],
  },
  {
    number: '06',
    title: 'Promotional Campaigns',
    image: '/media-assets/experiences/corporate.jpg',
    description:
      '360-degree launch sprints combining digital reels, WhatsApp community drops, campus posters, and high-energy guerrilla moments.',
    deliverables: ['Launch teaser production', 'City-wide promoter mobilization', 'Post-event aftermovie recaps'],
  },
];

export function PartnershipsPage() {
  return (
    <>
      <SeoHead
        title="Partnerships & Sponsorships — ANTIDOTE ENTERTAINMENT | Pune"
        description="Partner with Antidote Entertainment for sponsorships, brand activations, college collaborations, artist bookings, and influencer marketing in Pune."
      />

      <PageHeader
        eyebrow="PARTNERSHIPS & BRAND COLLABORATIONS"
        headline="YOUR BRAND AT THE CENTER OF THE CROWD."
        description="We connect forward-thinking brands, consumer labels, hospitality venues, and artists with Pune’s most engaged youth and festival audiences."
      />

      {/* Pillars */}
      <section className="bg-[#080808] py-16 sm:py-24 border-b border-[#242424]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COLLABORATION_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.05}>
                <div className="relative h-full min-h-[300px] overflow-hidden bg-[#151515] border border-[#242424] hover:border-[#E63946] transition-colors p-7 space-y-5 flex flex-col justify-between group">
                  {hasMediaAsset(pillar.image) && (
                    <img
                      src={pillar.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-55 transition-all duration-500 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-[#080808]/55" />

                  <div className="relative z-10 space-y-3">
                    <span className="inline-block font-mono text-xs tracking-[0.2em] text-[#E63946] bg-[#080808]/80 px-2 py-0.5 border border-[#242424]">
                      {pillar.number}
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#F5F2EC]">
                      {pillar.title}
                    </h2>
                    <p className="text-sm text-[#F5F2EC]/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="relative z-10 pt-4 border-t border-[#F5F2EC]/15 space-y-2">
                    {pillar.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-xs text-[#F5F2EC]/85">
                        <Check className="w-3.5 h-3.5 text-[#E63946] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Enquiry Form */}
      <section className="bg-[#151515] py-16 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#E63946]">
                  <Sparkles className="w-4 h-4" /> SPONSORSHIP DESK
                </div>
                <h2 className="font-display text-4xl sm:text-5xl uppercase tracking-tight text-[#F5F2EC] mt-2">
                  REQUEST A PARTNERSHIP DECK.
                </h2>
                <p className="text-sm sm:text-base text-[#858585] leading-relaxed mt-3">
                  Share your brand objectives, target audience, and preferred event vertical. We
                  tailor sponsorship and activation packages around measurable visibility.
                </p>
              </Reveal>

              <div className="border-t border-[#242424] pt-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#F5F2EC] mb-4">
                  INTEGRATION INVENTORY
                </p>
                <div className="flex flex-wrap gap-2">
                  {partnershipServices.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-[11px] uppercase tracking-wider bg-[#080808] border border-[#242424] px-3 py-1.5 text-[#858585]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#080808] border border-[#242424] p-6 sm:p-10">
              <ContactForm
                defaultInterest="Sponsorship"
                formContext="Partnership Enquiry"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
