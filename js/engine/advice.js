// What to change in an outfit, and what the score becomes.
import { score, shown } from './score.js';
import { levelOf, visibleShirt } from './style.js';
import { COMMON, EXTRA, keyOf, makeItem, typeOf } from './items.js';
import { isResting, isSkipped, weatherCost } from './daily.js';
import { COLORS, isLight, isDark } from './colors.js';

const same = (a, b) => !!a && !!b && (a.id && b.id ? a.id === b.id : keyOf(a) === keyOf(b));
const COMMON_ITEMS = Object.fromEntries(Object.entries(COMMON).map(([slot, types]) => [slot,
  types.flatMap(([type, colors]) => colors.split(' ').map((color, rare) => ({ item: makeItem(slot, type, color), rare })))]));

/**
 * ctx: { outfit, occasion, closet, log, skip, missing, today, weather }
 * Pieces that could go in this slot: your own, then common ones you might have.
 */
function pool(slot, ctx) {
  const { outfit, closet, log, skip, missing, today } = ctx;
  const mine = closet.filter((i) => i.slot === slot);
  const plain = new Set(mine.filter((i) => !i.pattern || i.pattern === 'plain').map(keyOf));
  const no = new Set(missing);
  const current = outfit[slot];
  const own = mine.filter((i) => !same(i, current) && !isResting(i, log, today)).map((item) => ({ item, owned: true, rare: 0 }));
  const others = COMMON_ITEMS[slot]
    .filter(({ item }) => !plain.has(keyOf(item)) && !no.has(keyOf(item)) && !(current && (current.pattern || 'plain') === 'plain' && keyOf(current) === keyOf(item)))
    .map(({ item, rare }) => ({ item, owned: false, rare }));
  return [...own, ...others].filter(({ item }) => !isSkipped(item, skip, today));
}

/** How good an idea is: the score, a push for clothes you own, and staying close to what you're wearing. */
function worth(entry, current, points, look, ctx) {
  // Only count the weather when the idea is worse for it than what you're wearing.
  const colder = Math.max(0, weatherCost(look, ctx.weather) - weatherCost(ctx.outfit, ctx.weather));
  const distance = current ? Math.abs(levelOf(entry.item) - levelOf(current)) : Math.max(0, levelOf(entry.item) - 2.2);
  return points + (entry.owned ? 0.8 : 0) - distance * (entry.owned ? 0.2 : 0.5) - entry.rare * 0.03 - colder * 0.8;
}

/** Ways to wear this set of pieces: [look, points lost]. Only a new jacket may be opened or closed. */
function waysToWear(look, was) {
  if (!look.jacket) return [[{ ...look, open: false }, 0]];
  if (look.jacket === was.jacket) return [[{ ...look, open: !!was.open }, 0]];
  if (!was.jacket) return [[{ ...look, open: true }, 0], [{ ...look, open: false }, 0.8]]; // don't just cover the shirt
  return [[{ ...look, open: !!was.open }, 0], [{ ...look, open: !was.open }, 0.3]];
}

function tryOn(entries, ctx) {
  let best = null;
  const change = Object.fromEntries(entries.map((e) => [e.item.slot, e.item]));
  for (const [look, less] of waysToWear({ ...ctx.outfit, ...change }, ctx.outfit)) {
    const result = score(look, ctx.occasion);
    const value = entries.reduce((sum, e) => sum + worth(e, ctx.outfit[e.item.slot], result.score, look, ctx), 0) / entries.length - less;
    if (!best || value > best.value) best = { look, score: result.score, result, value };
  }
  return { ...best, items: entries.map((e) => e.item), owned: entries.every((e) => e.owned) };
}

/** Every idea for these slots, best first. slots: one or two of shirt, pants, jacket, shoes. */
export function ideasFor(slots, ctx) {
  const goal = shown(score(ctx.outfit, ctx.occasion).score);
  const better = (list) => list.filter((i) => shown(i.score) > goal).sort((a, b) => b.value - a.value);
  const [a, b] = slots.map((s) => pool(s, ctx));
  if (!b) return better(a.map((e) => tryOn([e], ctx)));
  const top = (list) => list.map((e) => ({ e, v: tryOn([e], ctx).value })).sort((x, y) => y.v - x.v).slice(0, 14).map((x) => x.e);
  const [ta, tb] = [top(a), top(b)];
  return better(ta.flatMap((x) => tb.map((y) => tryOn([x, y], ctx))));
}

/** A fix that needs no other clothes: open the jacket, close it, or take something off. */
export function easyFix(ctx) {
  const { outfit, occasion, weather } = ctx;
  const now = score(outfit, occasion).score;
  const feels = weather?.feels ?? 20;
  const found = [];
  const add = (code, look, item) => {
    const s = score(look, occasion).score;
    if (shown(s) > shown(now)) found.push({ code, look, score: s, item });
  };
  if (outfit.jacket) {
    if (!outfit.open && feels >= 8) add('open', { ...outfit, open: true });
    if (outfit.open && feels <= 24) add('close', { ...outfit, open: false });
    if (feels >= 19 && outfit.shirt) {
      const { jacket, ...rest } = outfit;
      add('takeOff', { ...rest, open: false }, jacket);
    }
  }
  for (const slot of EXTRA) {
    if (outfit[slot]) {
      const { [slot]: item, ...rest } = outfit;
      add('takeOff', rest, item);
    }
  }
  return found.sort((a, b) => b.score - a.score || (a.code === 'takeOff') - (b.code === 'takeOff'))[0] || null;
}

