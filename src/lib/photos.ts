/**
 * Every photograph the storefront uses, in one place.
 *
 * A slot with `src: null` renders as a labelled placeholder at its final crop,
 * so the layout is already right before the photo exists. To put a real photo
 * in: drop the file in public/images/ and set its `src` here.
 */
export type PhotoSlot = {
  src: string | null;
  alt: string;
  /** Natural size of the file, for next/image. Ignored while src is null. */
  width: number;
  height: number;
  /** Set on licensed stock: who took it, under what licence, where it lives. */
  credit?: PhotoCredit;
};

export type PhotoCredit = { by: string; license: string; page: string };

const slot = (src: string | null, alt: string, width = 1200, height = 1500): PhotoSlot => ({
  src,
  alt,
  width,
  height,
});

export const PHOTOS = {
  hero: slot(
    '/images/hero.webp',
    'A jar of Rajghar ghee on a stone ledge beside a carved jali window, with a spoon of granular ghee',
    1672,
    941,
  ),
  jar500: slot('/images/jar-500.webp', 'The 500 ml jar of Rajghar ghee', 1254, 1254),
  jar1l: slot('/images/jar-1l.webp', 'The 1 litre jar of Rajghar ghee', 1254, 1254),
  emblem: slot('/images/emblem.webp', 'The Rajghar emblem: a ghee drop with Mehrangarh fort inside a jharokha arch', 1200, 1200),

  stepCurd: slot(null, 'Curd setting overnight in an earthen pot'),
  stepChurn: slot(null, 'Hands working the wooden bilona churn'),
  stepCook: slot(null, 'Butter simmering in a kadhai on a low flame'),
  stepFill: slot(null, 'Warm ghee being poured into a glass jar'),

  dishDal: slot(null, 'A spoon of ghee on hot dal'),
  dishRoti: slot(null, 'Ghee brushed on a roti fresh off the tava'),
  dishHalwa: slot(null, 'A bowl of halwa'),
  dishKhichdi: slot(null, 'Khichdi with a spoon of ghee'),
} satisfies Record<string, PhotoSlot>;

const stock = (name: string, alt: string, width: number, height: number, credit: PhotoCredit): PhotoSlot => ({
  src: `/images/stock/${name}.webp`,
  alt,
  width,
  height,
  credit,
});

/**
 * Licensed mood photography from Wikimedia Commons for the v2 landing page,
 * until the owner shoots their own. None of it shows Rajghar's product; the
 * jars are only ever the owner's studio shots. Credits render on the page.
 */
