export interface InstagramMediaItem {
  id: string;
  type: 'image' | 'carousel' | 'video';
  permalink: string;
  date: string;
  title: string;
  tag: string;
  caption: string;
}

export const instagramMedia: InstagramMediaItem[] = [
  {
    id: 'ig-1',
    type: 'video',
    permalink: 'https://www.instagram.com/antidotentertainment/reel/DebfdENhXbO/',
    date: 'OCT 2026',
    title: 'Garba Jalsa 3.0 — Official Teaser',
    tag: 'REEL · GARBA JALSA',
    caption:
      'Garba Jalsa 3.0 at Rajyog Lawns, Bibwewadi, Pune featuring special appearances by Sorab Bedi and Shreya Kalra.',
  },
  {
    id: 'ig-2',
    type: 'image',
    permalink: 'https://www.instagram.com/antidotentertainment/p/DUk0rcxDQrU/',
    date: 'FEB 2026',
    title: 'Holi — Rangrezia 2.0',
    tag: 'PHOTO · HOLI',
    caption:
      'Open-air hilltop Holi celebration at The Green Hill Resort, Pune with pool & rain dance, live dhol, and DJ lineup.',
  },
  {
    id: 'ig-3',
    type: 'image',
    permalink: 'https://www.instagram.com/antidotentertainment/p/DXtkPZlDEIN/',
    date: 'APR 2026',
    title: 'ANTIPRISM — Techno Bunker',
    tag: 'PHOTO · NIGHTLIFE',
    caption:
      'Raw underground techno experience at antiSOCIAL Pune, FC Rd featuring heavy basslines, lasers, and curated selectors.',
  },
  {
    id: 'ig-4',
    type: 'carousel',
    permalink: 'https://www.instagram.com/antidotentertainment/p/Db-_gABDYPN/',
    date: 'AUG 2026',
    title: 'Aftersun Vol. 02 — Sundowner',
    tag: 'CAROUSEL · SUNDOWNER',
    caption:
      'Golden-hour sundowner edition at Kona – The Community Bar, Kothrud, Pune featuring disco mirror installations.',
  },
  {
    id: 'ig-5',
    type: 'carousel',
    permalink: 'https://www.instagram.com/antidotentertainment/p/DW8lSqtjQEu/',
    date: 'APR 2026',
    title: 'House of Haze — Coffee Rave',
    tag: 'CAROUSEL · COMMUNITY',
    caption:
      'Run first. Rave later. Morning fun run & coffee rave ft. @yaanreal at It’s Street Coffee, BVP, Pune.',
  },
  {
    id: 'ig-6',
    type: 'image',
    permalink: 'https://www.instagram.com/antidotentertainment/p/DcylO8PN6a3/',
    date: 'SEP 2026',
    title: 'Prem Chhe India Tour — Pune',
    tag: 'PHOTO · LIVE TOUR',
    caption:
      'Bhadrankar live at Rika 20 Taproom, The Mills, Pune — Gujarati culture meets Indian hip-hop.',
  },
];
