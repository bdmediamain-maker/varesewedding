const WP = 'https://www.varesewedding.com/wp-content/uploads';

export type PressItem = {
  outlet: string;
  title: string;
  type: 'magazine' | 'feature';
  image: string;
  url?: string;
};

// All images verified live on the original /press/ page.
export const magazineCovers: PressItem[] = [
  { outlet: 'Irish Brides Magazine', title: 'Tuscany Wedding Feature', type: 'magazine', image: `${WP}/2021/02/FRONT-PAGE-1.jpg` },
  { outlet: 'Irish Brides — Spring 2015', title: 'Cover Feature', type: 'magazine', image: `${WP}/2021/02/irish-bride-magazine-spring-2015.jpg` },
  { outlet: 'Wedding Magazine', title: 'Cover 119', type: 'magazine', image: `${WP}/2021/02/Cover-119.jpg` },
  { outlet: 'Press', title: 'Editorial Feature', type: 'magazine', image: `${WP}/2021/02/Press.jpg` },
  { outlet: 'Press 2', title: 'Editorial Feature', type: 'magazine', image: `${WP}/2021/02/Press2.jpg` },
  { outlet: 'Irish Brides', title: 'Tuscany Wedding', type: 'magazine', image: `${WP}/2021/02/tuscany-wedding-on-irish-brides.jpg` },
];

export const features: PressItem[] = [
  { outlet: 'Layer Cake Wedding', title: 'Lake Como Feature', type: 'feature', image: `${WP}/2021/02/3-layercake.jpg` },
  { outlet: 'Style Me Pretty', title: 'Tuscany Wedding', type: 'feature', image: `${WP}/2021/02/5-style-me.jpg` },
  { outlet: 'Style Me Pretty', title: 'Italian Riviera Wedding', type: 'feature', image: `${WP}/2021/02/1-Style-me.jpg` },
  { outlet: 'Rock With Charlie', title: 'Lake Como Wedding', type: 'feature', image: `${WP}/2021/02/2-rwc.jpg` },
  { outlet: 'Hitched', title: 'Tuscany Wedding Feature', type: 'feature', image: `${WP}/2021/02/6-hitched.jpg` },
  { outlet: 'Fly Away Bride', title: 'Lake Como Wedding', type: 'feature', image: `${WP}/2021/02/7-fly-away.jpg` },
  { outlet: 'Pretty Pear Bride', title: 'Italian Wedding', type: 'feature', image: `${WP}/2021/02/8-pretty.jpg` },
  { outlet: 'JuneBug Weddings', title: 'Featured Vendor', type: 'feature', image: `${WP}/2021/02/9-1.jpg` },
  { outlet: 'WeddingWire', title: "Couple's Choice", type: 'feature', image: `${WP}/2021/02/10.jpg` },
  { outlet: 'Bridal Musings', title: 'Italian Wedding', type: 'feature', image: `${WP}/2021/02/11.jpg` },
  { outlet: 'Green Wedding Shoes', title: 'Tuscany Feature', type: 'feature', image: `${WP}/2021/02/12.jpg` },
];
