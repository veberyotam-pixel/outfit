// First setup, settings, picking a city, past days and saved looks.
import { act, badge, button, choices, dollOf, esc, head, icon, itemPic, nameOf, plusTile, search, tile } from './parts.js';
import { keyOf, makeItem } from '../engine/items.js';
import { CITIES, searchCities } from '../data/cities.js';
import { briefOf, dayOf, shortDate, shortOf } from '../i18n.js';

// ---------- setup ----------

const many = (slot, type, colors) => colors.split(' ').map((c) => `${slot}:${type}:${c}`);
/** Four steps. Each group is [title in the texts, slot for "other", pieces]. */
export const STEPS = [
  [['tees', 'shirt', many('shirt', 'tee', 'white black lightgrey charcoal navy lightblue cream beige olive green maroon red yellow pink brown')],
    ['shirts', 'shirt', [...many('shirt', 'hoodie', 'black grey navy'), ...many('shirt', 'sweatshirt', 'lightgrey black'), ...many('shirt', 'button', 'white lightblue'), ...many('shirt', 'polo', 'navy white'), ...many('shirt', 'knit', 'navy')]]],
  [['jeans', 'pants', many('pants', 'jeans', 'denimdark denim denimlight black grey')],
    ['pants', 'pants', [...many('pants', 'chinos', 'beige black navy olive charcoal'), ...many('pants', 'sweats', 'grey black'), ...many('pants', 'shorts', 'beige black navy olive')]]],
  [['jackets', 'jacket', [...many('jacket', 'bomber', 'black navy olive'), ...many('jacket', 'overshirt', 'olive beige'), ...many('jacket', 'denimjacket', 'denim'), ...many('jacket', 'ziphoodie', 'black grey'), ...many('jacket', 'puffer', 'black navy'), ...many('jacket', 'leather', 'black'), ...many('jacket', 'wind', 'black'), ...many('jacket', 'blazer', 'navy'), ...many('jacket', 'coat', 'black')]]],
  [['shoes', 'shoes', [...many('shoes', 'sneakers', 'white black grey'), ...many('shoes', 'running', 'white black grey'), ...many('shoes', 'boots', 'brown black'), ...many('shoes', 'loafers', 'brown'), ...many('shoes', 'dress', 'black'), ...many('shoes', 'sandals', 'brown'), ...many('shoes', 'slides', 'black')]]],
];

export function setup(ctx) {
  const { s, t, lang, route } = ctx;
  const n = Math.min(STEPS.length, Math.max(1, Number(route[1]) || 1));
  const last = n === STEPS.length;
  const step = STEPS[n - 1].map(([title, slot, keys]) => ({ title, slot, keys, types: new Set(keys.map((key) => key.split(':')[1])) }));
  // Anything added with "other" shows up next to its own kind.
  const added = s.clothes.filter((i) => i.slot === step[0].slot && !step.some((g) => g.keys.includes(keyOf(i))));
  const homeOf = (item) => step.find((g) => g.types.has(item.type)) || step.at(-1);
  const groups = step.map((group) => {
    const { title, slot, keys, types: [type] } = group;
    const tiles = keys.map((key) => {
      const item = makeItem(...key.split(':'));
      const label = item.type === 'tee' ? shortOf(item, lang) : briefOf(item, lang);
      return tile(itemPic(item, 54), label, 'setupPick', key, { on: s.clothes.some((i) => keyOf(i) === key), aria: nameOf(item, lang), key });
    }).join('');
    const others = added.filter((i) => homeOf(i) === group).map((i) => tile(itemPic(i, 54), briefOf(i, lang), 'go', `item/${slot}/${i.id}`, { on: true, key: i.id })).join('');
    return `<section class="strip"><h2>${t.setup[title]}</h2><div class="four white">${tiles}${others}${plusTile(t.setup.other, 'go', `item/${slot}/${type}`)}</div></section>`;
  }).join('');
  return `${head(t, t.setup.title, { back: n > 1, end: `<span class="step">${t.setup.step(n, STEPS.length)}</span>` })}<main class="setup">${groups}<div class="bottom">${button(last ? t.setup.done : t.setup.next, 'setupNext', undefined, 'ink')}${button(t.setup.later, 'setupLater')}</div></main>`;
}

