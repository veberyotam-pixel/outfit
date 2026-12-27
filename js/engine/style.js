// Everything that isn't color: how dressy pieces are, which ones belong together, seasons, places and small extras.
// The reasons behind every rule are in research/style-rules.md.
import { COLORS, isStrong, isLight, isDark } from './colors.js';
import { typeOf } from './items.js';

const clamp = (x) => Math.max(0, Math.min(1, x));
const is = (item, ...types) => !!item && types.includes(item.type);
const isShorts = (item) => !!item && !!typeOf(item).shorts;

/** What you can actually see. A closed jacket hides the shirt, except a blazer or a cardigan. */
export const visibleShirt = (o) => (o.jacket && !o.open && !typeOf(o.jacket).showsShirt ? null : o.shirt || null);

// ---------- how dressy ----------

/** How dressy a piece is, 0 to 4. */
export function levelOf(item) {
  let l = typeOf(item).level ?? 2;
  if (item.pattern === 'ripped') l -= 0.8;
  if (item.pattern === 'print') l -= 0.3;
  return l;
}

/** Dress shoes with jeans: black ones look wrong with blue jeans, brown ones can work, black or grey jeans are fine. */
function dressShoesWithJeans(shoes, jeans) {
  if (COLORS[jeans.color].family !== 'denim') return 0.88;
  return ['black', 'charcoal'].includes(shoes.color) ? 0.25 : 0.6;
}

/** A blazer with jeans is a classic. Torn jeans pull it down, and a black one over blue jeans looks like it lost its suit. */
function blazerWithJeans(blazer, jeans) {
  if (jeans.pattern === 'ripped') return 0.4;
  if (jeans.color === 'denimlight') return 0.68; // light denim is weekend wear, guides want a dark wash here
  return blazer.color === 'black' && COLORS[jeans.color].family === 'denim' ? 0.75 : 1;
}

/** Quiet running shoes can pass for retro sneakers. Bright ones look like they came from the gym. */
const running = (quiet, bright) => (a, b) => (isStrong([a, b].find((i) => i.slot === 'shoes').color) ? bright : quiet);

// Pairs the guides talk about directly: 1 = fine, 0 = a clear mistake.
// Pairs that aren't here go by how far apart they are on the dressy scale.
const TOGETHER = {
  'shoes pants': {
    sneakers: { tailored: 0.82 },
    running: { tailored: 0.1, chinos: running(0.32, 0.2), jeans: running(0.75, 0.45), cargo: running(0.9, 0.7), shorts: 0.85, jeanshorts: 0.75, sweats: 0.95 },
    boots: { sweats: 0.65 },
    loafers: { sweats: 0.42, cargo: 0.85, shorts: 1, jeanshorts: 0.75 },
    dress: { jeans: dressShoesWithJeans, chinos: (shoes) => (shoes.color === 'black' ? 0.85 : 1), cargo: 0.45, sweats: 0.1, shorts: 0.12, jeanshorts: 0.1 },
    sandals: { tailored: 0.3, chinos: 0.5, jeans: 0.6, cargo: 0.7, sweats: 0.5 },
    slides: { tailored: 0.05, chinos: 0.22, jeans: 0.32, cargo: 0.45, sweats: 0.65 },
  },
  'shirt pants': {
    tee: { tailored: 0.92 },
    longtee: { tailored: 0.95 },
    button: { sweats: 0.38, cargo: 0.75, jeans: (shirt, pants) => (pants.pattern === 'ripped' ? 0.55 : 1) },
    buttonshort: { sweats: 0.5 },
    polo: { sweats: 0.85 },
    sweatshirt: { tailored: 0.75 },
    hoodie: { tailored: 0.6 },
    tank: { tailored: 0.2, chinos: 0.6 },
  },
  'jacket pants': {
    blazer: { jeans: blazerWithJeans, sweats: 0.35, shorts: 0.85, jeanshorts: 0.5, cargo: 0.7 },
    coat: { sweats: 0.85 },
    leather: { sweats: (jacket, pants) => (pants.fit === 'loose' ? 0.25 : 0.72), jeans: (jacket, pants) => (pants.pattern === 'ripped' ? 0.3 : 1) }, // five leather guides warn against torn jeans here
    denimjacket: { tailored: 0.75 },
    puffer: { tailored: 0.62 },
    ziphoodie: { tailored: 0.45 },
    wind: { tailored: 0.45 },
  },
  'jacket shoes': {
    blazer: { running: 0.25, sandals: 0.25, slides: 0.05 },
    coat: { running: (coat, shoes, o) => (is(o.pants, 'sweats') ? 0.35 : running(0.75, 0.3)(coat, shoes)), sandals: 0.1, slides: 0.1 },
    overshirt: { sandals: 0.95, slides: 0.8 }, // an open linen shirt at the beach
    denimjacket: { dress: 0.92 },
    leather: { running: running(0.38, 0.25) },
  },
  'shirt shoes': {
    tee: { dress: 0.7 },
    button: { running: running(0.42, 0.3) },
    hoodie: { loafers: 0.65, dress: 0.25 },
    sweatshirt: { dress: 0.5 },
  },
  'shirt jacket': {
    tee: { blazer: (tee) => (tee.pattern === 'print' ? 0.5 : 1) },
    buttonshort: { blazer: 0.62 },
    hoodie: { blazer: 0.5 },
    sweatshirt: { blazer: 0.65 },
    tank: { blazer: 0.4 },
  },
};

