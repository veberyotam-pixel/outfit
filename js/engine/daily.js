// Picks today's outfit from the clothes you own.
import { score } from './score.js';
import { keyOf, typeOf } from './items.js';
import { isLight } from './colors.js';

const DAY = 86400000;
const toDays = (date) => Math.round(Date.parse(`${date}T00:00:00Z`) / DAY);

/** Whole days from one date to another, both as 'YYYY-MM-DD'. */
export const daysBetween = (from, to) => toDays(to) - toDays(from);

/** The last day this piece was worn, or null. */
export function lastWorn(item, log) {
  let last = null;
  for (const day of log) {
    if (Object.values(day.look).some((i) => i && i.id === item.id) && (!last || day.date > last)) last = day.date;
  }
  return last;
}

/** Shirts and pants rest the day after they were worn. Jackets and shoes can repeat. */
export function isResting(item, log, today) {
  if (!item.id || !['shirt', 'pants'].includes(item.slot)) return false;
  return log.some((day) => {
    const ago = daysBetween(day.date, today);
    return (ago === 0 || ago === 1) && day.look[item.slot]?.id === item.id;
  });
}

/** "Not today" lasts until tomorrow. */
export const isSkipped = (item, skip, today) =>
  !!skip && skip.date === today && (item.id ? skip.items.includes(item.id) : skip.items.includes(keyOf(item)));

// ---------- weather ----------

// How warm an outfit should be for each temperature: [feels like, warmth].
const NEED = [[34, 0.7], [28, 1], [24, 1.35], [20, 1.9], [17, 2.6], [14, 3.4], [10, 4.5], [6, 5.4], [0, 6.2]];

export function needFor(feels) {
  if (feels >= NEED[0][0]) return NEED[0][1];
  for (let i = 1; i < NEED.length; i++) {
    const [t1, w1] = NEED[i - 1];
    const [t2, w2] = NEED[i];
    if (feels >= t2) return w2 + ((feels - t2) / (t1 - t2)) * (w1 - w2);
  }
  return NEED.at(-1)[1];
}

/** Points lost because the outfit is wrong for the weather. weather: { feels, rain } or null. */
export function weatherCost({ shirt, pants, jacket, shoes }, weather) {
  if (!weather) return 0;
  const { feels, rain } = weather;
  const warm = (shirt ? typeOf(shirt).warm : 0) + (jacket ? typeOf(jacket).warm : 0);
  const off = warm - needFor(feels);
  let cost = off < 0 ? Math.max(0, -off - 0.6) * 1.5 : Math.max(0, off - 0.6) * 1.5;
  if (jacket && feels > 23) cost += (feels - 23) * 0.35;
  if (pants && typeOf(pants).shorts) cost += feels < 21 ? (21 - feels) * 0.5 : 0;
  else if (feels >= 28) cost += 0.2;
  if (shoes && typeOf(shoes).toes) cost += (feels < 22 ? (22 - feels) * 0.4 : 0) + (rain ? 3 : 0);
  if (rain) cost += (jacket ? (typeOf(jacket).rain ? 0 : 0.3) : 0.6) + (shoes && isLight(shoes.color) ? 0.2 : 0);
  return cost;
}

// ---------- today's outfit ----------

/** The same text always gives the same number from 0 to 1. Keeps a day's ideas steady but changes them daily. */
function steady(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return ((h >>> 0) % 1000) / 1000;
}

const lookKey = (o) => ['shirt', 'pants', 'jacket', 'shoes'].map((s) => o[s]?.id || '-').join('|') + (o.jacket && o.open ? '|open' : '');

/**
 * All the outfits worth wearing today, best first.
 * Needs at least one free shirt and one free pair of pants.
 */
export function ideas({ closet, log, skip, today, occasion, weather }) {
  const free = (slot) => closet.filter((i) => i.slot === slot && !isResting(i, log, today) && !isSkipped(i, skip, today));
  let shirts = free('shirt');
  if (occasion === 'school') shirts = shirts.filter((i) => i.pattern === 'plain');
  const pants = free('pants');
  const jackets = free('jacket');
  const shoes = free('shoes');

  const fresh = new Map([...shirts, ...pants].map((i) => {
    const last = lastWorn(i, log);
    return [i.id, last ? Math.min(daysBetween(last, today), 14) / 14 : 1];
  }));
  const recent = new Set(log.filter((d) => daysBetween(d.date, today) <= 7).map((d) => `${d.look.shirt?.id}|${d.look.pants?.id}`));

  const pairs = [];
  for (const shirt of shirts) {
    for (const p of pants) {
      const bonus = 0.5 * (fresh.get(shirt.id) + fresh.get(p.id)) - (recent.has(`${shirt.id}|${p.id}`) ? 0.7 : 0);
      pairs.push({ shirt, pants: p, bonus, first: score({ shirt, pants: p }, occasion).score + bonus });
    }
  }
  pairs.sort((a, b) => b.first - a.first);

  const out = [];
  for (const { shirt, pants: p, bonus } of pairs.slice(0, 48)) {
    for (const jacket of [null, ...jackets]) {
      for (const open of jacket ? [true, false] : [false]) {
        for (const s of shoes.length ? shoes : [null]) {
          const look = { shirt, pants: p, open };
          if (jacket) look.jacket = jacket;
          if (s) look.shoes = s;
          const cost = weatherCost(look, weather);
          const points = score(look, occasion).score;
          out.push({ look, score: points, cost, rank: points + bonus - cost + 0.35 * steady(today + lookKey(look)) });
        }
      }
    }
  }
  // Leave out anything clearly wrong for the weather, unless nothing else is left.
  const wearable = out.filter((o) => o.cost <= 2);
  return (wearable.length ? wearable : out).sort((a, b) => b.rank - a.rank);
}

/** The next idea to show: a good one that looks different from the ones already shown. */
export function nextIdea(list, shownBefore = []) {
  const seen = new Set(shownBefore.map(lookKey));
  let best = null;
  let bestValue = -Infinity;
  for (const idea of list.slice(0, 600)) {
    if (seen.has(lookKey(idea.look))) continue;
    let value = idea.rank;
    shownBefore.forEach((old, n) => {
      const near = 1 / (shownBefore.length - n); // the latest one counts most
      if (old.shirt?.id === idea.look.shirt.id) value -= 1.2 * near;
      if (old.pants?.id === idea.look.pants.id) value -= 0.7 * near;
      if (old.shirt?.id === idea.look.shirt.id && old.pants?.id === idea.look.pants.id) value -= 1.5;
    });
    if (value > bestValue) { best = idea; bestValue = value; }
  }
  return best;
}
