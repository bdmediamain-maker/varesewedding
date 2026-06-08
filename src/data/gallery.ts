const WP = 'https://www.varesewedding.com/wp-content/uploads';

export type Album = {
  slug: string;
  couple: string;
  location: string;
  date: string;
  cover: string;
  images: string[];
};

// All covers = high-res originals from varesewedding.com (1024px+ wide).
// The original /gallery_old/ thumbnails were only 325×325 — these are the
// full-resolution wedding photographs.
export const albums: Album[] = [
  {
    slug: 'jb-lake-como',
    couple: 'J + B',
    location: 'Lake Como',
    date: 'Summer 2024',
    cover: `${WP}/2021/02/lake_como_wedding-scaled.jpg`,
    images: [],
  },
  {
    slug: 'winter-alps-style-shoot',
    couple: 'Style Shoot',
    location: 'Italian Alps',
    date: 'Winter 2023',
    cover: `${WP}/2023/10/18.jpg`,
    images: [],
  },
  {
    slug: 'jd-lake-garda',
    couple: 'J + D',
    location: 'Lake Garda',
    date: 'Spring 2024',
    cover: `${WP}/2021/02/villa_del_balbaniello_lake_como-scaled.jpg`,
    images: [],
  },
  {
    slug: 'nc-tuscany',
    couple: 'N + C',
    location: 'Tuscany',
    date: 'Autumn 2023',
    cover: `${WP}/2021/02/tuscany_wedding_venue.jpg`,
    images: [],
  },
  {
    slug: 'tj-venice',
    couple: 'T + J',
    location: 'Venice',
    date: 'Summer 2023',
    cover: `${WP}/2023/05/FranNicolas-33.jpg`,
    images: [],
  },
  {
    slug: 'jh-tuscany',
    couple: 'J + H',
    location: 'Tuscany',
    date: 'Summer 2023',
    cover: `${WP}/2021/03/ITALY_WEDDING_IN_CHIANTI.jpg`,
    images: [],
  },
  {
    slug: 'md-church-wedding',
    couple: 'M + D',
    location: 'Lake Maggiore',
    date: 'Spring 2023',
    cover: `${WP}/2023/10/lakecomowedding32-1.jpg`,
    images: [],
  },
  {
    slug: 'ib-snow-wedding',
    couple: 'I + B',
    location: 'Dolomites',
    date: 'Winter 2022',
    cover: `${WP}/2023/11/30.jpg`,
    images: [],
  },
  {
    slug: 'oc-portofino',
    couple: 'O + C',
    location: 'Portofino',
    date: 'Summer 2022',
    cover: `${WP}/2023/10/Nabis-934.jpg`,
    images: [],
  },
  {
    slug: 'ay-lake-como',
    couple: 'A + Y',
    location: 'Lake Como',
    date: 'Summer 2022',
    cover: `${WP}/2023/10/Wedding_Villa_Monastero_Lake_Como_Carolina_Serafini_Photographer_28.jpg`,
    images: [],
  },
  {
    slug: 'gp-dolomites',
    couple: 'G + P',
    location: 'Dolomites',
    date: 'Summer 2022',
    cover: `${WP}/2023/09/ddd.jpg`,
    images: [],
  },
  {
    slug: 'shabby-chic-tuscany',
    couple: 'Style Shoot',
    location: 'Tuscany',
    date: 'Spring 2022',
    cover: `${WP}/2021/02/ITALY_WEDDING_COLORS.jpg`,
    images: [],
  },
  {
    slug: 'md-church-tuscany',
    couple: 'M + D',
    location: 'Tuscany',
    date: 'Spring 2022',
    cover: `${WP}/2021/02/WEDDING-STATIONARY-scaled.jpg`,
    images: [],
  },
  {
    slug: 'ca-tuscany',
    couple: 'C + A',
    location: 'Apulia',
    date: 'Spring 2022',
    cover: `${WP}/2021/02/puglia-wedding-scaled.jpg`,
    images: [],
  },
  {
    slug: 'cd-tuscany',
    couple: 'C + D',
    location: 'Tuscany',
    date: 'Autumn 2021',
    cover: `${WP}/2021/02/VINTAGE-CARS-TUSCANY-WEDDING.jpg`,
    images: [],
  },
];
