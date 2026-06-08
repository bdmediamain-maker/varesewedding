export const site = {
  name: 'Varese Wedding',
  tagline: 'Dream Weddings in Italy',
  description: 'Professional wedding planner in Italy since 2006. Tailor-made destination weddings on Lake Como, Tuscany, Amalfi Coast, Venice and beyond.',
  url: 'https://www.varesewedding.com',
  email: 'info@varesewedding.com',
  founder: 'Laura Orlando',
  foundedYear: 2006,
  locality: 'Varese',
  country: 'IT',
  social: {
    facebook: 'https://www.facebook.com/Varese.Wedding',
    instagram: 'https://www.instagram.com/varese_wedding/',
    pinterest: 'https://www.pinterest.it/varesewedding/_created/',
    vimeo: 'https://vimeo.com/user14675382',
    twitter: 'https://twitter.com/varesewedding',
  },
  imageBase: 'https://www.varesewedding.com/wp-content/uploads',
};

// All URLs below = high-res originals (1024×683+ minimum).
const WP = 'https://www.varesewedding.com/wp-content/uploads';

export const heroImages = {
  // Hero slideshow (home) — full-resolution masters
  lakeComo: `${WP}/2021/02/lake_como_wedding-scaled.jpg`,                              // 1707×2560
  villaBalbianello: `${WP}/2021/02/villa_del_balbaniello_lake_como-scaled.jpg`,        // 1707×2560
  tuscanyVenue: `${WP}/2021/02/tuscany_wedding_venue.jpg`,                             // 1067×1600

  // Page heroes
  italyWeddingColors: `${WP}/2021/02/ITALY_WEDDING_COLORS.jpg`,                        // 1491×941
  weddingPlannerItaly: `${WP}/2021/02/WEDDING_PLANNER_ITALY.jpg`,                      // 600×390
  ceremonyHero: `${WP}/2023/10/Wedding_Villa_Monastero_Lake_Como_Carolina_Serafini_Photographer_28.jpg`, // 1500×700
  flowersHero: `${WP}/2021/02/LAKE_COMO_WEDDING_FLOWERS.jpg`,                          // 1024×683
  pressHero: `${WP}/2023/10/lakecomowedding32-1.jpg`,                                  // 1600×1067
  pressHero2: `${WP}/2021/03/ITALY_WEDDING_IN_CHIANTI.jpg`,                            // 1777×760
  chiantiHero: `${WP}/2021/03/ITALY_WEDDING_IN_CHIANTI.jpg`,                           // 1777×760
  venuesHero: `${WP}/2023/05/FranNicolas-33.jpg`,                                      // 1400×2100
  italyLakes: `${WP}/2021/02/villa_del_balbaniello_lake_como-scaled.jpg`,              // 1707×2560

  // Blog covers
  blog1: `${WP}/2023/10/Wedding_Villa_Monastero_Lake_Como_Carolina_Serafini_Photographer_28.jpg`,
  blog2: `${WP}/2023/10/lakecomowedding32-1.jpg`,
};

// Laura's portrait — user-provided photo, lives in /public/images/
export const portraitLaura = '/images/laura-orlando.jpg';

// Award badges from the original site (small icons, native sizes are fine)
export const awardBadges = {
  weddingWire: `${WP}/2021/02/varese-wedding-couple-choice-awards-2020-150x150.png`,
  bridesChoice: `${WP}/2021/02/brides-choice-award-2015.jpg`,
  styleMePretty: `${WP}/2021/02/StyleMePretty-e1488347104563.png`,
  junebug: `${WP}/2021/02/wedding-planners-italy-junebug.png`,
  asSeenOnSMP: `${WP}/2021/04/as-seen-on-style-me-pretty-300x300.png`,
  littleBlackBook: `${WP}/2021/04/little-black-book-style-me-pretty-vendor-300x300.png`,
};