const ALLOWED = { 'shoes pants': 1.6, 'shirt pants': 2.2, 'jacket pants': 2.1, 'jacket shoes': 2, 'shirt shoes': 2.2, 'shirt jacket': 2.6 };
const step = (distance, allowed) => (distance <= allowed ? 1 : clamp(1 - (distance - allowed) * 0.75));

/** Dressy pieces next to sporty ones. Returns the worst pair. */
export function dressyMix(o) {
  let worst = null;
  for (const slots in TOGETHER) {
    const [a, b] = slots.split(' ').map((s) => o[s]);
    if (!a || !b) continue;
    const known = TOGETHER[slots][a.type]?.[b.type];
    const quality = typeof known === 'function' ? known(a, b, o) : known ?? step(Math.abs(levelOf(a) - levelOf(b)), ALLOWED[slots]);
    if (!worst || quality < worst.quality) worst = { quality, slots: [a.slot, b.slot] };
  }
  return worst;
}

// ---------- seasons ----------

/** Winter pieces with summer pieces. Returns the worst pair. */
export function seasonMix({ shirt, pants, jacket, shoes, hat }) {
  const found = [];
  const say = (quality, ...slots) => found.push({ quality, slots });
  if (isShorts(pants)) {
    if (jacket) say(typeOf(jacket).heavy ? 0.1 : 0.88, 'jacket', 'pants');
    if (is(shirt, 'knit')) say(0.6, 'shirt', 'pants');
    if (is(shoes, 'boots')) say(['black', 'charcoal'].includes(shoes.color) ? 0.35 : 0.55, 'shoes', 'pants'); // light suede ones can work
    if (is(hat, 'beanie')) say(shirt && typeOf(shirt).short ? 0.55 : 0.8, 'hat', 'pants');
  }
  if (is(hat, 'beanie') && is(shirt, 'tank')) say(0.2, 'hat', 'shirt');
  if (shoes && typeOf(shoes).toes && jacket) say(typeOf(jacket).heavy ? 0.1 : is(jacket, 'overshirt') ? 0.95 : 0.6, 'shoes', 'jacket');
  return found.sort((x, y) => x.quality - y.quality)[0];
}

// ---------- fit ----------

const FIT_TABLE = {
  slim: { slim: 0.82, regular: 1, loose: 0.9 },
  regular: { slim: 1, regular: 1, loose: 1 },
  loose: { slim: 0.8, regular: 1, loose: 0.72 },
};

/** Wide with wide, or tight with tight. One wide piece is easy, two are harder, three hide the shape. */
export function fitIssues({ shirt, jacket, pants, under }) {
  const out = [];
  const say = (code, quality, ...slots) => out.push({ code, quality, slots });
  const loose = (i) => i?.fit === 'loose';
  const top = shirt || jacket;
  if (loose(shirt) && loose(jacket) && loose(pants)) say('fitLoose', 0.25, 'shirt', 'jacket', 'pants');
  else if (loose(jacket) && loose(pants)) say('fitLoose', is(jacket, 'coat') ? 0.25 : 0.5, 'jacket', 'pants');
  else if (loose(jacket) && pants?.fit === 'slim') say('fitLoose', is(jacket, 'blazer') ? 0.5 : 0.72, 'jacket', 'pants');
  else if (loose(top) && loose(pants) && (is(pants, 'sweats') || isShorts(pants))) say('fitLoose', 0.55, top.slot, 'pants'); // nothing holds a shape
  else if (top?.fit && pants?.fit) say(loose(top) ? 'fitLoose' : 'fitSlim', FIT_TABLE[top.fit][pants.fit], top.slot, 'pants');
  if (jacket?.fit === 'slim' && loose(under)) say('fitUnder', 0.8, 'shirt', 'jacket');
  return out;
}

