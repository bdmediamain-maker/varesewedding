const WP = 'https://www.varesewedding.com/wp-content/uploads';

export type Venue = {
  slug: string;
  title: string;
  shortTitle: string;
  blurb: string;
  description: string;
  image: string;
};

// All images = high-res originals (1067×1600 minimum) from varesewedding.com.
export const venues: Venue[] = [
  {
    slug: 'italian-lakes',
    title: 'Italian Lakes',
    shortTitle: 'The Lakes',
    blurb: 'Como · Maggiore · Garda · Orta',
    description:
      'Cypress-lined shores, Belle Époque villas and the soft light that drew Verdi, Stendhal and Clooney. The Italian Lakes are where most of our couples say "I do" — and where we have planned weddings since 2006.',
    image: `${WP}/2021/02/lake_como_wedding-scaled.jpg`,
  },
  {
    slug: 'tuscany',
    title: 'Tuscany',
    shortTitle: 'Tuscany',
    blurb: "Chianti · Val d'Orcia · Florence",
    description:
      'Rolling hills, golden light, cypress drives and stone farmhouses. Tuscany weddings feel like time has slowed down — long tables under olive trees, Brunello in every glass, sunsets that refuse to end.',
    image: `${WP}/2021/02/tuscany_wedding_venue.jpg`,
  },
  {
    slug: 'amalfi-coast',
    title: 'Amalfi Coast',
    shortTitle: 'Amalfi',
    blurb: 'Positano · Ravello · Capri',
    description:
      'Lemon groves cascading to the sea, cliffside terraces hung with bougainvillea, and a colour palette of lapis blue and gold leaf. Few places on earth feel as theatrical.',
    image: `${WP}/2023/10/Nabis-934.jpg`,
  },
  {
    slug: 'piedmont',
    title: 'Piedmont',
    shortTitle: 'Piedmont',
    blurb: 'Langhe · Monferrato · Alba',
    description:
      'The quiet sibling of Tuscany — vineyards of Barolo and Barbaresco, truffle-rich woodlands, Savoy castles. Perfect for couples who want gastronomy, romance and no crowds.',
    image: `${WP}/2021/03/ITALY_WEDDING_IN_CHIANTI.jpg`,
  },
  {
    slug: 'umbria',
    title: 'Umbria',
    shortTitle: 'Umbria',
    blurb: 'Assisi · Perugia · Spoleto',
    description:
      'The green heart of Italy — medieval hilltop towns, stone abbeys, and a sense of stillness Tuscany has lost. A favourite for couples seeking authenticity and silence.',
    image: `${WP}/2021/02/ITALY_WEDDING.jpg`,
  },
  {
    slug: 'apulia',
    title: 'Apulia',
    shortTitle: 'Apulia',
    blurb: 'Salento · Itria Valley · Lecce',
    description:
      'Whitewashed masserie, olive groves older than the Roman Empire, and the warm Adriatic at your feet. Apulia weddings are sun-drenched, joyful and unmistakably southern.',
    image: `${WP}/2021/02/puglia-wedding-scaled.jpg`,
  },
  {
    slug: 'italian-riviera',
    title: 'Italian Riviera',
    shortTitle: 'Riviera',
    blurb: 'Portofino · Cinque Terre · Santa Margherita',
    description:
      'Pastel fishing villages tucked into the Ligurian cliffs, yachts in the harbour, fritto misto and pesto. The Riviera is glamour with salt in its hair.',
    image: `${WP}/2023/10/lakecomowedding32-1.jpg`,
  },
  {
    slug: 'italian-alps',
    title: 'Italian Alps',
    shortTitle: 'The Alps',
    blurb: 'Dolomites · Cortina · South Tyrol',
    description:
      'Pale rose peaks at sunset, alpine meadows in summer, snow-blanketed chapels in winter. The Dolomites are a UNESCO landscape and a growing favourite for adventurous couples.',
    image: `${WP}/2023/10/18.jpg`,
  },
  {
    slug: 'italian-cities',
    title: 'Italian Wedding Cities',
    shortTitle: 'Cities',
    blurb: 'Rome · Venice · Florence · Milan',
    description:
      'Renaissance palaces, Venetian palazzos along the Grand Canal, Roman terraces overlooking the Forum. Urban weddings with history layered into every wall.',
    image: `${WP}/2023/05/FranNicolas-33.jpg`,
  },
];
