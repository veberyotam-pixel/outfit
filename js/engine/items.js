// Every type of clothing the app knows.
import { COLORS, METALS } from './colors.js';

// level: how dressy (0 = gym, 4 = formal). warm: how warm it keeps you.
// g: Hebrew grammar form for the color. chip: short name for buttons, and with brief also for small tiles.
// heEnd: goes after the color. metal: comes in silver, gold or black only.
export const TYPES = {
  shirt: {
    tee: { he: 'טישרט', g: 'f', en: 'tee', level: 1, warm: 1, neck: true, short: true },
    longtee: { he: 'חולצה ארוכה', chip: 'ארוכה', g: 'f', en: 'long-sleeve tee', chipEn: 'long sleeve', level: 1.2, warm: 1.6, neck: true },
    button: { he: 'מכופתרת', g: 'f', en: 'button shirt', level: 3, warm: 1.5, collar: true },
    buttonshort: { he: 'מכופתרת קצרה', g: 'f', en: 'short-sleeve button shirt', chipEn: 'short button shirt', level: 2.2, warm: 1, collar: true, short: true },
    polo: { he: 'חולצת פולו', chip: 'פולו', brief: true, g: 'f', en: 'polo shirt', chipEn: 'polo', level: 2, warm: 1.1, collar: true, short: true },
    sweatshirt: { he: 'סווטשירט', g: 'm', en: 'sweatshirt', level: 1.1, warm: 2.5 },
    hoodie: { he: 'קפוצ׳ון', g: 'm', en: 'hoodie', level: 0.9, warm: 2.8, hood: true },
    knit: { he: 'סוודר', g: 'm', en: 'sweater', level: 2.3, warm: 2.9, neck: true },
    tank: { he: 'גופייה', g: 'f', en: 'tank top', level: 0.2, warm: 0.5, short: true },
  },
  pants: {
    jeans: { he: 'ג׳ינס', g: 'm', en: 'jeans', level: 1.6, warm: 1.2, denim: true },
    chinos: { he: 'צ׳ינו', g: 'm', en: 'chinos', level: 2.4, warm: 1.1 },
    tailored: { he: 'מכנסיים מחויטים', chip: 'מחויטים', g: 'mp', en: 'dress pants', level: 3.6, warm: 1.1 },
    cargo: { he: 'דגמ״ח', g: 'm', en: 'cargo pants', level: 1.2, warm: 1.2 },
    sweats: { he: 'טרנינג', g: 'm', en: 'sweatpants', level: 0.4, warm: 1.5 },
    shorts: { he: 'מכנסיים קצרים', chip: 'קצרים', brief: true, g: 'mp', en: 'shorts', level: 0.9, warm: 0.3, shorts: true },
    jeanshorts: { he: 'ג׳ינס קצר', g: 'm', en: 'denim shorts', level: 0.8, warm: 0.3, shorts: true, denim: true },
  },
  jacket: {
    overshirt: { he: 'אוברשירט', g: 'm', en: 'overshirt', level: 1.9, warm: 1.2 },
    denimjacket: { he: 'ז׳קט ג׳ינס', chip: 'ג׳ינס', g: 'm', en: 'denim jacket', level: 1.5, warm: 1.5, denim: true },
    bomber: { he: 'בומבר', g: 'm', en: 'bomber', level: 1.8, warm: 1.8 },
    leather: { he: 'ז׳קט עור', chip: 'עור', g: 'm', en: 'leather jacket', level: 2, warm: 1.9 },
    ziphoodie: { he: 'קפוצ׳ון רוכסן', chip: 'קפוצ׳ון', g: 'm', en: 'zip hoodie', level: 0.9, warm: 1.8, hood: true },
    // A buttoned cardigan or blazer still shows the shirt.
    cardigan: { he: 'קרדיגן', g: 'm', en: 'cardigan', level: 2.2, warm: 1.7, showsShirt: true },
    blazer: { he: 'בלייזר', g: 'm', en: 'blazer', level: 3.5, warm: 1.4, showsShirt: true },
    wind: { he: 'מעיל רוח', chip: 'רוח', g: 'm', en: 'windbreaker', level: 1, warm: 1.6, rain: true },
    puffer: { he: 'מעיל פוך', chip: 'פוך', g: 'm', en: 'puffer jacket', chipEn: 'puffer', level: 1.3, warm: 3.6, heavy: true, rain: true },
    coat: { he: 'מעיל', g: 'm', en: 'coat', level: 2.8, warm: 3.4, heavy: true, rain: true },
  },
  shoes: {
    sneakers: { he: 'סניקרס', g: 'fp', en: 'sneakers', level: 1.6 },
    running: { he: 'נעלי ריצה', chip: 'ריצה', g: 'fp', en: 'running shoes', chipEn: 'running', level: 0.5 },
    boots: { he: 'מגפיים', g: 'mp', en: 'boots', level: 2.3, rain: true },
    loafers: { he: 'מוקסינים', g: 'mp', en: 'loafers', level: 3 },
    dress: { he: 'נעליים אלגנטיות', chip: 'אלגנטיות', brief: true, g: 'fp', en: 'dress shoes', chipEn: 'dress', level: 3.9 },
    sandals: { he: 'סנדלים', g: 'mp', en: 'sandals', level: 0.3, toes: true },
    slides: { he: 'כפכפים', g: 'mp', en: 'slides', level: 0, toes: true },
  },
  base: {
    tee: { he: 'טישרט', g: 'f', en: 'tee', level: 1, warm: 0.6, neck: true },
    tank: { he: 'גופייה', g: 'f', en: 'tank top', level: 0.5, warm: 0.3 },
    longtee: { he: 'חולצה ארוכה', chip: 'ארוכה', g: 'f', en: 'long-sleeve tee', chipEn: 'long sleeve', level: 1, warm: 1, neck: true },
  },
  socks: {
    hidden: { he: 'גרביים נסתרים', chip: 'נסתרים', g: 'mp', en: 'no-show socks', chipEn: 'no-show' },
    ankle: { he: 'גרביים קצרים', chip: 'קצרים', g: 'mp', en: 'ankle socks', chipEn: 'ankle' },
    crew: { he: 'גרביים ארוכים', chip: 'ארוכים', g: 'mp', en: 'crew socks', chipEn: 'crew' },
  },
  belt: { belt: { he: 'חגורה', g: 'f', en: 'belt' } },
  hat: {
    cap: { he: 'כובע מצחייה', chip: 'מצחייה', g: 'm', en: 'cap' },
    beanie: { he: 'כובע צמר', chip: 'צמר', g: 'm', en: 'beanie', warm: 0.5 },
    bucket: { he: 'כובע טמבל', chip: 'טמבל', g: 'm', en: 'bucket hat', chipEn: 'bucket' },
  },
  watch: {
    metal: { he: 'שעון מתכת', chip: 'מתכת', g: 'm', en: 'metal watch', chipEn: 'metal', metal: true },
    leather: { he: 'שעון עור', chip: 'עור', g: 'm', en: 'leather watch', chipEn: 'leather' },
    sport: { he: 'שעון ספורט', chip: 'ספורט', g: 'm', en: 'sport watch', chipEn: 'sport' },
  },
  bracelet: {
    chain: { he: 'צמיד מתכת', chip: 'מתכת', g: 'm', en: 'chain bracelet', chipEn: 'chain', metal: true },
    leather: { he: 'צמיד עור', chip: 'עור', g: 'm', en: 'leather bracelet', chipEn: 'leather' },
    beads: { he: 'צמיד חרוזים', chip: 'חרוזים', g: 'm', en: 'bead bracelet', chipEn: 'beads', casual: true },
    cord: { he: 'צמיד חוט', chip: 'חוט', g: 'm', en: 'cord bracelet', chipEn: 'cord', casual: true },
  },
  necklace: {
    chain: { he: 'שרשרת', chip: 'רגילה', g: 'f', en: 'chain', metal: true },
    pendant: { he: 'שרשרת', chip: 'עם תליון', heEnd: 'עם תליון', g: 'f', en: 'pendant necklace', chipEn: 'pendant', metal: true },
    beads: { he: 'שרשרת חרוזים', chip: 'חרוזים', g: 'f', en: 'bead necklace', chipEn: 'beads', casual: true },
  },
  ring: {
    band: { he: 'טבעת', chip: 'חלקה', g: 'f', en: 'ring', chipEn: 'plain', metal: true },
    signet: { he: 'טבעת חותם', chip: 'חותם', g: 'f', en: 'signet ring', chipEn: 'signet', metal: true },
  },
};

