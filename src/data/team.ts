export interface StrengthItem {
  number: string;
  title: string;
  description: string;
}

export const whyAntidoteItems: StrengthItem[] = [
  {
    number: '01',
    title: 'Creative Event Concepts',
    description:
      'Original festival IPs, sharp visual themes, and cultural storytelling designed to stand out in a crowded city calendar.',
  },
  {
    number: '02',
    title: 'End-to-End Event Management',
    description:
      'From initial moodboard and venue acquisition to stage engineering, permissions, ticketing flow, and post-event wrap.',
  },
  {
    number: '03',
    title: 'Strong Campus Network',
    description:
      'Direct reach across Pune colleges through active student promoters, cultural societies, and campus ambassador squads.',
  },
  {
    number: '04',
    title: 'Brand & Sponsorship Integration',
    description:
      'High-recall brand moments woven organically into stages, VIP lounges, sampling zones, and digital event content.',
  },
  {
    number: '05',
    title: 'Artist & Influencer Collaborations',
    description:
      'Curated DJs, live acts, hosts, and Pune’s top creators driving genuine pre-event hype and on-site energy.',
  },
  {
    number: '06',
    title: 'Professional On-Ground Execution',
    description:
      'Disciplined show-calling, crowd management, hospitality, and contingency planning when thousands are in the venue.',
  },
];

export const partnershipServices: string[] = [
  'Title Sponsorship',
  'Associate Sponsorship',
  'Brand Activations',
  'Product Launches',
  'Campus Promotions',
  'Influencer Marketing',
  'Digital Campaigns',
  'On-Ground Branding',
];

export interface RoleOpportunity {
  id: string;
  title: string;
  tag: string;
  summary: string;
  perks: string[];
}

export const teamRoles: RoleOpportunity[] = [
  {
    id: 'campus-ambassador',
    title: 'Campus Ambassadors',
    tag: 'CAMPUS NETWORK',
    summary:
      'Represent Antidote Entertainment inside your college, lead student outreach, and unlock exclusive access to our flagship festivals.',
    perks: ['VIP event passes & backstage access', 'Performance incentives & leadership certificate', 'Direct networking with artists & brand teams'],
  },
  {
    id: 'event-promoters',
    title: 'Male & Female Event Promoters',
    tag: 'ON-GROUND & CROWD OPS',
    summary:
      'Drive crowd energy, manage curated guestlists, and represent the brand across Pune’s hottest nightlife and festival venues.',
    perks: ['Commission & milestone rewards', 'Priority entry & hospitality perks', 'Hands-on experience in live event hype'],
  },
  {
    id: 'social-promoters',
    title: 'Social Media Promoters',
    tag: 'DIGITAL AMPLIFICATION',
    summary:
      'Amplify event drops, lineup reveals, and viral reels across Instagram and campus WhatsApp communities.',
    perks: ['Early access to campaign assets', 'Creator collabs & shoutouts', 'Growth inside Pune’s entertainment media circuit'],
  },
  {
    id: 'on-ground-marketing',
    title: 'On-Ground Marketing Team',
    tag: 'EXPERIENTIAL & OPS',
    summary:
      'Execute guerrilla activations, campus pop-ups, sponsor stall coordination, and live show-day hospitality.',
    perks: ['Real-world festival operations mastery', 'Brand activation execution experience', 'Event-day crew allowances'],
  },
  {
    id: 'pr-marketing',
    title: 'PR and Marketing Team',
    tag: 'PARTNERSHIPS & STRATEGY',
    summary:
      'Coordinate influencer hosting, media partnerships, sponsorship outreach, and launch timelines.',
    perks: ['Work directly with agency founders & brand managers', 'Portfolio of high-footfall city campaigns', 'Long-term leadership growth'],
  },
  {
    id: 'creative-team',
    title: 'Creative Team',
    tag: 'DESIGN, PHOTO & REELS',
    summary:
      'Shoot high-energy reels, design bold event posters, edit aftermovies, and shape the visual language of Antidote.',
    perks: ['Media pit access at major shows', 'Creative freedom on festival & club IPs', 'Credit across official @antidotentertainment drops'],
  },
];

export const timelineMilestones = [
  {
    phase: 'PHASE 01',
    title: 'The Spark & Campus Roots',
    description:
      'Started with a vision to elevate youth entertainment in Pune—building tight-knit campus networks and high-energy student nights.',
  },
  {
    phase: 'PHASE 02',
    title: 'Flagship Cultural IPs',
    description:
      'Launched large-scale cultural productions including Rangrezia Holi Celebration (6,000+ attendees milestone) and Garba Jalsa (5,000+ attendees milestone).',
  },
  {
    phase: 'PHASE 03',
    title: 'Nightlife, Sundowners & Brand Collabs',
    description:
      'Expanded into distinct nightlife and lifestyle experiences—Aftersun, SNKRHOOD, House of Haze, corporate showcases, and integrated brand activations.',
  },
  {
    phase: 'PHASE 04',
    title: 'What’s Next — Culture at Scale',
    description:
      'Pushing forward with upcoming concepts like ANTIPRISM, multi-campus festivals, and deeper brand-to-Gen-Z partnerships across Maharashtra.',
  },
];
