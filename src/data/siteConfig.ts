export interface StatItem {
  id: string;
  target: number | null;
  suffix: string;
  displayText?: string;
  label: string;
  note: string;
}

export const siteConfig = {
  brandName: 'ANTIDOTE ENTERTAINMENT',
  shortName: 'ANTIDOTE',
  tagline: 'WE CREATE CULTURE.',
  siteUrl: 'https://antidotewebsite.vercel.app',
  city: 'Pune, Maharashtra, India',
  instagramUrl: 'https://www.instagram.com/antidotentertainment/',
  instagramHandle: '@antidotentertainment',

  contact: {
    email: 'antidotentertainment@gmail.com',
    phone: '+91 96040 19876',
    whatsappUrl:
      'https://wa.me/919604019876?text=Hi%20Antidote%20Entertainment%2C%20I%27d%20like%20to%20enquire%20about%20an%20event.',
    whatsappCommunityUrl: 'https://wa.me/919604019876',
    officeHours: 'Mon – Sat · 11:00 AM – 8:00 PM IST',
    addressLine: 'Pune, Maharashtra, India',
  },

  /** Contact and team application submissions use Vercel API routes (Supabase + Resend). */
  formBackend: {
    endpointUrl: '/api/apply',
    contactEndpointUrl: '/api/contact',
    applyEndpointUrl: '/api/apply',
    providerLabel: 'Vercel API (Supabase + Resend)',
  },

  media: {
    logoSrc: '/media-assets/logos/antidote-logo.png',
    logoWhiteSrc: '/media-assets/logos/antidote-logo-white.png',
    markSrc: '/media-assets/logos/antidote-mark.png',
    markWhiteSrc: '/media-assets/logos/antidote-mark-white.png',
    heroVideoSrc: '/media-assets/hero/hero-reel.mp4',
    heroPosterSrc: '/media-assets/hero/hero-poster.webp',
    introCollage: [
      {
        src: '/media-assets/hero/intro-1.webp',
        label: 'Mainstage Crowd & Lighting',
        hint: 'public/media-assets/hero/intro-1.webp',
      },
      {
        src: '/media-assets/hero/intro-2.webp',
        label: 'DJ Console & Production',
        hint: 'public/media-assets/hero/intro-2.webp',
      },
      {
        src: '/media-assets/hero/intro-3.webp',
        label: 'Festival & Cultural Energy',
        hint: 'public/media-assets/hero/intro-3.webp',
      },
    ],
  },

  /**
   * Portfolio achievement counters.
   * Note: Attendance counts represent individual flagship event milestones, not unique combined attendees.
   */
  stats: [
    {
      id: 'experience',
      target: 3,
      suffix: '+',
      label: 'Years of Experience',
      note: 'Pune live events & youth culture',
    },
    {
      id: 'holi',
      target: 6000,
      suffix: '+',
      label: 'Holi Event Attendees',
      note: 'Flagship Holi production milestone',
    },
    {
      id: 'garba',
      target: 5000,
      suffix: '+',
      label: 'Garba Event Attendees',
      note: 'Flagship Garba production milestone',
    },
    {
      id: 'productions',
      target: null,
      suffix: '',
      displayText: 'Multiple',
      label: 'Successful Event Productions',
      note: 'Festivals, campus, nightlife & brand IPs',
    },
  ] as StatItem[],

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Experiences', path: '/experiences' },
    { label: 'Our Work', path: '/work' },
    { label: 'Partnerships', path: '/partnerships' },
    { label: 'Join Our Team', path: '/join' },
    { label: 'Contact', path: '/#contact' },
  ],
};
