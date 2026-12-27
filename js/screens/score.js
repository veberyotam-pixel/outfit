// The score, what would raise it, and changing one or two pieces.
import { act, badge, button, dollOf, duo, esc, head, icon, itemPic, nameOf, round, tape, tile } from './parts.js';
import { isSmall, shown } from '../engine/score.js';
import { why } from '../engine/advice.js';
import { advise, ideasNow, isSaved } from '../brain.js';

/** Short reasons, only for what's wrong. The second one is about other pieces when it can be. */
function reasons({ s, t }, issues) {
  const textOf = (issue) => t.reasons[issue.code](issue, s.draft.look);
  const first = issues.find((i) => i.cost >= (isSmall.has(i.code) ? 0.15 : 0.35));
  if (!first) return '';
  const rest = issues.filter((i) => i.cost >= (isSmall.has(i.code) ? 0.15 : 1) && textOf(i) !== textOf(first));
  const second = rest.find((i) => i.cost >= 1 && !i.slots.some((slot) => first.slots.includes(slot))) || rest[0];
  return `<div class="why">${[first, second].filter(Boolean).map((i) => `<p>${esc(textOf(i))}</p>`).join('')}</div>`;
}

const easyText = (t, easy) => ({ open: t.score.openIt, close: t.score.closeIt, takeOff: t.score.takeOff(easy.item?.slot) })[easy.code];

function optionTile({ s, t }, { slots, best }) {
  const { look } = s.draft;
  const label = slots.length > 1 ? t.score.both : look[slots[0]] ? t.slots[slots[0]] : t.score.withJacket;
  const pics = slots.map((slot) => itemPic(look[slot] || best.look[slot], 40)).join('');
  return `<button type="button" class="option" ${act('go', `change/${slots.join('+')}`)}><span>${pics}</span>${label}${badge(best.score)}</button>`;
}

export function scoreScreen(ctx) {
  const { s, t, lang } = ctx;
  const { look } = s.draft;
  const { now, easy, options } = advise(ctx);
  // Show the simplest change, unless another one gets at least two points further.
  const ways = [easy, ...options.map((o) => o.best)].filter(Boolean);
  const best = ways.find((w) => shown(w.score) >= shown(ways[0].score) + 2) || ways[0] || null;
  const good = shown(now.score) >= 8;
  const saved = isSaved(s, look);
  const mark = round('mark', saved ? t.score.unsave : t.score.save, 'saveLook', undefined, `aria-pressed="${saved}"`);
  const edit = s.draft.kind === 'view' ? round('edit', t.closet.edit, 'editLook') : '';
  const wear = button(t.wear, 'wear', undefined, 'ink');
  const fix = easy ? `<button type="button" class="btn ${good ? 'line' : 'ink'} fix" ${act('easy')}>${easyText(t, easy)}${badge(easy.score, true)}</button>` : '';
  const others = options.length ? `<section class="strip"><h2>${easy ? t.score.orChange : t.score.whatChange}</h2><div class="three">${options.map((o) => optionTile(ctx, o)).join('')}</div></section>` : '';
  const view = best ? duo(ctx, look, best.look) : `<div class="card solo">${dollOf(look, lang)}</div>`;
  // With nothing better to offer, only small things are worth a word.
  const text = best || now.score < 7.5 ? reasons(ctx, now.issues)
    : reasons(ctx, now.issues.filter((i) => isSmall.has(i.code))) || `<div class="why"><p>${t.score.best}</p></div>`;
  return `${head(t, t.score.title, { back: true, end: edit + mark })}<main class="score${good ? ' good' : ''}">${view}${tape(t, now.score, best ? best.score : null)}${text}${
    good || !best ? wear : ''}${fix}${others}${good || !best ? '' : `<button type="button" class="quiet stay" ${act('wear')}>${t.score.stay(shown(now.score))}</button>`}</main>`;
}

// ---------- changing ----------

export function changeScreen(ctx) {
  const { s, t, lang, route } = ctx;
  const { look, occasion } = s.draft;
  const slots = route[1].split('+');
  const adding = slots.length === 1 && !look[slots[0]];
  const title = slots.length > 1 ? t.change.two : adding ? t.change.addJacket : t.change.titles[slots[0]];
  const { now, options } = advise(ctx);
  const idea = ideasNow(ctx, slots)[0];

  if (!idea) {
    const others = options.filter((o) => o.slots.join('+') !== slots.join('+'));
    return `${head(t, title, { back: true })}<main class="change"><div class="card solo">${dollOf(look, lang)}</div>${tape(t, now.score)}
      <div class="why"><p>${t.change.out}${others.length ? ` ${t.change.tryOther}` : ''}</p></div>${
      others.length ? `<div class="three">${others.map((o) => optionTile(ctx, o)).join('')}</div>` : ''}${button(t.change.toScore, 'toScore', undefined, others.length ? 'line' : 'ink')}</main>`;
  }

  const reason = why(now, idea, occasion);
  const text = t.why[reason.code](reason);
  const names = idea.items.map((item) => `<div class="idea-item">${itemPic(item, idea.items.length > 1 ? 52 : 68)}<div><h2>${esc(nameOf(item, lang))}</h2>${
    idea.items.length === 1 ? `<p>${esc(text)}</p>` : ''}${item.id ? `<small>${icon('hanger', 16, 2)}${t.change.mine}</small>` : ''}</div></div>`).join('');
  return `${head(t, title, { back: true })}<main class="change">${duo(ctx, look, idea.look)}${tape(t, now.score, idea.score)}
    <div class="card idea">${names}${idea.items.length > 1 ? `<p>${esc(text)}</p>` : ''}</div>
    ${button(adding ? t.change.add : t.change.swap, 'swap', undefined, 'ink big')}
    <div class="two">${button(t.change.dontHave, 'dontHave')}${button(t.change.notToday, 'skipIdea')}</div></main>`;
}

/** Asked when two pieces are offered together. */
const which = (title, name) => (ctx) => {
  const { lang, route } = ctx;
  const idea = ideasNow(ctx, route[1].split('+'))[0];
  return `<h2>${title(ctx.t)}</h2><div class="two">${idea.items.map((item) =>
    tile(itemPic(item, 60), nameOf(item, lang), name, item.slot)).join('')}</div>`;
};
export const whichMissing = which((t) => t.change.whichMissing, 'dontHave');
export const whichNot = which((t) => t.change.whichNot, 'skipIdea');
