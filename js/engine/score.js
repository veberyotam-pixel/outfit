// Gives an outfit a score from 1 to 10 and says what holds it back.
// The reasons behind every rule are in research/style-rules.md.
import { COLORS, diff, isStrong, isLight, isDark } from './colors.js';
import { typeOf } from './items.js';
import { SHIRT_PANTS, JACKET_PANTS, SHOES_PANTS, DRESS_SHOES_PANTS } from './charts.js';
import { dressyMix, seasonMix, fitIssues, smallThings, occasionIssues, visibleShirt } from './style.js';

const START = 7.6; // a clean outfit with nothing wrong and nothing special

const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const round1 = (x) => Math.round(x * 10) / 10;

/** Points lost for a match of this quality (1 = nothing lost, 0 = a clash). Small flaws cost little, clear mistakes a lot. */
const loss = (quality, weight) => weight * 7.6 * (1 - clamp(quality)) ** 1.5;

// ---------- color pairs ----------

const CLASHES = new Set(['green|red', 'orange|pink', 'purple|yellow', 'purple|red', 'green|orange', 'orange|red', 'orange|purple', 'green|pink', 'green|purple']);
const clashes = (A, B) => CLASHES.has([A.family, B.family].sort().join('|'));

// Shades that belong together. Two of them look planned when one is clearly lighter.
const SCALES = [
  ['black', 'charcoal', 'grey', 'lightgrey'],
  ['navy', 'denimdark', 'blue', 'denim', 'denimlight', 'lightblue'],
  ['brown', 'tan', 'camel', 'beige', 'cream'],
];
const sameScale = (a, b) => SCALES.some((s) => s.includes(a) && s.includes(b));
const GREYS = SCALES[0];

/** The most a strong (or loud) color can get next to a calm one. */
function strongLimit(strong, calm) {
  const loud = strong.kind === 'l';
  if (sameScale(strong.id, calm.id)) return 0.88;
  if (calm.id === 'white') return loud ? 0.8 : 0.95;
  if (['navy', 'charcoal', 'black', 'denimdark', 'denim'].includes(calm.id)) return loud ? 0.72 : 0.92;
  if (calm.family === 'grey' || calm.id === 'denimlight') return loud ? 0.5 : 0.86;
  if (calm.id === 'cream') return loud ? 0.55 : 0.85;
  if (calm.family === 'earth' && calm.L > 60) return loud ? 0.28 : 0.7;
  if (calm.id === 'brown' && strong.family === 'green') return loud ? 0.3 : 0.75; // the colors of a forest
  if (calm.id === 'olive' && strong.family === 'yellow') return 0.75;
  if (calm.family === 'earth' || calm.id === 'olive') return loud ? 0.2 : 0.4;
  return loud ? 0.35 : 0.5;
}

/** Soft colors sit well on white and on light neutrals, and two light soft colors sit well together. */
function softPair(A, B) {
  if (A.kind !== 'm') return 0;
  if (B.id === 'white') return 0.88;
  if (['cream', 'beige', 'lightgrey', 'denimlight'].includes(B.id)) return A.family === 'yellow' ? 0 : 0.82;
  return B.kind === 'm' && A.L > 65 && B.L > 65 && A.family !== B.family ? 0.85 : 0;
}

/** How well two colors work together when no guide covers them. */
export function pair(a, b) {
  const A = COLORS[a];
  const B = COLORS[b];
  if (a === b) {
    if (a === 'black') return 0.9;
    if (isStrong(a)) return 0.2;
    return a === 'white' || a === 'cream' ? 0.45 : 0.3;
  }
  let q = Math.max(clamp(0.33 + diff(a, b) / 55), softPair(A, B), softPair(B, A));
  if (sameScale(a, b) && diff(a, b) >= 14) q = Math.max(q, 0.85);
  const strongA = isStrong(a);
  const strongB = isStrong(b);
  if (!strongA && !strongB) return q;
  if (strongA && strongB) return Math.min(q, clashes(A, B) ? 0.1 : 0.25);
  const [strong, calm] = strongA ? [A, B] : [B, A];
  if (clashes(A, B)) return Math.min(q, calm.id === 'olive' ? 0.5 : calm.L > 70 ? 0.45 : 0.2);
  return Math.min(q, strongLimit(strong, calm));
}

