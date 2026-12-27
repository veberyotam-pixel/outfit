// What is worth buying: the pieces that open the most new outfits with what you own.
import { score, shown } from './score.js';
import { levelOf } from './style.js';
import { COMMON, keyOf, makeItem, typeOf } from './items.js';
import { diff, isDark, isLight, isStrong, COLORS } from './colors.js';

const GOOD = 8;

/** Do these two do the same job in a closet? Beige and cream, yes. Navy and black, no. */
const near = (a, b) => (COLORS[a].family === COLORS[b].family ? diff(a, b) < 22 : COLORS[a].L > 88 && COLORS[b].L > 88);

const NOT_TO_BUY = new Set(['sweats', 'sandals', 'dress', 'tailored', 'blazer']); // only offered when a real product is listed

/** Everything the shopping list can offer: real products first, then common pieces. */
function offers(products) {
  const list = new Map();
  for (const p of products) {
    const item = makeItem(p.slot, p.type, p.color, { neck: p.neck, pattern: p.pattern, fit: p.fit });
    if (!list.has(keyOf(item))) list.set(keyOf(item), { item, product: p });
  }
  for (const [slot, types] of Object.entries(COMMON)) {
    for (const [type, colors] of types) {
      if (NOT_TO_BUY.has(type)) continue;
      for (const color of colors.split(' ')) {
        const item = makeItem(slot, type, color);
        if (!list.has(keyOf(item))) list.set(keyOf(item), { item, product: null });
      }
    }
  }
  return [...list.values()];
}

/**
 * Good outfits this piece makes with the closet. Shoes are picked for you, so each look counts once.
 * When shopping, shoes only count where they beat the ones you have.
 */
export function newLooks(item, closet, shopping = true) {
  const own = (slot) => (item.slot === slot ? [item] : closet.filter((i) => i.slot === slot));
  const shoes = own('shoes');
  const oldShoes = shopping && item.slot === 'shoes' ? closet.filter((i) => i.slot === 'shoes') : [];
  const looks = [];
  for (const shirt of own('shirt')) {
    for (const pants of own('pants')) {
      for (const jacket of item.slot === 'jacket' ? [item] : [null, ...own('jacket')]) {
        let best = null;
        for (const s of shoes.length ? shoes : [null]) {
          const look = { shirt, pants, open: !!jacket };
          if (jacket) look.jacket = jacket;
          if (s) look.shoes = s;
          const points = score(look).score;
          if (!best || points > best.score) best = { look, score: points };
        }
        if (shown(best.score) < GOOD) continue;
        if (oldShoes.some((s) => score({ ...best.look, shoes: s }).score > best.score - 0.2)) continue;
        looks.push(best);
      }
    }
  }
  return looks.sort((a, b) => b.score - a.score);
}

/** The one thing most worth fixing in the closet, as a code for the headline. */
export function gapIn(closet) {
  const of = (slot) => closet.filter((i) => i.slot === slot);
  const [shirts, pants, jackets, shoes] = ['shirt', 'pants', 'jacket', 'shoes'].map(of);
  if (!shoes.length) return { code: 'noShoes', slot: 'shoes' };
  if (!jackets.length) return { code: 'noJacket', slot: 'jacket' };
  const long = pants.filter((i) => !typeOf(i).shorts);
  if (long.length >= 2 && long.every((i) => isDark(i.color) || i.color === 'denim')) return { code: 'darkPants', slot: 'pants' };
  if (shirts.length >= 3 && shirts.every((i) => isDark(i.color))) return { code: 'darkShirts', slot: 'shirt' };
  if (long.length < 3 && shirts.length >= 4) return { code: 'fewPants', slot: 'pants' };
  if (shoes.length === 1) return { code: 'oneShoes', slot: 'shoes' };
  if (shirts.length < 4) return { code: 'fewShirts', slot: 'shirt' };
  if (shirts.length >= 5 && shirts.every((i) => !isStrong(i.color) && COLORS[i.color].kind === 'n')) return { code: 'noColor', slot: 'shirt' };
  if (jackets.length === 1) return { code: 'oneJacket', slot: 'jacket' };
  return { code: 'more', slot: null };
}

/** Does this piece fill the gap in the headline? */
function fills(gap, item) {
  if (gap.slot !== item.slot) return false;
  if (gap.code === 'darkPants' && typeOf(item).shorts) return false;
  if (gap.code === 'darkPants' || gap.code === 'darkShirts') return isLight(item.color) || COLORS[item.color].L > 55;
  if (gap.code === 'noColor') return COLORS[item.color].kind !== 'n';
  return true;
}

/**
 * Ranked shopping ideas: [{ item, product, count, look }], at most two per slot.
 * Empty until there is at least one shirt and one pair of pants to build on.
 */
export function whatToBuy({ closet, products = [], limit = 6 }) {
  const has = (slot) => closet.some((i) => i.slot === slot);
  if (!has('shirt') || !has('pants')) return { gap: null, items: [] };
  const owned = new Set(closet.map(keyOf));
  const gap = gapIn(closet);
  // Stay close to how dressy the closet already is.
  const usual = (slot) => {
    const l = closet.filter((i) => i.slot === slot).map(levelOf);
    return l.length ? l.reduce((a, b) => a + b, 0) / l.length : 1.8;
  };
  const ranked = [];
  for (const { item, product } of offers(products)) {
    if (owned.has(keyOf(item))) continue;
    // A color you already have in this kind of piece adds little.
    const twin = closet.some((i) => i.slot === item.slot && near(i.color, item.color) && Math.abs(levelOf(i) - levelOf(item)) < 1);
    const looks = newLooks(item, closet);
    if (!looks.length) continue;
    const quality = looks.slice(0, 8).reduce((sum, l) => sum + l.score, 0) / Math.min(looks.length, 8);
    const value = looks.length * (fills(gap, item) ? 2.2 : 1) * (twin ? 0.4 : 1) * (product ? 1.25 : 1) * (1 + (quality - 8) * 0.25)
      / (1 + 0.7 * Math.abs(levelOf(item) - usual(item.slot)));
    ranked.push({ item, product, count: looks.length, look: looks[0].look, value });
  }
  ranked.sort((a, b) => b.value - a.value);
  const perSlot = {};
  const items = [];
  for (const r of ranked) {
    const n = perSlot[r.item.slot] || 0;
    if (n >= (r.item.slot === 'shoes' ? 1 : 2) || items.length >= limit) continue;
    if (items.some((i) => i.item.slot === r.item.slot && near(i.item.color, r.item.color))) continue;
    perSlot[r.item.slot] = n + 1;
    items.push(r);
  }
  return { gap, items };
}

/** Owned pieces that go well with this one, for the item page. */
export function goesWith(item, closet) {
  const looks = newLooks(item, closet, false);
  const count = new Map();
  for (const { look } of looks) {
    for (const i of Object.values(look)) if (i.id && i.slot !== item.slot) count.set(i, (count.get(i) || 0) + 1);
  }
  const order = { shirt: 0, pants: 1, jacket: 2, shoes: 3 };
  return [...count.keys()].sort((a, b) => order[a.slot] - order[b.slot] || count.get(b) - count.get(a));
}