export const STOCK = {
  heroFort: stock('hero-fort', "Carved sandstone jharokha balconies at Mehrangarh Fort, Jodhpur, in raking sun", 2000, 1339, { by: "Schwiki", license: "CC BY-SA 3.0", page: "https://commons.wikimedia.org/wiki/File:Jharokha_in_Mehrangarh_Fort_Museum_01.jpg" }),
  closingDusk: stock('closing-dusk', "The sun setting over the blue city of Jodhpur", 2000, 1333, { by: "Akshatha Inamdar", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Mehrangarh_fort_03.jpg" }),
  dayCurd: stock('day-curd', "Two small clay pots on a dark plate", 2000, 1440, { by: "Subrata Ghose", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Milk_Tea_in_small_Earthen_Pots.jpg" }),
  dayChurn: stock('day-churn', "Hands working a clay pot while making clarified butter in the Thar desert, Rajasthan", 2000, 1429, { by: "Ji-Elle", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Pr%C3%A9paration_du_beurre_clarifi%C3%A9_dans_le_d%C3%A9sert_du_Thar_(Rajasthan)_(4).jpg" }),
  dayFlame: stock('day-flame', "A village kitchen lit by the fire of a clay chulha", 2000, 1428, { by: "Original: Mithun Kunwar Derivative work: Radomianin", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Grandmother_preparing_food_inside_traditional_kitchen_(edited).jpg" }),
  dayLamp: stock('day-lamp', "A clay diya burning in the dark", 2000, 1333, { by: "siddarth varanasi", license: "CC BY 2.0", page: "https://commons.wikimedia.org/wiki/File:Diya,_an_oil_lamp.jpg" }),
  dishDal: stock('dish-dal', "A bowl of dal finished with a tadka and dried red chillies", 2000, 1333, { by: "AugustineKajur", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Dal_Tadka-Delhi.jpg" }),
  dishRoti: stock('dish-roti', "Folded rotis beside a bowl of dal", 1125, 2000, { by: "Wind Hashira", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Dal_tadka_and_chapati.jpg" }),
  dishHalwa: stock('dish-halwa', "Sooji halwa with cashews and raisins", 2000, 1500, { by: "Dharitis", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Suji_Halwa.JPG" }),
  dishKhichdi: stock('dish-khichdi', "Vegetable khichdi with peas and cauliflower", 2000, 1500, { by: "Rajeeb Dutta", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:%E0%A6%96%E0%A6%BF%E0%A6%9A%E0%A7%81%E0%A6%A1%E0%A6%BC%E0%A6%BF_(Khichuri)-MA18.jpg" }),
  originCow: stock('origin-cow', "A cow walking down a sandstone lane", 2000, 1333, { by: "Vyacheslav Argenberg", license: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Jaisalmer,_India,_Jaisalmer_Fort,_Cow.jpg" }),
  originCity: stock('origin-city', "The ramparts of Mehrangarh above the blue city of Jodhpur", 2000, 1333, { by: "Vyacheslav Argenberg", license: "CC BY 4.0", page: "https://commons.wikimedia.org/wiki/File:Jodhpur,_India,_Mehrangarh_Fort,_Roof.jpg" }),
  originChurns: stock('origin-churns', "Wooden churning sticks and pots on a saffron wall", 1423, 2000, { by: "Victor Hugo Gomes", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Butter_churning_implements.jpg" }),
} satisfies Record<string, PhotoSlot>;

/**
 * More licensed photographs, for the /v16 and /v17 landing pages. Placeholders
 * on the same terms as STOCK; swapping in a real photo is one line here. The
 * soft jharokha is the same photograph thrown out of focus, as a backdrop.
 */
export const MARKET = {
  jharokha: stock('jharokha-soft', 'A carved jharokha window at Mehrangarh, Jodhpur, out of focus', 1400, 838, { by: 'Wolfgang Sauber', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Jodhpur_Mehrangarh_-_Palast_4a_Jharokha.jpg' }),
  gheePan: stock('ghee-pan', 'Freshly made ghee in a steel pan', 1600, 1067, { by: 'Phadke09', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Pure_Ghee-Homemade-Maharashtra.jpg' }),
  dishBaati: stock('dish-baati', 'A plate of dal baati churma', 1600, 1326, { by: 'Mahi Tatavarty', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:%22Delectable_Dal_Baati_Churma%22.jpg' }),
  dishGajar: stock('dish-gajar', 'Gajar halwa topped with chopped nuts and saffron', 1600, 1200, { by: 'Amit Divekar', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Gajar_Halwa_-_Homemade_-_Maharashtra_-_114132.jpg' }),
  ladduBesan: stock('laddu-besan', 'Besan laddus in a glass bowl on maroon brocade', 1400, 1809, { by: 'Divya Kudua', license: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Besan_Laddoo_Sweets_India.jpg' }),
  ladduChurma: stock('laddu-churma', 'Churma laddus rolled in poppy seed', 1400, 1400, { by: 'Misbah khimani', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Churma_Ladoo,_Homemade_Gujarati_Ladwa,_Img_0002.jpg' }),
  rotiTava: stock('roti-tava', 'A makki roti cooking on a tava', 1400, 1867, { by: 'Rigourfigure', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Makki_ki_Roti_03.jpg' }),
  paratha: stock('paratha', 'Parathas frying in ghee at a shop in Delhi', 1100, 1010, { by: 'Ravi Dwivedi', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Cooking_paratha_in_ghee_at_a_shop_in_parathe_wali_gali,_Delhi,_India.jpg' }),
  thali: stock('thali', 'A Rajasthani thali with roti and small bowls', 1600, 1200, { by: 'Chainwit.', license: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:Royal_Rajasthani_Thali_at_Suvarna_Mahal,_Ram_Bagh_Hotel,_Jaipur.jpg' }),
} satisfies Record<string, PhotoSlot>;

/**
 * The studio shot for a product, by slug, until gallery images are set per
 * product in /admin. A product's own `imageUrl` always wins.
 */
const PRODUCT_SHOTS: Record<string, PhotoSlot> = {
  'rajghar-ghee-500ml': PHOTOS.jar500,
  'rajghar-ghee-1l': PHOTOS.jar1l,
};

export function productPhoto(product: { slug: string; name: string; imageUrl: string | null }): PhotoSlot | null {
  if (product.imageUrl) return slot(product.imageUrl, product.name, 1254, 1254);
  return PRODUCT_SHOTS[product.slug] ?? null;
}

/**
 * The studio jars cut out of their backdrop, so they can stand on any colour.
 * `tall` is the jar's height against the 1 litre: the studio framed both to
 * the same height, so it is worked out from the cutouts and the two volumes.
 */
export type JarCutout = { src: string; width: number; height: number; tall: number };
const JAR_CUTOUTS: Record<string, JarCutout> = {
  'rajghar-ghee-500ml': { src: '/images/jar-500-cut.webp', width: 820, height: 1106, tall: 0.566 },
  'rajghar-ghee-1l': { src: '/images/jar-1l-cut.webp', width: 520, height: 1169, tall: 1 },
};

/** Null once a product has its own gallery photo: the cutout would then be the wrong picture. */
export function jarCutout(product: { slug: string; photo: PhotoSlot | null }): JarCutout | null {
  if (product.photo?.src !== PRODUCT_SHOTS[product.slug]?.src) return null;
  return JAR_CUTOUTS[product.slug] ?? null;
}

/**
 * Volume in millilitres, read from the product name ("500 ml", "1 litre"), for
 * the price-per-100-ml line. Null when the name carries no volume, and the line
 * is then simply not shown: a wrong unit price is worse than none.
 */
export function volumeMl(name: string): number | null {
  const ml = name.match(/(\d+(?:\.\d+)?)\s*ml\b/i);
  if (ml) return Number(ml[1]);
  const litre = name.match(/(\d+(?:\.\d+)?)\s*(?:l|litre|liter|ltr)s?\b/i);
  if (litre) return Number(litre[1]) * 1000;
  return null;
}

/** "Rajghar Ghee 500 ml" -> "500 ml", for size buttons and labels. */
export function sizeLabel(name: string): string {
  return name.replace(/^Rajghar Ghee\s*/i, '') || name;
}