export const MAIN = ['shirt', 'pants', 'jacket', 'shoes'];
export const EXTRA = ['base', 'socks', 'belt', 'hat', 'watch', 'bracelet', 'necklace', 'ring'];
export const SLOTS = [...MAIN, ...EXTRA];
export const OCCASIONS = ['school', 'everyday', 'out', 'work', 'event'];
export const FITS = ['slim', 'regular', 'loose'];

/** Patterns you can pick for each slot. The first one is the default. */
export const PATTERNS = {
  shirt: ['plain', 'logo', 'stripes', 'check', 'print'],
  pants: ['plain', 'check', 'print'],
  jacket: ['plain', 'check', 'print'],
};
export const patternsFor = (slot, type) =>
  slot === 'pants' && TYPES.pants[type]?.denim ? ['plain', 'ripped'] : PATTERNS[slot] || null;

/** The types shown first when adding something. The rest open with "more". */
const FIRST = {
  shirt: ['tee', 'button', 'polo', 'hoodie'],
  pants: ['jeans', 'chinos', 'shorts', 'sweats'],
  jacket: ['bomber', 'overshirt', 'ziphoodie', 'denimjacket'],
  shoes: ['sneakers', 'running', 'boots', 'sandals'],
};
export const firstTypes = (slot) => FIRST[slot] || Object.keys(TYPES[slot]);

