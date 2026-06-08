const WP = 'https://www.varesewedding.com/wp-content/uploads';

export type Service = {
  slug: string;
  title: string;
  description: string;
  image: string;
  icon: string;
};

// All images = high-res originals from varesewedding.com (1024×683+).
export const services: Service[] = [
  {
    slug: 'paperworks',
    title: 'Paperworks',
    description:
      'Apostille, translations, declaration of intention, nulla osta — every document required by Italian authorities, prepared, filed and tracked. You only sign at the end.',
    image: `${WP}/2021/02/ITALY_WEDDING_PAPERWORKS.jpg`,
    icon: 'lucide:file-text',
  },
  {
    slug: 'flowers',
    title: 'Flowers',
    description:
      'From a single bridal bouquet to entire venue installations. We partner with Italian florists who source seasonal local blooms — peonies in May, dahlias in September, citrus in winter.',
    image: `${WP}/2021/02/LAKE_COMO_WEDDING_FLOWERS.jpg`,
    icon: 'lucide:flower',
  },
  {
    slug: 'music',
    title: 'Music',
    description:
      'String quartets for the ceremony, jazz trios for the aperitivo, DJ sets and live bands for the dancefloor. Every musician we propose has been heard live by us first.',
    image: `${WP}/2021/02/ITALY_WEDDING.jpg`,
    icon: 'lucide:music',
  },
  {
    slug: 'transport',
    title: 'Transport',
    description:
      'Vintage Fiat 500, classic Mercedes, motorboats on Lake Como, horse-drawn carriages in Tuscany. Guest shuttles, airport transfers, helicopters — everyone arrives smoothly.',
    image: `${WP}/2021/02/VINTAGE-CARS-TUSCANY-WEDDING.jpg`,
    icon: 'lucide:car',
  },
  {
    slug: 'wedding-stationery',
    title: 'Wedding Stationery',
    description:
      'Save-the-dates, invitations, menus, place cards, welcome bags. Designed bespoke by Italian calligraphers and letterpress studios, printed on heritage paper.',
    image: `${WP}/2021/02/WEDDING-STATIONARY-scaled.jpg`,
    icon: 'lucide:mail',
  },
  {
    slug: 'photography-video',
    title: 'Photography & Video',
    description:
      'Our trusted network of editorial photographers and filmmakers captures the day with soul. We match the artist to your style — fine art, reportage, cinematic.',
    image: `${WP}/2023/10/Nabis-934.jpg`,
    icon: 'lucide:camera',
  },
  {
    slug: 'hair-makeup',
    title: 'Hair & Make Up',
    description:
      'Trials in the months before, on-site service the morning of. Bridal hair and make-up artists fluent in English, French and Italian — for you and the whole bridal party.',
    image: `${WP}/2021/02/ITALY_HAIR_STYLIST.jpg`,
    icon: 'lucide:sparkles',
  },
  {
    slug: 'wedding-favors',
    title: 'Wedding Favors',
    description:
      'Olive oil from Tuscany, limoncello from Amalfi, hand-painted ceramics from Sicily. Favours that taste of Italy and travel home as keepsakes.',
    image: `${WP}/2021/02/WEDDING_FAVOR_ITALY.jpg`,
    icon: 'lucide:gift',
  },
  {
    slug: 'catering-cake',
    title: 'Catering & Wedding Cake',
    description:
      'Multi-course Italian banquets, family-style sharing menus, street-food corners. Wedding cakes from pâtissiers who treat dessert as fine art.',
    image: `${WP}/2023/10/18.jpg`,
    icon: 'lucide:utensils',
  },
];

export const packages = [
  {
    name: 'Basic',
    sub: 'Vendor referrals & day-of coordination',
    bullets: [
      'Tailored vendor recommendations',
      'Final timeline build & vendor brief',
      'On-the-day coordination (8 hours)',
      'Emergency kit & rehearsal walkthrough',
    ],
  },
  {
    name: 'Partial',
    sub: 'Planning support from booking to ceremony',
    bullets: [
      'Everything in Basic',
      'Venue scouting (up to 3 options)',
      'Budget management & contracts review',
      'Monthly planning calls',
    ],
  },
  {
    name: 'Full',
    sub: 'End-to-end planning, paperwork included',
    bullets: [
      'Everything in Partial',
      'All Italian legal paperwork',
      'Full design & styling concept',
      'Unlimited planning calls + on-site visits',
    ],
  },
  {
    name: '3-Day Event',
    sub: 'Welcome dinner · Ceremony · Farewell brunch',
    bullets: [
      'Everything in Full',
      'Welcome dinner production',
      'Farewell brunch & guest excursions',
      'Dedicated guest concierge',
    ],
  },
];