// ---------- small extras ----------

const leatherFamily = (c) => (['brown', 'tan', 'camel'].includes(c) ? 'brown' : c);

/** Jewelry, with the watch: metals that match, three pieces at most, and no beads with a suit. */
function jewelry(o, add) {
  const necklace = visibleShirt(o) ? o.necklace : null;
  const worn = [o.watch, o.bracelet, necklace, o.ring].filter(Boolean);
  if (!worn.some((i) => i.slot !== 'watch')) return;
  const dressy = is(o.shoes, 'dress') || (is(o.jacket, 'blazer') && is(o.pants, 'tailored'));
  const casual = worn.find((i) => typeOf(i).casual);
  if (dressy && casual) return add('jewelCasual', -0.25, casual.slot);
  if (worn.length > 3) return add('jewelMany', -0.2, ...worn.map((i) => i.slot));
  // Silver with gold, or a brown strap with a black one. Black metal goes with both.
  const metals = worn.filter((i) => typeOf(i).metal && i.color !== 'black');
  const leather = worn.filter((i) => i.type === 'leather').map((i) => ({ ...i, color: leatherFamily(i.color) }));
  for (const [first, ...rest] of [metals, leather]) {
    const other = rest.find((i) => i.color !== first.color);
    if (other) return add('jewelMix', -0.15, first.slot, other.slot);
  }
  return add('jewelry', metals.length > 1 || leather.length > 1 ? 0.15 : 0.1, ...worn.map((i) => i.slot));
}

/** Small things: they move the score by half a point at most. */
export function smallThings(o) {
  const { shirt, pants, shoes, base, socks, belt, hat, watch, jacket } = o;
  const out = [];
  const add = (code, points, ...slots) => out.push({ code, points, slots });
  const dressyShoes = is(shoes, 'loafers', 'dress', 'boots');
  // A round undershirt shows in a V-neck, and at the open collar of a button shirt. Under a V-neck sweater it's fine on a casual day.
  if (base && visibleShirt(o) && base.neck === 'round') {
    const dressy = is(shoes, 'dress') || is(jacket, 'blazer') || is(pants, 'tailored');
    if (shirt.neck === 'v' && (dressy || !is(shirt, 'knit', 'sweatshirt'))) add('baseShows', -0.3, 'base', 'shirt');
    else if (is(shirt, 'button')) add('baseShows', -0.2, 'base', 'shirt');
  }
  if (belt && dressyShoes) {
    if (leatherFamily(belt.color) === leatherFamily(shoes.color)) add('beltMatches', 0.2, 'belt', 'shoes');
    else add('beltShoes', -0.4, 'belt', 'shoes');
  } else if (belt) add('belt', 0.05, 'belt');
  if (socks && shoes) {
    if (typeOf(shoes).toes) add('socksSandals', -0.4, 'socks', 'shoes');
    else if (is(shoes, 'loafers', 'dress') && isLight(socks.color) && socks.type !== 'hidden') add('socksDress', -0.4, 'socks', 'shoes');
    else if (is(shoes, 'loafers', 'dress') && socks.type === 'ankle') add('socksLoafers', -0.3, 'socks', 'shoes');
    else if (isShorts(pants) && socks.type === 'ankle') add('socksShorts', -0.15, 'socks', 'pants');
    else add('socks', 0.05, 'socks');
  }
  if (hat) {
    if (hat.type !== 'beanie' && (is(jacket, 'blazer') || is(pants, 'tailored'))) add('hatDressy', -0.4, 'hat');
    else if (isStrong(hat.color) && shirt?.color === hat.color) add('hatSame', -0.2, 'hat', 'shirt');
    else add('hat', shoes?.color === hat.color ? 0.2 : 0.1, 'hat');
  }
  if (watch) {
    if (watch.type === 'sport' && (is(shoes, 'dress') || is(jacket, 'blazer'))) add('watchSport', -0.2, 'watch');
    else add('watch', 0.15, 'watch');
  }
  jewelry(o, add);
  return out;
}

// ---------- where you're going ----------

const CASUAL_TOPS = ['tee', 'longtee', 'sweatshirt', 'hoodie', 'tank'];

