export interface InstagramMediaItem {
  id: string;
  type: 'image' | 'video';
  aspect: 'portrait' | 'landscape' | 'square';
  src: string;
  poster?: string;
  hint: string;
  title: string;
  tag: string;
  caption: string;
}

export const instagramMedia: InstagramMediaItem[] = [
  {
    id: 'ig-1',
    type: 'video',
    aspect: 'portrait',
    src: '/media-assets/instagram/ig-01.mp4',
    poster: '/media-assets/instagram/ig-01.webp',
    hint: 'public/media-assets/instagram/ig-01.mp4',
    title: 'Garba Jalsa — Crowd Energy Reel',
    tag: 'REEL · GARBA JALSA',
    caption: 'High-energy crowd moments from Garba Jalsa in Pune.',
  },
  {
    id: 'ig-2',
    type: 'image',
    aspect: 'landscape',
    src: '/media-assets/instagram/ig-02.webp',
    hint: 'public/media-assets/instagram/ig-02.webp',
    title: 'Rangrezia Holi Mainstage',
    tag: 'PHOTO · HOLI',
    caption: 'Open-air mainstage atmosphere from Rangrezia Holi Celebration.',
  },
  {
    id: 'ig-3',
    type: 'video',
    aspect: 'portrait',
    src: '/media-assets/instagram/ig-03.mp4',
    poster: '/media-assets/instagram/ig-03.webp',
    hint: 'public/media-assets/instagram/ig-03.mp4',
    title: 'ANTIPRISM Teaser Visual',
    tag: 'REEL · UPCOMING',
    caption: 'Teaser visual for the upcoming ANTIPRISM drop.',
  },
  {
    id: 'ig-4',
    type: 'image',
    aspect: 'square',
    src: '/media-assets/instagram/ig-04.webp',
    hint: 'public/media-assets/instagram/ig-04.webp',
    title: 'Aftersun Sundowner Session',
    tag: 'PHOTO · SUNDOWNER',
    caption: 'Golden-hour grooves from our rooftop sundowner series.',
  },
  {
    id: 'ig-5',
    type: 'image',
    aspect: 'portrait',
    src: '/media-assets/instagram/ig-05.webp',
    hint: 'public/media-assets/instagram/ig-05.webp',
    title: 'Campus Freshers Spotlight',
    tag: 'PHOTO · CAMPUS',
    caption: 'Spotlight moments from Pune college freshers nights.',
  },
  {
    id: 'ig-6',
    type: 'video',
    aspect: 'landscape',
    src: '/media-assets/instagram/ig-06.mp4',
    poster: '/media-assets/instagram/ig-06.webp',
    hint: 'public/media-assets/instagram/ig-06.mp4',
    title: 'SNKRHOOD & Nightlife Aftermovie',
    tag: 'REEL · NIGHTLIFE',
    caption: 'Late-night takeover energy across Pune nightlife venues.',
  },
];
