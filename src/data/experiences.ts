import type { MediaArtVariant } from '../components/MediaFrame';

export interface ExperienceCategory {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  placeholderHint: string;
  variant: MediaArtVariant;
  inquiryInterest: string;
  gridSpan: string;
  deliverables: string[];
}

export const experienceCategories: ExperienceCategory[] = [
  {
    id: 'music-festivals',
    slug: 'music-festivals-and-concerts',
    number: '01',
    title: 'Music Festivals & Concerts',
    shortDesc: 'Large-format live stages, headline artist bookings, and high-voltage sound & lighting architecture.',
    fullDesc:
      'From multi-artist lineups to headline electronic and live music nights across Pune, we engineer stage design, acoustics, crowd flow, ticketing synergy, and end-to-end show calling.',
    image: '/media-assets/experiences/festivals.webp',
    placeholderHint: 'public/media-assets/experiences/festivals.webp',
    variant: 'festival',
    inquiryInterest: 'Event Management',
    gridSpan: 'md:col-span-7 md:row-span-2',
    deliverables: [
      'Stage, trussing, LED wall & kinetic lighting production',
      'Artist & DJ curation, hospitality, and technical riders',
      'Box office, wrist-band access control & security ops',
      'Pre-event hype reels and city-wide PR rollouts',
    ],
  },
  {
    id: 'holi-celebrations',
    slug: 'holi-celebrations',
    number: '02',
    title: 'Holi Celebrations',
    shortDesc: 'High-capacity open-air color festivals built for thousands of festival-goers.',
    fullDesc:
      'Home to Rangrezia Holi Celebration—combining organic color zones, rain-dance rigs, dhol ensembles, high-SPL DJ stages, F&B villages, and sponsor activation zones.',
    image: '/media-assets/experiences/holi.webp',
    placeholderHint: 'public/media-assets/experiences/holi.webp',
    variant: 'holi',
    inquiryInterest: 'Event Management',
    gridSpan: 'md:col-span-5',
    deliverables: [
      'Large-scale lawn/venue transformation & safety barricading',
      'Rain dance, CO2 cannons & non-toxic color logistics',
      'VIP cabana zones, F&B stalls & beverage partner stalls',
      'Campus & influencer squad mobilization',
    ],
  },
  {
    id: 'garba-cultural',
    slug: 'garba-and-cultural-festivals',
    number: '03',
    title: 'Garba & Cultural Festivals',
    shortDesc: 'Traditional Navratri energy elevated with modern sound, lighting, and crowd management.',
    fullDesc:
      'Flagship cultural IPs like Garba Jalsa and Garba Raas that honor festive tradition while delivering festival-grade audio, curated dholi/live folk sets, and seamless entry for 5,000+ attendees.',
    image: '/media-assets/experiences/garba.webp',
    placeholderHint: 'public/media-assets/experiences/garba.webp',
    variant: 'garba',
    inquiryInterest: 'Event Management',
    gridSpan: 'md:col-span-5',
    deliverables: [
      'Live folk ensembles, traditional dhol & curated DJ fusion',
      'Festive entrance arches, photo-op installations & decor',
      'Sponsor pavilions & on-ground audience engagement',
      'High-throughput entry lanes & family-friendly safety',
    ],
  },
  {
    id: 'college-festivals',
    slug: 'college-festivals-and-freshers',
    number: '04',
    title: 'College Festivals & Freshers',
    shortDesc: 'Campus-wide cultural fests, freshers nights, and youth-first entertainment.',
    fullDesc:
      'Backed by a deep Pune campus network, we produce memorable freshers parties, annual college fests, and inter-campus nights that students talk about all semester.',
    image: '/media-assets/experiences/college.webp',
    placeholderHint: 'public/media-assets/experiences/college.webp',
    variant: 'campus',
    inquiryInterest: 'College Events',
    gridSpan: 'md:col-span-4',
    deliverables: [
      'Concept & theme direction tailored for Gen Z campuses',
      'Campus ambassador network & student ticket drives',
      'Interactive games, emcees, crowns & spotlight moments',
      'Youth brand sampling & campus sponsorship decks',
    ],
  },
  {
    id: 'sundowner',
    slug: 'rooftop-and-sundowner-experiences',
    number: '05',
    title: 'Rooftop & Sundowner Experiences',
    shortDesc: 'Golden-hour groove sessions, melodic house, and curated hospitality spaces.',
    fullDesc:
      'Inspired by IPs like Aftersun and KIKI Sundowner—intimate yet electric daytime-to-dusk gatherings pairing sunset backdrops with afro-house, melodic techno, and craft hospitality.',
    image: '/media-assets/experiences/sundowner.webp',
    placeholderHint: 'public/media-assets/experiences/sundowner.webp',
    variant: 'sundowner',
    inquiryInterest: 'Event Management',
    gridSpan: 'md:col-span-4',
    deliverables: [
      'Rooftop, poolside & boutique outdoor venue curation',
      'Curated sundowner DJ programming & warm-up flow',
      'Aesthetic lounges, floral/minimalist visual styling',
      'Guestlist curation & creator/influencer hosting',
    ],
  },
  {
    id: 'nightlife',
    slug: 'nightlife-and-theme-parties',
    number: '06',
    title: 'Nightlife & Theme Parties',
    shortDesc: 'After-dark club takeovers, Halloween/Diwali specials, and hip-hop/electronic IPs.',
    fullDesc:
      'From dark underground concepts like ANTIPRISM and HOH to sneaker-culture takeovers like SNKRHOOD, we craft unmistakable late-night atmospheres with sharp visual identity.',
    image: '/media-assets/experiences/nightlife.webp',
    placeholderHint: 'public/media-assets/experiences/nightlife.webp',
    variant: 'nightlife',
    inquiryInterest: 'Event Management',
    gridSpan: 'md:col-span-4',
    deliverables: [
      'Full club takeover branding & custom visual projections',
      'Theme styling (Halloween, Diwali, Sneaker, Techno)',
      'VIP table service coordination & guestlist ops',
      'Aftermovie reels & high-energy social recaps',
    ],
  },
  {
    id: 'corporate-events',
    slug: 'corporate-events',
    number: '07',
    title: 'Corporate Events',
    shortDesc: 'Annual offsites, milestone galas, and high-energy team celebrations.',
    fullDesc:
      'We bring agency-level polish and festival-level engagement to corporate gatherings—turning standard townhalls, milestone nights, and awards into unforgettable experiences.',
    image: '/media-assets/experiences/corporate.webp',
    placeholderHint: 'public/media-assets/experiences/corporate.webp',
    variant: 'corporate',
    inquiryInterest: 'Event Management',
    gridSpan: 'md:col-span-6',
    deliverables: [
      'End-to-end venue scouting, staging & AV management',
      'Keynote production, emcees & live entertainment acts',
      'Hospitality, guest logistics & branded collateral',
      'Clean run-of-show execution & vendor coordination',
    ],
  },
  {
    id: 'brand-activations',
    slug: 'brand-activations',
    number: '08',
    title: 'Brand Activations',
    shortDesc: 'Immersive experiential marketing that puts your brand inside live youth culture.',
    fullDesc:
      'Instead of passive banners, we build interactive booths, product sampling journeys, pop-up experiences, and creator-amplified moments that drive authentic recall across Pune.',
    image: '/media-assets/experiences/activations.webp',
    placeholderHint: 'public/media-assets/experiences/activations.webp',
    variant: 'activation',
    inquiryInterest: 'Brand Collaboration',
    gridSpan: 'md:col-span-6',
    deliverables: [
      'Custom experiential booths & interactive brand zones',
      'Product launches inside high-footfall festival crowds',
      'Integrated digital reels & influencer seeding',
      'Post-event visibility & engagement reporting',
    ],
  },
];
