// Home: a new look, where you're going, today's suggestion, recent and saved looks.
import { act, button, dollOf, esc, icon, itemPic, mini, nameOf, nav, tape, tile } from './parts.js';
import { MAIN, OCCASIONS } from '../engine/items.js';
import { score } from '../engine/score.js';
import { dayOf, detailOf, weatherText, whenText } from '../i18n.js';
import { whyNone } from '../brain.js';

function topbar({ s, t, lang, today, weather }) {
  const label = weather.known ? weatherText(weather, lang) : s.city ? '' : t.weather.pick;
  return `<header class="head home-head"><h1 tabindex="-1">${t.weekday(dayOf(today))}</h1>${
    label ? `<button type="button" class="weather" ${act('go', 'city')}>${esc(label)}</button>` : ''
  }<button type="button" class="round words" lang="${lang === 'he' ? 'en' : 'he'}" aria-label="${t.switchLabel}" ${act('lang')}>${t.switchTo}</button></header>`;
}

const newLook = (t, small) => `<button type="button" class="new-look${small ? ' small' : ''}" ${act('newLook')}>${t.home.newLook}${icon('plus', small ? 32 : 44, 2.4)}</button>`;

const places = (t, picked) => `<div class="places${picked ? ' one-row' : ''}">${OCCASIONS.map((o) =>
  `<button type="button" class="btn ${o === picked ? 'ink' : 'line'}" aria-pressed="${o === picked}" ${act('occasion', o)}>${t.occasions[o]}</button>`).join('')}</div>`;

function suggestion(ctx) {
  const { s, t, lang } = ctx;
  const { look, occasion } = s.today;
  if (!look) {
    const why = whyNone(ctx);
    const next = { needClothes: button(t.home.addClothes, 'go', 'setup/1', 'ink'), needPlain: button(t.home.addClothes, 'go', 'item/shirt', 'ink'), shirtsRest: button(t.home.anyway, 'anyway'), pantsRest: button(t.home.anyway, 'anyway'), noMore: button(t.home.again, 'again') }[why];
    return `<section class="card today" data-key="none"><p>${t.home[why]}</p>${next}</section>`;
  }
  const rows = MAIN.filter((slot) => look[slot]).map((slot) => {
    const more = detailOf(look[slot], look, lang);
    return `<li>${itemPic(look[slot], 40)}<span>${esc(nameOf(look[slot], lang))}${more ? `<small>${more}</small>` : ''}</span></li>`;
  }).join('');
  return `<section class="card today" data-key="look"><h2>${t.home.wearToday}</h2>
    <div class="today-look"><ul>${rows}</ul>${dollOf(look, lang)}</div>
    ${tape(t, score(look, occasion).score)}
    ${button(t.wear, 'wearToday', undefined, 'ink')}
    <div class="two">${button(t.home.another, 'another')}${button(t.home.notToday, 'notToday')}</div></section>`;
}

const strip = (title, all, items, go) => (items ? `<section class="strip"><div class="title"><h2>${title}</h2><button type="button" class="quiet" ${act('go', go)}>${all}</button></div><div class="three">${items}</div></section>` : '');

export function home(ctx) {
  const { s, ui, t, lang, today } = ctx;
  const asked = s.today?.date === today ? s.today : null;
  const recent = s.log.slice(0, 3).map((d) => mini(ctx, d, whenText(d.date, today, lang), 'log')).join('');
  const saved = s.saved.slice(0, 3).map((d) => mini(ctx, d, d.occasion ? t.occasions[d.occasion] : '', 'saved')).join('');
  const top = asked
    ? `${places(t, asked.occasion)}${suggestion(ctx)}${newLook(t, true)}`
    : `${newLook(t, false)}<section class="strip"><h2>${t.home.where}</h2>${places(t, null)}</section>`;
  const empty = !asked && !s.clothes.length ? `<section class="card today" data-key="empty"><p>${t.closet.empty}</p>${button(t.home.addClothes, 'go', 'setup/1')}</section>` : '';
  const install = ui.install ? button(t.install, 'install') : '';
  return `${topbar(ctx)}<main class="home">${top}${empty}${install}${strip(t.home.recent, t.all, recent, 'days')}${strip(t.home.saved, t.all, saved, 'saved')}
    <div class="foot"><button type="button" class="quiet" ${act('go', 'settings')}>${t.home.settings}</button></div></main>${nav(t, 'home')}`;
}

/** The question behind "not today": which piece? */
export function whatNot({ s, t, lang }) {
  const { look } = s.today;
  return `<h2>${t.home.whatNot}</h2><div class="four">${MAIN.filter((slot) => look[slot]).map((slot) =>
    tile(itemPic(look[slot], 52), nameOf(look[slot], lang), 'skipPiece', slot)).join('')}</div>`;
}