// Colors the guides rarely name, and the ones they behave like.
const LIKE = { grey: ['lightgrey', 'charcoal'], camel: ['beige'], tan: ['camel', 'beige'], green: ['darkgreen'], denimdark: ['denim'], denimlight: ['denim'] };
const LIKE_SHIRT = { ...LIKE, denimlight: ['lightblue', 'denim'], camel: ['tan'], tan: ['camel', 'brown'] };

/** What the guides say about a pair: [0..1, how many guides], or nothing. */
function guides(pants, shirt) {
  const exact = SHIRT_PANTS[pants]?.[shirt];
  if (pants === shirt || exact?.[1] >= 3) return exact || null;
  const found = [];
  for (const p of [pants, ...(LIKE[pants] || [])]) {
    for (const s of [shirt, ...(LIKE_SHIRT[shirt] || [])]) {
      // Borrow from a similar pair only if its two colors are about as far apart.
      if (p === pants && s === shirt) continue;
      if (p !== s && SHIRT_PANTS[p]?.[s] && Math.abs(diff(p, s) - diff(pants, shirt)) <= 12) found.push(SHIRT_PANTS[p][s]);
    }
  }
  if (!found.length) return exact || null;
  const mean = (i) => found.reduce((sum, f) => sum + f[i], 0) / found.length;
  const [likes, voices] = [mean(0), mean(1) / 2];
  if (!exact) return [likes, voices];
  return [(exact[0] * exact[1] + likes * voices) / (exact[1] + voices), exact[1] + voices];
}

/** Shirt color on pants color, 0..1. The more guides agree, the more they count. */
export function shirtOnPants(shirt, pants) {
  let rule = pair(shirt, pants);
  if (['black', 'charcoal', 'grey'].includes(shirt) && COLORS[pants].family === 'denim') rule = Math.max(rule, 0.85); // greys are easy with blue jeans
  const said = guides(pants, shirt);
  if (!said) return rule;
  const trust = said[1] / (said[1] + 2);
  return trust * said[0] + (1 - trust) * rule;
}

const isSuit = (jacket, pants) => jacket.type === 'blazer' && pants.type === 'tailored' && jacket.color === pants.color;
const isSweatSet = (top, pants) => ['hoodie', 'sweatshirt', 'ziphoodie', 'wind'].includes(top.type) && pants.type === 'sweats' && top.color === pants.color;

function jacketOnPants({ jacket, pants, shirt }) {
  const j = jacket.color;
  const p = pants.color;
  if (isSuit(jacket, pants)) return isStrong(j) ? 0.5 : ['navy', 'charcoal', 'grey'].includes(j) ? 1 : 0.88;
  if (isSweatSet(jacket, pants)) return 0.9;
  if (typeOf(jacket).denim && typeOf(pants).denim && j === p) return j === 'black' ? 0.92 : 0.32;
  // How well the shirt separates the jacket from the pants. A closed jacket leaves nothing in between.
  const split = shirt ? Math.min(diff(shirt.color, j), diff(shirt.color, p)) : 0;
  if (j === p && j !== 'black') {
    if (jacket.type === 'blazer' || j === 'olive') return 0.25; // half a suit, or a uniform
    return 0.28 + 0.4 * clamp((split - 25) / 20);
  }
  const layered = JACKET_PANTS[j]?.[p] ?? pair(j, p);
  if (diff(j, p) >= 24 || (GREYS.includes(j) && GREYS.includes(p))) return shirt ? layered : (layered + shirtOnPants(j, p)) / 2;
  // Two close colors need something between them. When the guides like the pair, it matters less.
  const most = shirt && layered >= 0.85 ? 0.15 : isLight(j) && isLight(p) ? 0.12 : 0.45;
  return layered - most * clamp(1 - split / 35);
}

const BLUES = SCALES[1];

function jacketOnShirt({ jacket, shirt }) {
  const j = jacket.color;
  const s = shirt.color;
  if (j === s) {
    if (typeOf(jacket).denim && COLORS[j].family === 'denim') return 0.2; // a denim shirt under the same denim
    return j === 'black' ? 0.92 : isLight(j) ? 0.72 : 0.5;
  }
  if (isStrong(s) || isStrong(j)) {
    const blueDenim = typeOf(jacket).denim && COLORS[j].family === 'denim';
    return Math.min(pair(j, s), blueDenim ? (COLORS[s].kind === 'l' || s === 'red' ? 0.25 : 0.55) : 1);
  }
  if (BLUES.includes(j) && BLUES.includes(s) && diff(j, s) < 14) return 0.5; // navy under dark denim turns into one block
  return Math.max(clamp(0.5 + diff(j, s) / 50), GREYS.includes(j) && GREYS.includes(s) ? 0.92 : 0);
}