/** Points lost because a piece doesn't suit the place. Every such piece counts. */
export function occasionIssues(o, occasion) {
  const { shirt, pants, jacket, shoes, hat } = o;
  const out = [];
  const no = (cost, item, code = 'occasion') => out.push({ code, cost, slots: [item.slot], occasion });
  const has = (item, p) => item?.pattern === p;
  const casualTop = is(shirt, ...CASUAL_TOPS);

  if (occasion === 'school') {
    if (shirt?.pattern && shirt.pattern !== 'plain') out.push({ code: 'schoolShirt', cost: 3.6, cap: 4, slots: ['shirt'], occasion });
  }
  if (occasion === 'everyday') {
    const dressy = [shirt, pants, jacket, shoes].filter((i) => i && levelOf(i) >= 3.4);
    if (dressy.length >= 2) no(0.8, dressy[0], 'tooDressy');
  }
  if (occasion === 'out') {
    if (has(shirt, 'print') && casualTop) no(2.7, shirt);
    else if (is(shirt, 'tank')) no(2, shirt);
    else if (is(shirt, 'hoodie')) no(shirt.fit === 'loose' ? 1.4 : 0.5, shirt);
    else if (has(shirt, 'logo')) no(1, shirt);
    if (is(pants, 'sweats')) no(2.7, pants);
    else if (isShorts(pants)) no(casualTop ? 2.4 : 0.3, pants);
    else if (has(pants, 'ripped')) no(2.5, pants);
    else if (is(pants, 'cargo')) no(casualTop || !isDark(pants.color) ? 1.8 : 0.4, pants); // neat dark ones with a smart top can pass
    else if (is(pants, 'jeans') && pants.color === 'denimlight') no(0.4, pants);
    if (is(shoes, 'slides')) no(3, shoes);
    else if (is(shoes, 'running')) no(2.4, shoes);
    else if (is(shoes, 'sandals')) no(1, shoes);
  }
  if (occasion === 'work') {
    if (is(shirt, 'tank')) no(3, shirt);
    else if (has(shirt, 'print')) no(2.8, shirt);
    else if (is(shirt, 'hoodie')) no(2.7, shirt);
    else if (shirt && COLORS[shirt.color].kind === 'l') no(3, shirt, 'loudWork');
    else if (shirt?.color === 'red') no(2.7, shirt, 'loudWork');
    else if (shirt?.color === 'black' && pants?.color === 'black' && (!jacket || jacket.color === 'black')) no(2.6, shirt, 'blackWork');
    else if (is(shirt, 'sweatshirt')) no(0.6, shirt);
    else if (is(shirt, 'tee', 'longtee') && !is(jacket, 'blazer', 'cardigan')) no(0.4, shirt);
    if (is(pants, 'sweats')) no(3.4, pants);
    else if (has(pants, 'ripped')) no(3.2, pants);
    else if (isShorts(pants)) no(3, pants);
    else if (is(pants, 'cargo')) no(1.9, pants);
    else if (is(pants, 'jeans') && pants.color === 'denimlight') no(1.3, pants);
    if (is(jacket, 'ziphoodie')) no(1.6, jacket);
    if (is(shoes, 'slides')) no(3.2, shoes);
    else if (is(shoes, 'sandals')) no(2.8, shoes);
    else if (is(shoes, 'running')) no(2.4, shoes);
    if (is(hat, 'cap', 'bucket')) no(1.1, hat);
  }
  if (occasion === 'event') {
    const PALE = ['white', 'cream'];
    if (PALE.includes(pants?.color) && [shirt, jacket].filter(Boolean).every((i) => PALE.includes(i.color))) no(2.6, pants, 'whiteEvent');
    if (is(shirt, 'tank')) no(4, shirt);
    else if (is(shirt, 'hoodie', 'sweatshirt')) no(3, shirt);
    else if (has(shirt, 'print')) no(casualTop ? 3 : 0.9, shirt);
    else if (is(shirt, 'tee', 'longtee')) no(3, shirt);
    if (is(pants, 'sweats')) no(4, pants);
    else if (has(pants, 'ripped')) no(3.6, pants);
    else if (isShorts(pants)) no(3.2, pants);
    else if (is(pants, 'cargo')) no(2.6, pants);
    else if (is(pants, 'jeans')) no(isDark(pants.color) ? 1.3 : 2.1, pants);
    if (is(shoes, 'slides', 'sandals')) no(3.4, shoes);
    else if (is(shoes, 'running')) no(3, shoes);
    else if (is(shoes, 'sneakers')) no(0.6, shoes);
    if (is(jacket, 'ziphoodie')) no(2.8, jacket);
    else if (is(jacket, 'leather', 'denimjacket')) no(2.8, jacket);
    else if (is(jacket, 'wind', 'puffer', 'bomber')) no(1.5, jacket);
    if (is(hat, 'cap', 'bucket')) no(2, hat);
    else if (is(hat, 'beanie')) no(1.5, hat);
  }
  return out;
}
