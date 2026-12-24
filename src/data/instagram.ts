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
    caption: 'Upload your Garba Jalsa recap reel from @antidotentertainment.',
  },
  {
    id: 'ig-2',
    type: 'image',
    aspect: 'landscape',
    src: '/media-assets/instagram/ig-02.webp',
    hint: 'public/media-assets/instagram/ig-02.webp',
    title: 'Rangrezia Holi Mainstage',
    tag: 'PHOTO · HOLI',
    caption: 'Upload your Rangrezia Holi celebration mainstage photograph.',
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
    caption: 'Upload your ANTIPRISM / nightlife teaser video.',
  },
  {
    id: 'ig-4',
    type: 'image',
    aspect: 'square',
    src: '/media-assets/instagram/ig-04.webp',
    hint: 'public/media-assets/instagram/ig-04.webp',
    title: 'Aftersun Sundowner Session',
    tag: 'PHOTO · SUNDOWNER',
    caption: 'Upload your rooftop & sundowner photography.',
  },
  {
    id: 'ig-5',
    type: 'image',
    aspect: 'portrait',
    src: '/media-assets/instagram/ig-05.webp',
    hint: 'public/media-assets/instagram/ig-05.webp',
    title: 'Campus Freshers Spotlight',
    tag: 'PHOTO · CAMPUS',
    caption: 'Upload your Pune college freshers party moments.',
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
    caption: 'Upload your nightlife club takeover aftermovie clip.',
  },
];
