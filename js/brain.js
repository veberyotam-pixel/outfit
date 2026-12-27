// Connects what's saved to the rules. The last answers are remembered, so drawing a screen again is quick.
import { advice, ideasFor } from './engine/advice.js';
import { daysBetween, ideas, isResting } from './engine/daily.js';
import { SLOTS, keyOf } from './engine/items.js';
import { goesWith, whatToBuy } from './engine/shop.js';
import { PRODUCTS } from './data/products.js';

const memory = new Map();
function remember(name, facts, work) {
  const key = JSON.stringify(facts);
  const old = memory.get(name);
  if (old?.key === key) return old.answer;
  const answer = work();
  memory.set(name, { key, answer });
  return answer;
}

// ---------- the score screen ----------

const facts = ({ s, today, weather }) => ({
  outfit: s.draft?.look || {},
  occasion: s.draft?.occasion || null,
  closet: s.clothes,
  log: s.log.filter((d) => daysBetween(d.date, today) <= 1), // only these can be resting
  skip: s.skip,
  missing: s.missing,
  today,
  weather,
});

export const advise = (ctx) => { const f = facts(ctx); return remember('advice', f, () => advice(f)); };
export const ideasNow = (ctx, slots) => { const f = facts(ctx); return remember(`ideas ${slots}`, f, () => ideasFor(slots, f)); };

const lookKey = (look) => SLOTS.map((slot) => (look[slot] ? look[slot].id || keyOf(look[slot]) : '-')).join('|') + (look.jacket && look.open ? '|open' : '');
export const sameLook = (a, b) => lookKey(a) === lookKey(b);
export const isSaved = (s, look) => s.saved.some((d) => sameLook(d.look, look));

// ---------- the closet ----------

export const restsToday = ({ s, today }, item) => isResting(item, s.log, today);
export const timesWorn = (s, item) => s.log.filter((d) => d.look[item.slot]?.id === item.id).length;

/** Your own pieces for one slot: free ones first, then the ones you wear most. */
export function byUse(ctx, slot) {
  return ctx.s.clothes
    .filter((i) => i.slot === slot)
    .map((item, order) => ({ item, order, rest: restsToday(ctx, item), worn: timesWorn(ctx.s, item) }))
    .sort((a, b) => a.rest - b.rest || b.worn - a.worn || a.order - b.order)
    .map(({ item }) => item);
}

export const matches = ({ s }, item) => remember('matches', [item, s.clothes], () => goesWith(item, s.clothes));
export const toBuy = ({ s }) => remember('buy', s.clothes, () => whatToBuy({ closet: s.clothes, products: PRODUCTS }));

// ---------- today ----------

export function todayIdeas({ s, today, weather }) {
  const log = s.today.anyway ? s.log.filter((d) => daysBetween(d.date, today) > 1) : s.log;
  return ideas({ closet: s.clothes, log, skip: s.skip, today, occasion: s.today.occasion, weather });
}

/** Why there's no suggestion, as a name in the texts. */
export function whyNone({ s, today }) {
  const own = (slot) => s.clothes.filter((i) => i.slot === slot);
  const pants = own('pants');
  let shirts = own('shirt');
  if (!shirts.length || !pants.length) return 'needClothes';
  if (s.today.occasion === 'school') shirts = shirts.filter((i) => i.pattern === 'plain');
  if (!shirts.length) return 'needPlain';
  const allRest = (items) => !s.today.anyway && items.every((i) => isResting(i, s.log, today));
  if (allRest(shirts)) return 'shirtsRest';
  if (allRest(pants)) return 'pantsRest';
  return 'noMore';
}