const BRIGHT_SHOES = new Set(['pink', 'lavender', 'mint', 'lightblue', 'lightgreen', 'mustard', 'rust', 'teal']); // soft on a shirt, loud on the feet

function shoesOnPants({ shoes, pants, shirt, jacket, hat }) {
  const h = shoes.color;
  const p = pants.color;
  const dressy = ['loafers', 'dress'].includes(shoes.type);
  let q = (dressy ? DRESS_SHOES_PANTS[h]?.[p] : undefined) ?? SHOES_PANTS[h]?.[p];
  if (q === undefined) {
    const [H, P] = [COLORS[h], COLORS[p]];
    if (h === p) q = 0.38; // shoes that vanish into the pants
    else if (isStrong(h) && isStrong(p)) q = 0.3;
    else if (isStrong(h)) q = P.id === 'brown' ? 0.32 : shoes.type === 'running' ? 0.5 : 0.6; // guides want bright shoes gone, most of all with brown
    else if (BRIGHT_SHOES.has(h)) q = P.id === 'brown' ? 0.32 : 0.65;
    else if (isStrong(p)) q = 0.8;
    else q = clamp(0.5 + diff(h, p) / 60);
  }
  // Brown shoes are fine with black jeans, less so with black chinos, and wrong with black dress pants.
  if (p === 'black' && pants.type !== 'tailored' && ['brown', 'tan', 'camel'].includes(h)) q = Math.max(q, (typeOf(pants).denim ? 0.85 : 0.6) - (h === 'brown' ? 0 : typeOf(pants).denim ? 0.15 : 0.2));
  if (h === 'black' && shoes.type === 'boots' && ['beige', 'tan', 'camel'].includes(p)) q = Math.min(q, 0.38); // black shoes look heavy with khaki
  const repeated = [shirt, jacket, hat].some((i) => i && i.color === h);
  return repeated ? q + (1 - q) * 0.6 : q;
}

// ---------- the whole look ----------

const FREE = new Set(['white', 'black', 'grey', 'denim']); // easy to add, not counted as colors

function tooManyColors(seen) {
  const strongIn = (list) => new Set(list.filter((i) => isStrong(i.color)).map((i) => COLORS[i.color].family)).size;
  const strong = strongIn(seen);
  // Two strong clothes already lose points as a pair. Count them again only when the shoes or the hat add one more.
  if (strong >= 2 && strong > strongIn(seen.filter((i) => ['shirt', 'jacket', 'pants'].includes(i.slot)))) return { quality: 0.25, code: 'twoStrong' };
  const families = new Set(seen.map((i) => COLORS[i.color].family).filter((f) => !FREE.has(f)));
  const main = new Set(seen.filter((i) => ['shirt', 'jacket', 'pants'].includes(i.slot) && (COLORS[i.color].kind !== 'n' || i.color === 'olive')).map((i) => COLORS[i.color].family));
  if (main.size >= 3) return { quality: 0.45, code: 'manyColors' }; // three real colors at once
  if (families.size >= 5) return { quality: 0.45, code: 'manyColors' };
  if (families.size === 4) return { quality: 0.72, code: 'manyColors' };
  return null;
}

const PATTERN_SIZE = { stripes: 1, check: 2, print: 3 };

function patternMix(pieces) {
  const p = pieces.filter((i) => PATTERN_SIZE[i.pattern]);
  if (p.length < 2) return null;
  if (p.length > 2) return { quality: 0.05, slots: p.map((i) => i.slot) };
  const [a, b] = p.map((i) => PATTERN_SIZE[i.pattern]).sort();
  const layered = p.some((i) => i.slot === 'jacket');
  // Stripes under a checked jacket is the mix guides recommend. Two of a kind only work in very different sizes.
  // Stripes with checked pants fight each other, unless the stripes are very fine. A print under an open checked shirt splits the guides.
  const quality = a === b ? [0.4, layered ? 0.42 : 0.25, 0.1][a - 1] : a === 1 ? (layered ? 0.9 : 0.42) : layered ? 0.5 : 0.35;
  return { quality, slots: p.map((i) => i.slot) };
}

// ---------- the score ----------

/** Adds up costs: the biggest counts in full, the others less and less. */
const addUp = (costs, share) => costs.reduce((sum, c, i) => sum + c * (share[i] ?? share.at(-1)), 0);

