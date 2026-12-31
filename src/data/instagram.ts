export interface InstagramMediaItem {
  id: string;
  type: 'image' | 'carousel' | 'video';
  permalink: string;
  date: string;
  title: string;
  tag: string;
  caption: string;
}

export interface MarqueeEvent {
  id: string;
  label: string;
  eventSlugs: string[];
  eyebrow: string;
  title: string;
  description: string;
  items: InstagramMediaItem[];
}

export const marqueeEvents: MarqueeEvent[] = [
  {
    id: 'music-festivals',
    label: 'MUSIC FESTIVALS',
    eventSlugs: ['live-concerts-and-artist-showcases'],
    eyebrow: 'LIVE CONCERTS & FESTIVALS',
    title: 'Music Festivals & Live Tours',
    description:
      'High-output open-air stages, headline artist tours, and crowd-packed festival productions across Pune.',
    items: [
      {
        id: 'mf-1',
        type: 'image',
        permalink: 'https://www.instagram.com/p/DcylO8PN6a3/',
        date: 'SEP 2026',
        title: 'Prem Chhe India Tour — Pune',
        tag: 'PHOTO · LIVE TOUR',
        caption: 'Bhadrankar live at Rika 20 Taproom, The Mills, Pune.',
      },
      {
        id: 'mf-2',
        type: 'image',
        permalink: 'https://www.instagram.com/p/DUk0rcxDQrU/',
        date: 'FEB 2026',
        title: 'Holi — Rangrezia 2.0',
        tag: 'PHOTO · FESTIVAL',
        caption: 'Open-air hilltop Holi festival at The Green Hill Resort, Pune.',
      },
      {
        id: 'mf-3',
        type: 'video',
        permalink: 'https://www.instagram.com/reel/DebfdENhXbO/',
        date: 'OCT 2026',
        title: 'Garba Jalsa 3.0 — Official Teaser',
        tag: 'REEL · FESTIVAL',
        caption: 'Navratri flagship festival at Rajyog Lawns, Bibwewadi, Pune.',
      },
    ],
  },
  {
    id: 'rangrezia-holi',
    label: 'RANGREZIA HOLI',
    eventSlugs: ['rangrezia-holi-celebration'],
    eyebrow: 'FLAGSHIP HOLI IP · 6,000+ MILESTONE',
    title: 'Rangrezia Holi Celebration',
    description:
      'Pune’s open-air hilltop Holi experience combining rain dance, pool zones, live dhol, organic colors, and DJ sets.',
    items: [
      {
        id: 'holi-1',
        type: 'image',
        permalink: 'https://www.instagram.com/p/DUk0rcxDQrU/',
        date: 'FEB 2026',
        title: 'Holi — Rangrezia 2.0',
        tag: 'PHOTO · HOLI',
        caption:
          'Open-air hilltop Holi celebration at The Green Hill Resort, Pune with pool & rain dance, live dhol, and DJ lineup.',
      },
    ],
  },
  {
    id: 'garba-jalsa',
    label: 'GARBA JALSA',
    eventSlugs: ['garba-jalsa'],
    eyebrow: 'ANNUAL NAVRATRI IP · 5,000+ MILESTONE',
    title: 'Garba Jalsa 3.0',
    description:
      'Signature Navratri nights at Rajyog Lawns, Bibwewadi, Pune featuring celebrity appearances, folk energy, and massive crowds.',
    items: [
      {
        id: 'gj-1',
        type: 'video',
        permalink: 'https://www.instagram.com/reel/DebfdENhXbO/',
        date: 'OCT 2026',
        title: 'Garba Jalsa 3.0 — Official Teaser',
        tag: 'REEL · GARBA JALSA',
        caption: 'Featuring Sorab Bedi & Shreya Kalra at Rajyog Lawns, Pune.',
      },
      {
        id: 'gj-2',
        type: 'video',
        permalink: 'https://www.instagram.com/reel/DeJ6wkLsaGl/',
        date: 'OCT 2026',
        title: 'Garba Jalsa 3.0 — Crowd Highlight',
        tag: 'REEL · CROWD',
        caption: 'High-energy crowd & dance moments from Garba Jalsa 3.0.',
      },
      {
        id: 'gj-3',
        type: 'video',
        permalink: 'https://www.instagram.com/reel/DebK1_tBPld/',
        date: 'OCT 2026',
        title: 'Celebrity Guest Reveal',
        tag: 'REEL · LINEUP',
        caption: 'Official celebrity guest announcement — Sorab Bedi & Shreya Kalra.',
      },
      {
        id: 'gj-4',
        type: 'video',
        permalink: 'https://www.instagram.com/reel/DetgyR3MeYu/',
        date: 'OCT 2026',
        title: 'Festive Vibes Recap',
        tag: 'REEL · RECAP',
        caption: 'Traditional attire & festive atmosphere at Garba Jalsa 3.0.',
      },
    ],
  },
  {
    id: 'campus-nights',
    label: 'CAMPUS NIGHTS',
    eventSlugs: ['freshers-events', 'college-and-campus-events'],
    eyebrow: 'YOUTH & COMMUNITY SERIES',
    title: 'Campus Nights & Coffee Raves',
    description:
      'High-octane student nights, run-and-rave mornings, and campus-led community drops across Pune.',
    items: [
      {
        id: 'cn-1',
        type: 'carousel',
        permalink: 'https://www.instagram.com/p/DW8lSqtjQEu/',
        date: 'APR 2026',
        title: 'House of Haze — Coffee Rave',
        tag: 'CAROUSEL · BVP',
        caption: 'Run first. Rave later. Ft. @yaanreal at It’s Street Coffee, BVP.',
      },
      {
        id: 'cn-2',
        type: 'carousel',
        permalink: 'https://www.instagram.com/p/DY4oZZzCHxT/',
        date: 'MAY 2026',
        title: 'Antidote Commune — Launch',
        tag: 'CAROUSEL · COMMUNITY',
        caption: 'Beyond the events, this is a community for music, art, and culture in Pune.',
      },
    ],
  },
  {
    id: 'sundowners',
    label: 'SUNDOWNERS',
    eventSlugs: ['aftersun-sundowners'],
    eyebrow: 'GOLDEN HOUR · ROOFTOP SERIES',
    title: 'Aftersun Sundowners',
    description:
      'Boutique golden-hour rooftop gatherings blending Afro-house grooves, disco mirror aesthetics, and sunset curation.',
    items: [
      {
        id: 'sd-1',
        type: 'carousel',
        permalink: 'https://www.instagram.com/p/Db-_gABDYPN/',
        date: 'AUG 2026',
        title: 'Aftersun Vol. 02 — Kona',
        tag: 'CAROUSEL · SUNDOWNER',
        caption: 'Kona – The Community Bar, Kothrud, Pune featuring disco mirror installations.',
      },
      {
        id: 'sd-2',
        type: 'carousel',
        permalink: 'https://www.instagram.com/p/DWBNxqUlBtB/',
        date: 'MAR 2026',
        title: 'Aftersun Vol. 01 — TIPSY',
        tag: 'CAROUSEL · AFRO HOUSE',
        caption: 'Afro House golden-hour edition at TIPSY – Bar, Beer, Eatery, Kothrud, Pune.',
      },
    ],
  },
  {
    id: 'brand-activations',
    label: 'BRAND ACTIVATIONS',
    eventSlugs: ['brand-activation-showcases'],
    eyebrow: 'SPONSORSHIPS & PARTNERS',
    title: 'Brand Activations & Partners',
    description:
      'Title sponsors, flea & food stalls, and integrated brand partnerships across Pune’s largest youth celebrations.',
    items: [
      {
        id: 'ba-1',
        type: 'image',
        permalink: 'https://www.instagram.com/p/Dd7bXptNkPE/',
        date: 'SEP 2026',
        title: 'Stalls & Sponsorship Inventory',
        tag: 'PHOTO · SPONSORSHIP',
        caption: 'Flea stalls, food stalls & sponsorship opportunities at Garba Jalsa 3.0.',
      },
      {
        id: 'ba-2',
        type: 'image',
        permalink: 'https://www.instagram.com/p/Dd-BweQNNOL/',
        date: 'OCT 2026',
        title: 'Branding Partner — Rupee Capitals',
        tag: 'PHOTO · PARTNER',
        caption: 'Official branding partner announcement for Garba Jalsa 3.0.',
      },
      {
        id: 'ba-3',
        type: 'image',
        permalink: 'https://www.instagram.com/p/Dd4nIoxNjjt/',
        date: 'SEP 2026',
        title: 'Travel Partner — Berlin Motors',
        tag: 'PHOTO · PARTNER',
        caption: 'Official travel partner spotlight for Garba Jalsa 3.0.',
      },
      {
        id: 'ba-4',
        type: 'image',
        permalink: 'https://www.instagram.com/p/Dd2O9k3t4GO/',
        date: 'SEP 2026',
        title: 'Banking Partner — AU Small Finance Bank',
        tag: 'PHOTO · PARTNER',
        caption: 'Official banking partner announcement for Garba Jalsa 3.0.',
      },
    ],
  },
  {
    id: 'antiprism',
    label: 'ANTIPRISM',
    eventSlugs: ['antidote-nightlife-experiences'],
    eyebrow: 'AFTER DARK · UNDERGROUND TECHNO',
    title: 'ANTIPRISM — Techno Bunker',
    description:
      'Raw underground techno experience taking over antiSOCIAL Pune, FC Rd with heavy basslines and laser production.',
    items: [
      {
        id: 'ap-1',
        type: 'image',
        permalink: 'https://www.instagram.com/p/DXtkPZlDEIN/',
        date: 'APR 2026',
        title: 'ANTIPRISM — Lineup Poster',
        tag: 'PHOTO · NIGHTLIFE',
        caption: 'Techno bunker takeover at antiSOCIAL Pune, FC Rd.',
      },
      {
        id: 'ap-2',
        type: 'carousel',
        permalink: 'https://www.instagram.com/p/DYCsCfqjQWQ/',
        date: 'MAY 2026',
        title: 'Know Your Artist — INTERMUSIK',
        tag: 'CAROUSEL · ARTIST',
        caption: 'DJ spotlight for Intermusik ahead of ANTIPRISM at antiSOCIAL Pune.',
      },
    ],
  },
  {
    id: 'pune-culture',
    label: 'PUNE CULTURE',
    eventSlugs: [],
    eyebrow: 'COMMUNITY & CREATIVE DROPS',
    title: 'Pune Culture & Commune',
    description:
      'Music, art, creative collaborations, and cultural moments connecting Pune’s youth community.',
    items: [
      {
        id: 'pc-1',
        type: 'carousel',
        permalink: 'https://www.instagram.com/p/DY4oZZzCHxT/',
        date: 'MAY 2026',
        title: 'Antidote Commune — Launch',
        tag: 'CAROUSEL · COMMUNE',
        caption: 'Beyond the events, this is a community for music, art, and culture in Pune.',
      },
      {
        id: 'pc-2',
        type: 'carousel',
        permalink: 'https://www.instagram.com/p/DW8lSqtjQEu/',
        date: 'APR 2026',
        title: 'House of Haze — Coffee Rave',
        tag: 'CAROUSEL · COMMUNITY',
        caption: 'Run first. Rave later. Community morning rave in Pune.',
      },
      {
        id: 'pc-3',
        type: 'image',
        permalink: 'https://www.instagram.com/p/DcylO8PN6a3/',
        date: 'SEP 2026',
        title: 'Prem Chhe India Tour — Pune',
        tag: 'PHOTO · LIVE TOUR',
        caption: 'Bhadrankar live at Rika 20 Taproom, The Mills, Pune.',
      },
    ],
  },
];

export function findMarqueeEventBySlug(slug: string): MarqueeEvent | undefined {
  return marqueeEvents.find((event) => event.eventSlugs.includes(slug));
}