/** Colors offered first for each type. Everything else is found by search. */
const SHIRT = 'white lightgrey charcoal black navy lightblue cream beige brown olive green yellow red maroon'.split(' ');
const DENIM = 'denimdark denim denimlight black grey white'.split(' ');
const PANTS = 'black charcoal grey lightgrey navy beige brown olive cream white'.split(' ');
const JACKET = 'black charcoal grey navy olive beige cream brown maroon darkgreen lightblue white red mustard'.split(' ');
const SHOES = 'white black grey brown tan navy beige cream maroon red green blue'.split(' ');
export function colorsFor(slot, type) {
  if (TYPES[slot]?.[type]?.denim) return DENIM;
  if (TYPES[slot]?.[type]?.metal) return METALS;
  return { pants: PANTS, jacket: JACKET, shoes: SHOES, belt: ['black', 'brown', 'tan', 'navy'],
    socks: ['white', 'black', 'grey', 'navy', 'beige'], base: ['white', 'black', 'lightgrey', 'navy', 'cream'],
    hat: ['black', 'white', 'navy', 'beige', 'grey', 'olive', 'brown'],
    watch: ['black', 'brown', 'tan', 'navy', 'white'],
    bracelet: type === 'leather' ? ['black', 'brown', 'tan', 'navy'] : ['black', 'brown', 'navy', 'white', 'olive', 'maroon', 'red'],
    necklace: ['black', 'brown', 'navy', 'white', 'olive', 'maroon', 'red'] }[slot] || SHIRT;
}

/** Pieces many people own or can find easily, most common first. Used for ideas beyond the closet. */
export const COMMON = {
  shirt: [
    ['tee', 'white black lightgrey navy charcoal olive beige lightblue maroon cream brown sage'],
    ['button', 'white lightblue navy black'],
    ['polo', 'navy white black'],
    ['sweatshirt', 'lightgrey navy black'],
    ['knit', 'navy beige charcoal'],
  ],
  pants: [
    ['jeans', 'denimdark black denim denimlight grey'],
    ['chinos', 'beige navy black olive charcoal lightgrey cream brown'],
    ['tailored', 'black charcoal navy lightgrey'],
    ['shorts', 'beige navy black olive'],
    ['sweats', 'grey black'],
  ],
  jacket: [
    ['overshirt', 'olive beige navy black brown'],
    ['denimjacket', 'denim denimdark black'],
    ['bomber', 'black navy olive'],
    ['ziphoodie', 'grey black navy'],
    ['leather', 'black brown'],
    ['blazer', 'navy grey black'],
    ['puffer', 'black navy olive'],
    ['coat', 'black camel navy'],
    ['cardigan', 'grey navy beige'],
  ],
  shoes: [
    ['sneakers', 'white black grey'],
    ['boots', 'brown black'],
    ['loafers', 'brown black'],
    ['dress', 'black brown'],
    ['sandals', 'brown black'],
  ],
};

export const typeOf = (item) => TYPES[item.slot][item.type];

/** The part that says "same thing": used for "I don't have it" and for finding doubles. */
export const keyOf = (item) => `${item.slot}:${item.type}:${item.color}`;

/** Fills in what wasn't chosen, so every item has the same fields. */
export function makeItem(slot, type, color, more = {}) {
  const t = TYPES[slot][type];
  const isMetal = COLORS[color].family === 'metal';
  if (t.metal && !METALS.includes(color)) color = color === 'yellow' ? 'gold' : 'silver';
  else if (!t.metal && isMetal) [color] = colorsFor(slot, type);
  const item = { slot, type, color, ...more };
  if (t.neck && !item.neck) item.neck = 'round';
  if (!t.neck) delete item.neck;
  const patterns = patternsFor(slot, type);
  if (patterns) { if (!patterns.includes(item.pattern)) item.pattern = 'plain'; } else delete item.pattern;
  if (['shirt', 'pants', 'jacket'].includes(slot)) { if (!FITS.includes(item.fit)) item.fit = 'regular'; } else delete item.fit;
  return item;
}