/** Problems with small things. They cost little, but they're easy to fix, so the app mentions them. */
export const isSmall = new Set(['baseShows', 'beltShoes', 'socksSandals', 'socksDress', 'socksShorts', 'socksLoafers', 'hatDressy', 'hatSame', 'watchSport', 'jewelMix', 'jewelCasual', 'jewelMany']);
const isPlace = new Set(['occasion', 'loudWork', 'blackWork', 'whiteEvent', 'tooDressy', 'schoolShirt']);

/**
 * outfit: { shirt, pants, jacket, open, shoes, base, socks, belt, hat, watch, bracelet, necklace, ring }, each piece optional.
 * Returns { score, issues, plus }. issues are sorted, the biggest problem first.
 */
export function score(outfit, occasion = null) {
  const shirt = visibleShirt(outfit);
  const { pants, jacket, shoes, hat, open } = outfit;
  const seen = { ...outfit, shirt };
  const issues = [];
  const plus = [];
  const issue = (code, quality, weight, slots, more = {}) => {
    const cost = loss(quality, weight);
    if (cost >= 0.05) issues.push({ code, cost, slots, ...more });
  };
  const good = (code, points) => plus.push({ code, points });
  // Stripes or checks in a strong color are calmer than one plain block of it.
  const calmer = (q, ...items) => (items.some((i) => isStrong(i.color) && PATTERN_SIZE[i.pattern] <= 2) ? q + (1 - q) * 0.35 : q);

  // Light shoes help two dark colors that sit too close.
  const lift = (a, b, q, by = 0.1) => (q < 0.75 && shoes && isLight(shoes.color) && isDark(a) && isDark(b) && !isStrong(a) && !isStrong(b) ? q + by : q);
  const pairIssue = (q, weight, x, y) => {
    const a = x.color;
    const b = y.color;
    const A = COLORS[a];
    const B = COLORS[b];
    let code = 'close';
    if (a === b) code = 'same';
    else if (clashes(A, B) && (isStrong(a) || isStrong(b))) code = 'clash';
    else if (isStrong(a) || isStrong(b)) code = 'strong';
    else if (diff(a, b) > 30) code = 'pair';
    else if (isDark(a) && isDark(b)) code = 'dark';
    issue(code, q, weight, [x.slot, y.slot], { a, b });
  };

  if (shirt && pants) {
    let main = lift(shirt.color, pants.color, shirtOnPants(shirt.color, pants.color));
    const near = !isStrong(shirt.color) && !isStrong(pants.color);
    if (typeOf(pants).denim && COLORS[pants.color].family === 'denim' && main < 0.6) main += 0.08; // a different fabric helps
    if (near && shirt.pattern && !['plain', 'logo'].includes(shirt.pattern)) main += (1 - main) * 0.75; // a pattern sets the shirt apart, and guides say to repeat one of its colors in the pants
    if (jacket && near) {
      // A jacket in a clearly different color frames a shirt and pants that are close.
      const frame = Math.min(diff(jacket.color, shirt.color), diff(jacket.color, pants.color));
      main += (1 - main) * 0.7 * clamp((frame - 12) / 20);
    }
    if (isSweatSet(shirt, pants)) main = Math.max(main, 0.9);
    pairIssue(calmer(main, shirt, pants), jacket ? 0.9 : 1, shirt, pants);
  }
  if (jacket && pants) pairIssue(calmer(lift(jacket.color, pants.color, jacketOnPants({ ...outfit, shirt }), 0.05), jacket, pants), shirt ? 0.68 : 1, jacket, pants);
  if (jacket && shirt) pairIssue(calmer(jacketOnShirt({ jacket, shirt }), jacket, shirt), 0.72, shirt, jacket);
  // Yellow, red or purple jeans: guides say to stay with blue, black or grey.
  if (pants && typeOf(pants).denim && isStrong(pants.color) && pants.color !== 'blue') issue('loudJeans', COLORS[pants.color].kind === 'l' ? 0.35 : 0.45, 0.8, ['pants']);
  if (shoes && pants) issue('shoes', shoesOnPants(seen), 0.75, ['shoes', 'pants'], { a: shoes.color, b: pants.color });

  const pieces = [shirt, jacket, pants].filter(Boolean);
  const colors = tooManyColors([...pieces, shoes, hat].filter(Boolean));
  if (colors) issue(colors.code, colors.quality, 0.8, [...pieces, shoes].filter(Boolean).map((i) => i.slot));
  const mix = patternMix(pieces);
  if (mix) issue('patterns', mix.quality, 0.9, mix.slots);
  // A check or a print wants quiet company: a plain piece in a strong color fights it.
  const busy = pieces.filter((i) => PATTERN_SIZE[i.pattern] >= 2);
  const loud = [shirt, jacket].filter((i) => i && isStrong(i.color) && !PATTERN_SIZE[i.pattern]);
  if (busy.length && loud.length) issue('patternStrong', 0.55, 0.8, [loud[0].slot, busy[0].slot]);
  // Torn jeans already draw the eye. With a print or checks on top there are two things shouting.
  if (busy.length && pants?.pattern === 'ripped') issue('twoLoud', 0.6, 0.85, [busy[0].slot, 'pants']);
  // A red check with faded jeans or work boots is the lumberjack costume.
  const redCheck = [shirt, jacket].find((i) => i?.pattern === 'check' && i.color === 'red');
  if (redCheck && pants) {
    const boots = typeOf(pants).denim && shoes?.type === 'boots' && ['brown', 'tan', 'camel'].includes(shoes.color);
    const faded = typeOf(pants).denim && pants.color === 'denimlight';
    if (boots || faded) issue('redCheck', boots && faded ? 0.4 : 0.6, 0.85, [redCheck.slot, boots && !faded ? 'shoes' : 'pants']);
  }

  for (const f of fitIssues({ shirt, jacket, pants, under: outfit.shirt })) issue(f.code, f.quality, 0.85, f.slots);
  const dressy = dressyMix(outfit);
  if (dressy) issue('dressy', dressy.quality, 0.85, dressy.slots);
  const season = seasonMix(outfit);
  if (season) issue('season', season.quality, 0.85, season.slots);
  if (occasion) issues.push(...occasionIssues(outfit, occasion));

  // What lifts a plain outfit.
  if (jacket && shirt) good('layer', jacket.color === pants?.color || jacket.color === shirt.color ? 0.3 : open ? 0.6 : 0.45);
  const accents = new Set(pieces.filter((i) => COLORS[i.color].kind !== 'n').map((i) => COLORS[i.color].family));
  if (accents.size === 1) good('accent', { m: 0.45, b: 0.35, l: 0.2 }[pieces.map((i) => COLORS[i.color].kind).find((k) => k !== 'n')]);
  if (shoes && [shirt, jacket].some((i) => i && i.color === shoes.color)) good('repeat', 0.25);
  const patterned = pieces.filter((i) => PATTERN_SIZE[i.pattern]);
  if (patterned.length === 1) good('pattern', patterned[0].pattern === 'print' ? 0.1 : 0.2);
  if (shirt && pants) {
    const said = SHIRT_PANTS[pants.color]?.[shirt.color];
    if (said && said[0] >= 0.95 && said[1] >= 5) good('classic', 0.25);
    if (diff(shirt.color, pants.color) >= 45) good('contrast', 0.1);
  }
  if (shoes && typeOf(shoes).level >= 2.3 && !issues.some((i) => i.slots.includes('shoes') && i.cost > 0.5)) good('goodShoes', 0.15);

  let small = 0;
  const tiny = new Set();
  for (const s of smallThings(outfit)) {
    small += s.points;
    if (s.points < 0) issues.push({ code: s.code, cost: -s.points, slots: s.slots });
    else { tiny.add(s.code); good(s.code, s.points); }
  }
  small = clamp(small, -0.5, 0.5);

  issues.sort((x, y) => y.cost - x.cost);
  const big = issues.filter((i) => !isSmall.has(i.code));
  const costs = (place) => big.filter((i) => isPlace.has(i.code) === place).map((i) => i.cost);
  // Looks: the biggest problem in full, the next by half, the rest less. Every piece that doesn't suit the place adds up.
  const looks = addUp(costs(false), [1, 0.5, 0.35, 0.25]);
  const place = addUp(costs(true), [1, 0.75, 0.6, 0.5]);
  const lost = Math.max(looks, place) + 0.6 * Math.min(looks, place);
  const gained = plus.filter((p) => !tiny.has(p.code)).reduce((sum, p) => sum + p.points, 0);
  const keep = clamp(1 - (big[0]?.cost || 0) / 3.2); // extras can't hide a real mistake
  const cap = Math.min(10, ...issues.map((i) => i.cap ?? 10));
  return { score: round1(clamp(START + gained * keep + small - lost, 1, cap)), issues, plus };
}

/** The whole number shown on the tape. */
export const shown = (s) => Math.max(1, Math.min(10, Math.round(s)));
