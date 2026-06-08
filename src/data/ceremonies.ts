const WP = 'https://www.varesewedding.com/wp-content/uploads';

export type Ceremony = {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'civil' | 'symbolic' | 'religious';
  description: string;
  image: string;
  icon: string;
};

// Real photos from varesewedding.com, all 1024px+ wide.
// The original Elementor thumbs were 350×210 (too low); these are the
// highest-resolution originals available for the brand, mapped by theme.
export const ceremonies: Ceremony[] = [
  {
    slug: 'civil-ceremony',
    title: 'Civil Ceremony',
    shortTitle: 'Civil',
    category: 'civil',
    description:
      'A legally binding ceremony performed by an Italian official in beautiful town halls, historic villas or scenic outdoor locations. We handle every document — translation, apostille, declaration of intention — so you simply have to say "I do".',
    image: `${WP}/2021/02/villa_del_balbaniello_lake_como-scaled.jpg`,
    icon: 'lucide:landmark',
  },
  {
    slug: 'catholic-ceremony',
    title: 'Catholic Ceremony',
    shortTitle: 'Catholic',
    category: 'religious',
    description:
      'A traditional Catholic celebration in centuries-old churches across Italy. We liaise with parish priests, gather the prenuptial enquiry from your home parish, and arrange bilingual liturgies for international couples.',
    image: `${WP}/2023/10/Wedding_Villa_Monastero_Lake_Como_Carolina_Serafini_Photographer_28.jpg`,
    icon: 'lucide:church',
  },
  {
    slug: 'symbolic-ceremony',
    title: 'Symbolic Ceremony',
    shortTitle: 'Symbolic',
    category: 'symbolic',
    description:
      'A heartfelt, fully personalised ceremony with no legal weight — perfect if you have already married at home, or simply want freedom of words, location and ritual. Sand pouring, ring warming, handfasting — anything that tells your story.',
    image: `${WP}/2021/02/ITALY_WEDDING_COLORS.jpg`,
    icon: 'lucide:gem',
  },
  {
    slug: 'protestant-ceremony',
    title: 'Protestant Ceremony',
    shortTitle: 'Protestant',
    category: 'religious',
    description:
      'A Protestant blessing celebrated by an English-speaking pastor in historic chapels or beautiful gardens. We coordinate with the Waldensian, Anglican and Methodist communities present in Italy.',
    image: `${WP}/2023/10/lakecomowedding32-1.jpg`,
    icon: 'lucide:cross',
  },
  {
    slug: 'jewish-ceremony',
    title: 'Jewish Ceremony',
    shortTitle: 'Jewish',
    category: 'religious',
    description:
      'A traditional Jewish wedding under the chuppah, officiated by a rabbi, with all the customs you wish to honour — from the ketubah signing to the breaking of the glass. Kosher catering and authentic settings available.',
    image: `${WP}/2023/10/18.jpg`,
    icon: 'lucide:star',
  },
  {
    slug: 'hindu-ceremony',
    title: 'Hindu Ceremony',
    shortTitle: 'Hindu',
    category: 'religious',
    description:
      'A vibrant multi-day Hindu celebration on Italian soil — mehndi, sangeet, baraat and the sacred mandap. We work with priests, dhol players and Indian caterers to bring every tradition to life under the Italian sun.',
    image: `${WP}/2023/09/ddd.jpg`,
    icon: 'lucide:flame',
  },
  {
    slug: 'same-sex-ceremony',
    title: 'Same-Sex Ceremony',
    shortTitle: 'Same-Sex',
    category: 'civil',
    description:
      'Italy recognises same-sex civil unions with full legal value. We plan inclusive, joyful celebrations across every region — your love story, told the Italian way, with all the elegance and warmth you deserve.',
    image: `${WP}/2021/03/ITALY_WEDDING_IN_CHIANTI.jpg`,
    icon: 'lucide:heart',
  },
  {
    slug: 'elopement',
    title: 'Elopement',
    shortTitle: 'Elopement',
    category: 'symbolic',
    description:
      'Just the two of you — and Italy. An intimate elopement on a quiet lakeshore, a Tuscan hilltop or a Dolomite peak. We curate every detail so you can focus on the moment that matters most.',
    image: `${WP}/2023/05/FranNicolas-33.jpg`,
    icon: 'lucide:leaf',
  },
  {
    slug: 'orthodox-ceremony',
    title: 'Orthodox Ceremony',
    shortTitle: 'Orthodox',
    category: 'religious',
    description:
      'Greek, Russian or Romanian Orthodox ceremonies celebrated in the few Orthodox churches across Italy. We coordinate with the priest and respect every step of the crowning rite and processional.',
    image: `${WP}/2023/11/30.jpg`,
    icon: 'lucide:crown',
  },
];

export const ceremonyCategories = [
  {
    key: 'civil',
    label: 'Civil Ceremony',
    sub: 'Legally binding in Italy',
    icon: 'lucide:landmark',
    bgClass: 'icon-bg-sage',
  },
  {
    key: 'symbolic',
    label: 'Symbolic Ceremony',
    sub: 'Your words, your ritual',
    icon: 'lucide:gem',
    bgClass: 'icon-bg-gold',
  },
  {
    key: 'religious',
    label: 'Religious Ceremony',
    sub: 'Faith, fully honoured',
    icon: 'lucide:church',
    bgClass: 'icon-bg-blush',
  },
] as const;
