import type { MediaArtVariant } from '../components/MediaFrame';

export type EventFilterCategory =
  | 'All'
  | 'Festivals'
  | 'Concerts'
  | 'College Events'
  | 'Nightlife'
  | 'Brand Activations';

export interface EventProject {
  slug: string;
  name: string;
  category: Exclude<EventFilterCategory, 'All'>;
  categoryDisplay: string;
  year: string;
  milestoneTag: string;
  variant: MediaArtVariant;
  shortDesc: string;
  coverImage: string;
  coverHint: string;
  videoUrl?: string;
  videoHint?: string;
  gallery: {
    src: string;
    caption: string;
    hint: string;
  }[];
  /**
   * Editable case-study specs — replace TBD fields with verified details in src/data/events.ts.
   */
  details: {
    date: string;
    venue: string;
    attendance: string;
    artists: string;
    sponsors: string;
  };
  story: {
    concept: string;
    execution: string;
    outcome: string;
  };
  highlights: string[];
}

export const eventProjects: EventProject[] = [
  {
    slug: 'rangrezia-holi-celebration',
    name: 'Rangrezia Holi Celebration',
    category: 'Festivals',
    categoryDisplay: 'Holi Cultural Festival',
    year: 'FLAGSHIP IP',
    milestoneTag: '6,000+ Attendees Milestone',
    variant: 'holi',
    shortDesc:
      'Pune’s high-energy open-air Holi festival IP uniting organic colors, mainstage DJ sets, rain dance zones, and massive youth crowds.',
    coverImage: '/media-assets/events/rangrezia/cover.webp',
    coverHint: 'public/media-assets/events/rangrezia/cover.webp',
    videoUrl: '/media-assets/events/rangrezia/highlight.mp4',
    videoHint: 'public/media-assets/events/rangrezia/highlight.mp4',
    gallery: [
      {
        src: '/media-assets/events/rangrezia/gallery-1.webp',
        caption: 'Mainstage crowd & festival production',
        hint: 'public/media-assets/events/rangrezia/gallery-1.webp',
      },
      {
        src: '/media-assets/events/rangrezia/gallery-2.webp',
        caption: 'Artist console & brand activation zones',
        hint: 'public/media-assets/events/rangrezia/gallery-2.webp',
      },
    ],
    details: {
      date: 'TBD — Edit in src/data/events.ts',
      venue: 'Pune, Maharashtra (Add Venue)',
      attendance: '6,000+ Flagship Holi Milestone',
      artists: 'TBD — Add DJ & Artist Lineup',
      sponsors: 'TBD — Add Official Sponsors',
    },
    story: {
      concept:
        'Designed to transform traditional daytime Holi celebrations in Pune into a full-scale music festival atmosphere with curated sound, visual staging, and brand experiences.',
      execution:
        'Managed end-to-end lawn production, high-output DJ staging, crowd entry lanes, safety protocols, F&B coordination, and campus-wide promotional drives.',
      outcome:
        'Established Rangrezia as a flagship annual Holi IP for Antidote Entertainment with 6,000+ festival attendees across flagship production.',
    },
    highlights: [
      'Large-format mainstage audio & festival lighting',
      'Dedicated sponsor activation & F&B experience zones',
      'High-impact campus & influencer reel rollout',
    ],
  },
  {
    slug: 'garba-jalsa',
    name: 'Garba Jalsa',
    category: 'Festivals',
    categoryDisplay: 'Garba & Cultural Festival',
    year: 'ANNUAL EDITION',
    milestoneTag: '5,000+ Attendees Milestone',
    variant: 'garba',
    shortDesc:
      'A signature Navratri celebration blending traditional Garba rhythms, live folk energy, and large-scale venue production across Pune.',
    coverImage: '/media-assets/events/garba-jalsa/cover.webp',
    coverHint: 'public/media-assets/events/garba-jalsa/cover.webp',
    videoUrl: '/media-assets/events/garba-jalsa/highlight.mp4',
    videoHint: 'public/media-assets/events/garba-jalsa/highlight.mp4',
    gallery: [
      {
        src: '/media-assets/events/garba-jalsa/gallery-1.webp',
        caption: 'Garba circles & festive lighting',
        hint: 'public/media-assets/events/garba-jalsa/gallery-1.webp',
      },
      {
        src: '/media-assets/events/garba-jalsa/gallery-2.webp',
        caption: 'Stage performances & cultural energy',
        hint: 'public/media-assets/events/garba-jalsa/gallery-2.webp',
      },
    ],
    details: {
      date: 'TBD — Edit in src/data/events.ts',
      venue: 'Pune, Maharashtra (Add Venue)',
      attendance: '5,000+ Flagship Garba Milestone',
      artists: 'TBD — Add Folk / Dhol / DJ Lineup',
      sponsors: 'TBD — Add Official Sponsors',
    },
    story: {
      concept:
        'Built to celebrate Navratri at scale—pairing authentic cultural Garba traditions with modern production values that appeal to Pune’s youth and families alike.',
      execution:
        'Orchestrated venue layout, traditional decor arches, balanced sound coverage, emcee/anchor engagement, sponsor booths, and high-volume entry management.',
      outcome:
        'Grew across editions (including Garba Jalsa 3.0), drawing 5,000+ attendees at flagship Garba production and strong local creator collaborations.',
    },
    highlights: [
      'Multi-edition recurring Pune Navratri flagship IP',
      'Seamless crowd circulation and festive staging',
      'Brand sponsorship & creator-led digital amplification',
    ],
  },
  {
    slug: 'freshers-events',
    name: 'Freshers Events',
    category: 'College Events',
    categoryDisplay: 'College & Freshers Experiences',
    year: 'CAMPUS SERIES',
    milestoneTag: 'Pune College Network',
    variant: 'campus',
    shortDesc:
      'High-octane welcome nights and themed freshers parties crafted for Pune’s vibrant college student community.',
    coverImage: '/media-assets/events/freshers/cover.webp',
    coverHint: 'public/media-assets/events/freshers/cover.webp',
    gallery: [
      {
        src: '/media-assets/events/freshers/gallery-1.webp',
        caption: 'Freshers dancefloor & DJ set',
        hint: 'public/media-assets/events/freshers/gallery-1.webp',
      },
      {
        src: '/media-assets/events/freshers/gallery-2.webp',
        caption: 'Student crowd & spotlight moments',
        hint: 'public/media-assets/events/freshers/gallery-2.webp',
      },
    ],
    details: {
      date: 'TBD — Edit in src/data/events.ts',
      venue: 'Pune Venues & Partner Campuses',
      attendance: 'TBD — Add Verified Attendance',
      artists: 'TBD — Add DJs / Emcees',
      sponsors: 'TBD — Add Youth Brand Partners',
    },
    story: {
      concept:
        'Giving incoming college batches an unforgettable first night in Pune—moving beyond standard banquet setups into curated club-grade entertainment.',
      execution:
        'Mobilized campus promoters, designed custom themes and title awards, managed guestlists, and executed lighting, DJ programming, and photo-op spaces.',
      outcome:
        'Strengthened Antidote Entertainment’s direct connection across Pune’s student ecosystem and campus ambassador network.',
    },
    highlights: [
      'Strong Pune campus mobilization & ambassador network',
      'Curated themes, titles & student-first programming',
      'Fast-paced social recaps driving peer-to-peer buzz',
    ],
  },
  {
    slug: 'antidote-nightlife-experiences',
    name: 'Antidote Nightlife Experiences',
    category: 'Nightlife',
    categoryDisplay: 'Nightlife & Club IPs',
    year: 'AFTER DARK',
    milestoneTag: 'ANTIPRISM Soon · SNKRHOOD · HOH',
    variant: 'nightlife',
    shortDesc:
      'After-dark club nights, themed editions (Halloween, Diwali, SNKRHOOD, HOH & upcoming ANTIPRISM), and curated DJ showcases.',
    coverImage: '/media-assets/events/nightlife/cover.webp',
    coverHint: 'public/media-assets/events/nightlife/cover.webp',
    gallery: [
      {
        src: '/media-assets/events/nightlife/gallery-1.webp',
        caption: 'Late-night lighting & club atmosphere',
        hint: 'public/media-assets/events/nightlife/gallery-1.webp',
      },
      {
        src: '/media-assets/events/nightlife/gallery-2.webp',
        caption: 'Sundowner to after-hours transitions',
        hint: 'public/media-assets/events/nightlife/gallery-2.webp',
      },
    ],
    details: {
      date: 'TBD — Edit in src/data/events.ts',
      venue: 'Partner Nightlife Venues, Pune',
      attendance: 'TBD — Add Verified Attendance',
      artists: 'TBD — Add Featured DJs & Acts',
      sponsors: 'TBD — Add Lifestyle Partners',
    },
    story: {
      concept:
        'Creating distinct nightlife sub-brands—from sunlit rooftop grooves to dark, moody club concepts—each with its own visual and sonic identity.',
      execution:
        'Curated DJ lineups, visual direction, VIP hospitality, promoter outreach, and tight door coordination with top Pune nightlife venues.',
      outcome:
        'Built an unmistakable after-dark reputation across Pune’s young professionals, creators, and music enthusiasts.',
    },
    highlights: [
      'Distinct concept IPs tailored to electronic, hip-hop & commercial crowds',
      'Custom flyer art, teasers & creator guestlists',
      'Upcoming IP in the pipeline: ANTIPRISM',
    ],
  },
  {
    slug: 'college-and-campus-events',
    name: 'College and Campus Events',
    category: 'College Events',
    categoryDisplay: 'Campus Festivals & Activations',
    year: 'CAMPUS IP',
    milestoneTag: 'End-to-End Campus Ops',
    variant: 'campus',
    shortDesc:
      'End-to-end campus festival production, concert nights, and on-ground student engagement activations across Pune institutions.',
    coverImage: '/media-assets/events/campus/cover.webp',
    coverHint: 'public/media-assets/events/campus/cover.webp',
    gallery: [
      {
        src: '/media-assets/events/campus/gallery-1.webp',
        caption: 'Campus stage & student crowd',
        hint: 'public/media-assets/events/campus/gallery-1.webp',
      },
      {
        src: '/media-assets/events/campus/gallery-2.webp',
        caption: 'On-ground brand engagement stall',
        hint: 'public/media-assets/events/campus/gallery-2.webp',
      },
    ],
    details: {
      date: 'TBD — Edit in src/data/events.ts',
      venue: 'College Campuses, Pune',
      attendance: 'TBD — Add Verified Footfall',
      artists: 'TBD — Add Performers / Speakers',
      sponsors: 'TBD — Add Campus Sponsors',
    },
    story: {
      concept:
        'Partnering with student councils and institutional committees to elevate college festivals with professional staging and sponsor value.',
      execution:
        'Bridged student vision with commercial production—handling stage logistics, artist management, sponsor booth integration, and campus PR teams.',
      outcome:
        'Delivered reliable, high-energy campus productions while connecting partner brands directly with Gen Z audiences.',
    },
    highlights: [
      'Turnkey production support for student committees',
      'Integrated sponsor booths & product sampling',
      'Reliable on-ground safety, sound & schedule discipline',
    ],
  },
  {
    slug: 'aftersun-sundowners',
    name: 'Aftersun & Rooftop Sundowners',
    category: 'Nightlife',
    categoryDisplay: 'Rooftop & Sundowner Series',
    year: 'GOLDEN HOUR',
    milestoneTag: 'Aftersun · KIKI Sundowner',
    variant: 'sundowner',
    shortDesc:
      'Curated golden-hour rooftop gatherings blending afro-house, melodic grooves, boutique hospitality, and sunset production.',
    coverImage: '/media-assets/events/aftersun/cover.webp',
    coverHint: 'public/media-assets/events/aftersun/cover.webp',
    gallery: [
      {
        src: '/media-assets/experiences/sundowner.webp',
        caption: 'Golden-hour rooftop deck & DJ booth',
        hint: 'public/media-assets/experiences/sundowner.webp',
      },
    ],
    details: {
      date: 'TBD — Edit in src/data/events.ts',
      venue: 'Rooftop & Poolside Venues, Pune',
      attendance: 'TBD — Add Verified Attendance',
      artists: 'TBD — Add Sundowner Selectors',
      sponsors: 'TBD — Add Lifestyle Partners',
    },
    story: {
      concept:
        'Capturing the transition from late afternoon warmth into night—crafted for music lovers who value atmosphere, curation, and open-air views.',
      execution:
        'Produced bespoke DJ booth setups, aesthetic lounge styling, curated guestlists, and golden-hour content capture.',
      outcome:
        'Established a sought-after sundowner format across Pune’s lifestyle and creator circuit.',
    },
    highlights: [
      'Intimate open-air & rooftop curation',
      'Melodic, afro-house & progressive soundtracks',
      'Creator & hospitality brand alignment',
    ],
  },
  {
    slug: 'brand-activation-showcases',
    name: 'Experiential Brand Collaborations',
    category: 'Brand Activations',
    categoryDisplay: 'Brand Activations & Launches',
    year: 'BRAND PARTNERS',
    milestoneTag: 'Sponsorships & Pop-Ups',
    variant: 'activation',
    shortDesc:
      'Custom on-ground activations, product showcases, and creator-amplified touchpoints embedded within high-footfall live events.',
    coverImage: '/media-assets/experiences/activations.webp',
    coverHint: 'public/media-assets/experiences/activations.webp',
    gallery: [
      {
        src: '/media-assets/experiences/activations.webp',
        caption: 'Brand activation zone & audience interaction',
        hint: 'public/media-assets/experiences/activations.webp',
      },
    ],
    details: {
      date: 'TBD — Edit in src/data/events.ts',
      venue: 'Pune Festivals & Campus Locations',
      attendance: 'TBD — Add Verified Reach / Footfall',
      artists: 'TBD — Add Creators / Hosts',
      sponsors: 'TBD — Add Partner Brand Name',
    },
    story: {
      concept:
        'Helping lifestyle, F&B, fashion, and tech brands become part of the celebration rather than just a logo on a backdrop.',
      execution:
        'Designed interactive engagement mechanics, branded lounge spaces, sampling teams, and short-form video capture inside live festival crowds.',
      outcome:
        'Delivered memorable consumer touchpoints backed by organic social sharing from attendees and creators.',
    },
    highlights: [
      'High-visibility title & associate sponsor integrations',
      'Interactive booths, sampling & digital reel amplification',
      'Direct access to Pune’s Gen Z and young-professional demographic',
    ],
  },
  {
    slug: 'live-concerts-and-artist-showcases',
    name: 'Live Concerts & Artist Showcases',
    category: 'Concerts',
    categoryDisplay: 'Concerts & Live Stages',
    year: 'LIVE STAGE',
    milestoneTag: 'Full Production & Sound',
    variant: 'festival',
    shortDesc:
      'Full-scale concert production, headline artist showcases, and audio-visual stage experiences engineered for Pune live music audiences.',
    coverImage: '/media-assets/experiences/festivals.webp',
    coverHint: 'public/media-assets/experiences/festivals.webp',
    gallery: [
      {
        src: '/media-assets/experiences/festivals.webp',
        caption: 'Concert mainstage lighting & audio rig',
        hint: 'public/media-assets/experiences/festivals.webp',
      },
    ],
    details: {
      date: 'TBD — Edit in src/data/events.ts',
      venue: 'Pune Concert Grounds & Auditoriums',
      attendance: 'TBD — Add Verified Attendance',
      artists: 'TBD — Add Headlining Artists',
      sponsors: 'TBD — Add Event Sponsors',
    },
    story: {
      concept:
        'Building concert environments where artist performance, stage acoustics, lighting choreography, and crowd energy lock together seamlessly.',
      execution:
        'Managed artist technical riders, stage rigging, sound checks, ticketing gates, backstage hospitality, and live show-calling.',
      outcome:
        'Delivered high-impact live concert experiences reinforcing Antidote Entertainment’s reputation for disciplined production.',
    },
    highlights: [
      'Concert-grade sound & lighting architecture',
      'Artist hospitality, rider fulfillment & stage management',
      'Seamless ticketing & crowd flow control',
    ],
  },
];

export const filterCategories: EventFilterCategory[] = [
  'All',
  'Festivals',
  'Concerts',
  'College Events',
  'Nightlife',
  'Brand Activations',
];
