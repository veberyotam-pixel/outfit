// Pieces shared by the screens. Every screen gets the app context and returns HTML text.
import { esc } from '../html.js';
import { doll, icon, itemPic } from '../draw.js';
import { SLOTS } from '../engine/items.js';
import { shown } from '../engine/score.js';
import { nameOf } from '../i18n.js';

/** Marks a button with what it does (see actions.js). */
export const act = (name, arg) => `data-act="${name}"${arg === undefined ? '' : ` data-arg="${esc(arg)}"`}`;

export const button = (text, name, arg, kind = 'line', more = '') =>
  `<button type="button" class="btn ${kind}" ${act(name, arg)} ${more}>${text}</button>`;

export const round = (pic, label, name, arg, more = '') =>
  `<button type="button" class="round" aria-label="${esc(label)}" ${act(name, arg)} ${more}>${icon(pic)}</button>`;

export const head = (t, title, { back = false, end = '' } = {}) =>
  `<header class="head">${back ? round('back', t.back, 'back') : ''}<h1 tabindex="-1">${esc(title)}</h1>${end}</header>`;

export const nav = (t, on) => `<nav class="nav">${[['home', 'home'], ['closet', 'hanger'], ['buy', 'bag']].map(([name, pic]) =>
  `<button type="button" ${act('tab', name)}${name === on ? ' aria-current="page"' : ''}><span>${icon(pic, 22)}</span>${t.tabs[name]}</button>`).join('')}</nav>`;

export const badge = (score, big = false) => `<span class="badge${big ? ' big' : ''}">${shown(score)}</span>`;

/** The measuring tape: the 1 to 10 scale. */
export function tape(t, nowScore, afterScore = null) {
  const now = shown(nowScore);
  const after = afterScore === null ? null : shown(afterScore);
  const mark = after ?? now;
  const cells = Array.from({ length: 10 }, (_, i) => {
    const n = i + 1;
    const kind = n === mark ? 'on' : n <= now ? 'full' : after && n < after ? 'gain' : 'rest';
    return `<span class="${kind}${after && n === now ? ' was' : ''}" style="--i:${i}">${n}</span>`;
  }).join('');
  return `<div class="tape" role="img" aria-label="${after ? t.score.from(now, after) : t.score.outOf(now)}"><i></i>${cells}</div>`;
}

const namesIn = (look, lang) => SLOTS.filter((slot) => look[slot]).map((slot) => nameOf(look[slot], lang)).join(', ');
export const dollOf = (look, lang, cls = '') => doll(look, esc(namesIn(look, lang)), cls);

/** Now and after, side by side. */
export const duo = ({ t, lang }, now, after) => `<div class="duo">${[[now, t.score.now], [after, t.score.after]].map(([look, label], i) =>
  `<div class="${i ? 'after' : ''}"><span>${label}</span>${dollOf(look, lang)}</div>`).join('')}</div>`;

/** A past or saved look on the home screen. */
export const mini = ({ lang }, entry, label, from) =>
  `<button type="button" class="mini" data-key="${entry.id}" ${act('openLook', `${from}:${entry.id}`)}><span>${badge(entry.score)}<b>${esc(label)}</b></span>${dollOf(entry.look, lang)}</button>`;

/** A square with a picture that can be picked. */
export const tile = (pic, label, name, arg, { on, rest = '', aria = '', key = '' } = {}) =>
  `<button type="button" class="tile${on ? ' on' : ''}${rest ? ' rest' : ''}"${on === undefined ? '' : ` aria-pressed="${on}"`}${aria ? ` aria-label="${esc(aria)}"` : ''}${key ? ` data-key="${esc(key)}"` : ''} ${act(name, arg)}>${pic}<span>${esc(label)}</span>${rest ? `<small>${esc(rest)}</small>` : ''}${on ? `<i>${icon('check', 16, 2.6)}</i>` : ''}</button>`;

export const plusTile = (label, name, arg) => tile(`<span class="plus">${icon('plus', 30)}</span>`, label, name, arg, { key: 'new' });

/** A row of choices where one is picked. options: [[value, label]]. */
export const choices = (label, options, picked, name, extra = '') =>
  `<fieldset class="choices"><legend>${label}</legend><div>${options.map(([value, text]) =>
    `<button type="button" aria-pressed="${value === picked}" ${act(name, value)}>${esc(text)}</button>`).join('')}${extra}</div></fieldset>`;

export const search = (label, value, name) =>
  `<label class="search">${icon('search', 22)}<input type="text" inputmode="search" enterkeyhint="search" autocomplete="off" aria-label="${esc(label)}" placeholder="${esc(label)}" value="${esc(value)}" data-input="${name}"></label>`;

export { esc, icon, itemPic, nameOf };
