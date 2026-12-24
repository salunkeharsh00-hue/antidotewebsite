export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'services',
    question: 'What services does Antidote Entertainment provide?',
    answer:
      'We handle end-to-end event conceptualization, production, artist & DJ booking, festival staging (Holi, Garba, concerts), college & freshers events, rooftop sundowners, nightlife IPs, corporate gatherings, and on-ground brand activations across Pune.',
  },
  {
    id: 'collaborate',
    question: 'How can I collaborate with Antidote?',
    answer:
      'Whether you are a venue partner, college cultural committee, production vendor, or event co-host, drop your brief via our Contact form or Partnerships page. Our team reviews every collaboration inquiry directly and responds with next steps.',
  },
  {
    id: 'sponsor',
    question: 'How can my brand become a sponsor?',
    answer:
      'Brands can partner with us as Title Sponsors, Associate Sponsors, or Experiential Activation Partners across our flagship festivals, college events, and nightlife properties. Visit the Partnerships page to request custom decks and sponsorship tiers.',
  },
  {
    id: 'artists',
    question: 'How can artists and DJs work with us?',
    answer:
      'We actively collaborate with DJs, live performers, dhol ensembles, anchors, and visual artists. Reach out via the Contact form selecting "Artist Collaboration" and include links to your live sets, press kit, or social portfolio.',
  },
  {
    id: 'join-team',
    question: 'How can I join the Antidote team?',
    answer:
      'We recruit Campus Ambassadors, Male & Female Event Promoters, Social Media Promoters, On-Ground Marketing crews, PR teams, and Creative talent. Head over to our Join Our Team page and submit your application.',
  },
  {
    id: 'updates',
    question: 'How can I get updates about upcoming events?',
    answer:
      'Follow our official Instagram @antidotentertainment for lineups, early-bird drops, and teasers like ANTIPRISM, or join our community announcements linked directly in our Instagram bio.',
  },
];