/** Everything the score screen needs. */
export function advice(ctx) {
  const { outfit, occasion, weather } = ctx;
  const now = score(outfit, occasion);
  const goal = shown(now.score);
  const easy = easyFix(ctx);
  const slots = ['pants', 'shirt', 'jacket', 'shoes'].filter((s) => {
    if (s === 'shirt') return !!visibleShirt(outfit) || now.issues.some((i) => i.code === 'schoolShirt');
    if (s === 'jacket') return !!outfit.jacket || (weather?.feels ?? 20) <= 23;
    return !!outfit[s];
  });
  const single = slots
    .map((s) => ({ slots: [s], best: ideasFor([s], ctx)[0] }))
    .filter((o) => o.best)
    .sort((a, b) => b.best.value - a.best.value)
    .slice(0, 2);
  const options = [...single];
  // Two pieces together, only when that gets further than one.
  const pairOf = single.length === 2 ? [single[0].slots[0], single[1].slots[0]] : single.length === 1 ? null : slots.filter((s) => outfit[s]).slice(0, 2);
  if (pairOf?.length === 2) {
    const both = ideasFor(pairOf, ctx)[0];
    const reached = Math.max(goal, ...single.map((o) => shown(o.best.score)));
    if (both && shown(both.score) > reached) options.push({ slots: pairOf, best: both });
  }
  return { now, easy, options };
}

/** A short reason for an idea: { code, item, a, b } where item is the new piece, a its color and b the color next to it. */
export function why(before, idea, occasion) {
  const after = idea.result || score(idea.look, occasion);
  const sameSlots = (x, y) => x.slots.length === y.slots.length && x.slots.every((s) => y.slots.includes(s));
  let top = null;
  for (const issue of before.issues) {
    const left = after.issues.filter((i) => sameSlots(i, issue)).reduce((sum, i) => sum + i.cost, 0);
    const gain = issue.cost - left;
    if (gain > 0.3 && (!top || gain > top.gain)) top = { issue, gain };
  }
  const [item] = idea.items;
  if (!top) return { code: item.slot === 'jacket' && idea.look.open ? 'layer' : 'classic', item };
  const { issue } = top;
  const changed = idea.items.find((i) => issue.slots.includes(i.slot)) || item;
  return { item: changed, ...reasonFor(issue, changed, idea.look, after) };
}

function reasonFor(issue, changed, look, after) {
  // A better piece isn't always a perfect one, so say "right" only when nothing is left to fix.
  const left = (code, slot) => after.issues.some((i) => i.code === code && (!slot || i.slots.includes(slot)));
  const otherSlot = issue.slots.find((s) => s !== changed.slot);
  const other = otherSlot && look[otherSlot];
  const a = changed.color;
  const b = other?.color;
  switch (issue.code) {
    case 'schoolShirt': return { code: 'plainSchool' };
    case 'patterns': return { code: 'plain' };
    case 'twoLoud': return changed.slot === 'pants' ? { code: 'classic' } : { code: 'plain' };
    case 'redCheck': return { code: 'classic' };
    case 'occasion': case 'loudWork': case 'blackWork': case 'whiteEvent': case 'tooDressy':
      return { code: left('occasion', changed.slot) || left('loudWork', changed.slot) || left('blackWork') || left('whiteEvent') || left('tooDressy') ? 'suitsMore' : 'suits', occasion: issue.occasion };
    case 'dressy': return { code: left('dressy') ? 'closerStyle' : 'sameStyle' };
    case 'season': return { code: left('season') ? 'closerSeason' : 'season' };
    case 'fitLoose': case 'fitSlim': case 'fitUnder': return { code: 'fit' };
    case 'patternStrong': return changed.slot === issue.slots[0] ? { code: 'calm', a, b } : { code: 'classic' };
    case 'twoStrong': case 'clash': case 'strong': return { code: 'calm', a, b };
    case 'manyColors': return { code: 'fewer' };
    default:
  }
  if (!b || a === b) return { code: 'classic' };
  if (isLight(a) && COLORS[a].L - COLORS[b].L > 25) return { code: 'light', a, b };
  if (isDark(a) && COLORS[b].L - COLORS[a].L > 25) return { code: 'darkNext', a, b };
  return { code: 'stands', a, b };
}

/** Is this piece in the closet already? Used before adding one. */
export const findSame = (closet, item) => closet.find((i) => keyOf(i) === keyOf(item) && (i.pattern || 'plain') === (item.pattern || 'plain'));

