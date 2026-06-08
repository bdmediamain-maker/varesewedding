const WP = 'https://www.varesewedding.com/wp-content/uploads';

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  cover: string;
};

// All blog covers verified live on the original site (real recent uploads).
export const posts: Post[] = [
  {
    slug: 'a-magical-jewish-ceremony-on-lake-como',
    title: 'A Magical Jewish Ceremony on Lake Como',
    excerpt:
      'A timeless chuppah on the lakeshore, a rabbi flown from Milan, klezmer music drifting across the water — the wedding of S & A felt like a scene from another century.',
    date: 'October 2024',
    category: 'Lake Como',
    cover: `${WP}/2023/10/Wedding_Villa_Monastero_Lake_Como_Carolina_Serafini_Photographer_28.jpg`,
  },
  {
    slug: 'a-summer-wedding-in-laglio',
    title: 'A Summer Wedding in Laglio',
    excerpt:
      'Laglio in July is all citrus and silk. We followed J & B from their welcome aperitivo on the lake to a candlelit dinner under the cypresses.',
    date: 'August 2024',
    category: 'Lake Como',
    cover: `${WP}/2023/10/lakecomowedding32-1.jpg`,
  },
  {
    slug: 'a-dreamy-end-of-summer-wedding-in-tuscany',
    title: 'A Dreamy End-of-Summer Wedding in Tuscany',
    excerpt:
      'Late September in Chianti — the vines turn copper, the air softens. N & C said yes under an oak that has been there for four hundred years.',
    date: 'September 2024',
    category: 'Tuscany',
    cover: `${WP}/2023/10/Nabis-934.jpg`,
  },
  {
    slug: 'a-fairy-tale-wedding-at-castello-di-bracciano',
    title: 'A Fairy Tale Wedding at Castello di Bracciano',
    excerpt:
      'A real Orsini castle, a lake at its feet, and a couple from California who wanted "Italy at its most romantic". Mission accomplished.',
    date: 'June 2024',
    category: 'Rome',
    cover: `${WP}/2023/11/30.jpg`,
  },
];