// ---------- settings ----------

const row = (label, value, name, arg) => `<button type="button" class="row" ${act(name, arg)}><span>${label}</span><b>${esc(value)}</b>${icon('back', 18)}</button>`;

export function settings(ctx) {
  const { s, ui, t, lang } = ctx;
  const city = CITIES.find((c) => c.id === s.city);
  const missing = s.missing.map((key) => {
    const name = nameOf(makeItem(...key.split(':')), lang);
    return `<button type="button" class="tag" data-key="${key}" aria-label="${esc(t.settings.missingBack(name))}" ${act('suggestAgain', key)}>${esc(name)}${icon('close', 16, 2.2)}</button>`;
  }).join('');
  return `${head(t, t.settings.title, { back: true })}<main class="settings">
    ${choices(t.settings.language, [['he', 'עברית'], ['en', 'English']], lang, 'setLang')}
    <section class="card rows">${row(t.settings.city, city ? city[lang] : t.settings.noCity, 'go', 'city')}</section>
    <section class="strip"><h2>${t.settings.backup}</h2><p>${t.settings.backupWhy}</p>
      <div class="two">${button(`${icon('save', 20)}${t.settings.save}`, 'saveBackup')}<label class="btn line file">${icon('load', 20)}${t.settings.load}<input type="file" accept="application/json,.json" data-file="loadBackup"></label></div>
      ${s.backupAt ? `<p class="hint">${t.settings.lastSaved(shortDate(s.backupAt))}</p>` : ''}</section>
    ${missing ? `<section class="strip"><h2>${t.settings.missing}</h2><div class="tags">${missing}</div></section>` : ''}
    <div class="bottom">${ui.install ? button(t.install, 'install', undefined, 'ink') : ''}${button(`${icon('trash', 20)}${t.settings.wipe}`, 'sheet', 'wipe')}<p class="hint"><a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">${t.settings.credit}</a></p></div></main>`;
}

export const wipe = ({ t }) => `<h2>${t.settings.wipeAsk}</h2><div class="two">${button(t.settings.wipeYes, 'wipe', undefined, 'ink')}${button(t.settings.wipeNo, 'closeSheet')}</div>`;

export function city(ctx) {
  const { s, ui, t, lang } = ctx;
  const found = searchCities(ui.query);
  return `${head(t, t.settings.cityTitle, { back: true })}<main class="city">${search(t.settings.citySearch, ui.query, 'city')}${
    found.length ? `<div class="card rows">${found.map((c) => `<button type="button" class="row" data-key="${c.id}" aria-pressed="${c.id === s.city}" ${act('pickCity', c.id)}><span>${esc(c[lang])}</span>${c.id === s.city ? icon('check', 20, 2.4) : ''}</button>`).join('')}</div>` : `<p class="hint">${t.settings.noCityFound}</p>`}</main>`;
}

// ---------- past days and saved looks ----------

const entries = (ctx, list, from, label) => `<div class="entries">${list.map((d) => `<div class="card entry" data-key="${d.id}"><button type="button" ${act('openLook', `${from}:${d.id}`)}>${dollOf(d.look, ctx.lang)}<span><b>${esc(label(d))}</b><small>${d.occasion ? ctx.t.occasions[d.occasion] : ''}</small></span>${badge(d.score)}</button><button type="button" class="round" aria-label="${from === 'log' ? ctx.t.days.remove : ctx.t.score.unsave}" ${act('removeEntry', `${from}:${d.id}`)}>${icon('trash', 20)}</button></div>`).join('')}</div>`;

export function days(ctx) {
  const { s, t } = ctx;
  return `${head(t, t.days.title, { back: true })}<main class="days">${s.log.length ? entries(ctx, s.log, 'log', (d) => t.dayAndDate(dayOf(d.date), shortDate(d.date))) : `<p class="hint">${t.days.empty}</p>`}</main>`;
}

export function saved(ctx) {
  const { s, t } = ctx;
  return `${head(t, t.days.saved, { back: true })}<main class="days">${s.saved.length ? entries(ctx, s.saved, 'saved', (d) => shortDate(d.date)) : `<p class="hint">${t.days.emptySaved}</p>`}</main>`;
}
