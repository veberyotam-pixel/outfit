// Making a new look, and adding or editing one piece of clothing.
import { act, button, choices, dollOf, esc, head, icon, itemPic, nameOf, plusTile, search, tile } from './parts.js';
import { COLORS, COLOR_IDS, isLight, searchColors } from '../engine/colors.js';
import { EXTRA, FITS, MAIN, OCCASIONS, TYPES, colorsFor, firstTypes, makeItem, patternsFor, typeOf } from '../engine/items.js';
import { colorName, shortOf, typeName } from '../i18n.js';
import { byUse, restsToday } from '../brain.js';

const EMPTY_PIC = { shirt: 'tee', pants: 'chinos', jacket: 'bomber', shoes: 'sneakers' };

function slotRow({ s, ui, t, lang }, slot) {
  const { look } = s.draft;
  const on = ui.slot === slot;
  if (slot === 'extra') {
    const worn = EXTRA.filter((e) => look[e]);
    return `<button type="button" class="slot${on ? ' on' : ''}" aria-pressed="${on}" ${act('slot', slot)}><span class="plus">${icon('plus', 26)}</span><span>${t.slots.extra}${
      worn.length ? `<small class="pics">${worn.map((e) => itemPic(look[e], 24)).join('')}</small>` : ''}</span></button>`;
  }
  const item = look[slot];
  const value = item ? shortOf(item, lang) : slot === 'jacket' ? t.look.none : t.look.pick;
  const pic = item ? itemPic(item, 44) : `<span class="ghost">${itemPic(makeItem(slot, EMPTY_PIC[slot], 'lightgrey'), 44)}</span>`;
  return `<button type="button" class="slot${on ? ' on' : ''}" aria-pressed="${on}" ${act('slot', slot)}>${pic}<span>${t.slots[slot]}<small>${esc(value)}</small></span></button>`;
}

const tilesFor = (ctx, slot) => {
  const { s, t, lang } = ctx;
  const picked = s.draft.look[slot];
  return `<div class="four tiles" data-key="${slot}">${byUse(ctx, slot).map((item) =>
    tile(itemPic(item, 52), shortOf(item, lang), 'pick', item.id, { on: picked?.id === item.id, rest: restsToday(ctx, item) ? t.closet.rests(item) : '', aria: nameOf(item, lang), key: item.id })).join('')}${plusTile(t.look.add, 'go', `item/${slot}`)}</div>`;
};

function panel(ctx) {
  const { s, ui, t } = ctx;
  const { look } = s.draft;
  if (ui.slot === 'extra' && !ui.extra) {
    return `<div class="title"><h2>${t.slots.extra}</h2></div><div class="four tiles" data-key="extra">${EXTRA.map((e) =>
      tile(look[e] ? itemPic(look[e], 40) : `<span class="plus">${icon(e, 34, 1.5)}</span>`, t.slots[e], 'extra', e, { on: !!look[e], key: e })).join('')}</div>`;
  }
  const slot = ui.slot === 'extra' ? ui.extra : ui.slot;
  const side = slot === 'jacket' && look.jacket
    ? `<div class="seg" role="group" aria-label="${t.slots.jacket}">${[['closed', !look.open], ['open', look.open]].map(([way, on]) => `<button type="button" aria-pressed="${!!on}" ${act('jacket', way)}>${t.look[way]}</button>`).join('')}</div>`
    : ui.slot === 'extra' ? `<button type="button" class="quiet" ${act('extra', '')}>${t.slots.extra}</button>` : '';
  return `<div class="title"><h2>${t.slots[slot]}</h2>${side}</div>${tilesFor(ctx, slot)}`;
}

export function newLook(ctx) {
  const { s, t, lang } = ctx;
  const { look, occasion } = s.draft;
  const chip = `<button type="button" class="chip${occasion ? '' : ' empty'}" ${act('sheet', 'where')}>${occasion ? t.occasions[occasion] : t.look.where}</button>`;
  return `${head(t, t.look.title, { back: true, end: chip })}<main class="look"><div class="look-top"><div class="slots">${[...MAIN, 'extra'].map((slot) => slotRow(ctx, slot)).join('')}</div>
    <div class="card stage">${dollOf(look, lang)}</div></div>
    <section class="panel">${panel(ctx)}${button(t.look.score, 'askScore', undefined, 'ink')}</section></main>`;
}

export const where = ({ s, t }) => `<h2>${t.look.where}</h2><div class="places">${OCCASIONS.map((o) =>
  `<button type="button" class="btn ${o === s.draft?.occasion ? 'ink' : 'line'}" ${act('where', o)}>${t.occasions[o]}</button>`).join('')}</div>`;

// ---------- one piece ----------

function types({ ui, t, lang }) {
  const { slot, type } = ui.item;
  const all = Object.keys(TYPES[slot]);
  if (all.length < 2) return '';
  const first = firstTypes(slot);
  const open = ui.moreTypes || !first.includes(type);
  const shown = open ? [...first, ...all.filter((x) => !first.includes(x))] : first;
  const more = open || first.length === all.length ? '' : `<button type="button" class="more" ${act('moreTypes')}>${t.item.more}</button>`;
  return choices(t.item.type, shown.map((x) => [x, typeName(slot, x, TYPES[slot], lang)]), type, 'itemType', more);
}

function colors({ ui, t, lang }) {
  const { slot, type, color } = ui.item;
  const { denim, metal } = TYPES[slot][type];
  const swatch = (id, name) => `<button type="button" class="swatch${isLight(id) ? ' pale' : ''}" aria-label="${esc(colorName(id, lang))}" aria-pressed="${id === color}" style="--c:${COLORS[id].hex}" ${act('itemColor', id)}><i>${id === color ? icon('check', 22, 2.8) : ''}</i>${name ? `<span>${esc(colorName(id, lang))}</span>` : ''}</button>`;
  const usual = colorsFor(slot, type);
  const found = !metal && ui.query.trim() ? searchColors(ui.query, COLOR_IDS.filter((id) => denim || COLORS[id].family !== 'denim')) : null;
  const grid = found
    ? found.length ? `<div class="swatches named" data-key="found">${found.map((id) => swatch(id, true)).join('')}</div>` : `<p class="hint" data-key="nothing">${t.item.noColor}</p>`
    : `<div class="swatches" data-key="usual">${[...usual, ...(usual.includes(color) ? [] : [color])].map((id) => swatch(id, false)).join('')}</div>`;
  return `<fieldset class="colors"><legend>${t.item.color}<span>${esc(colorName(color, lang))}</span></legend>${grid}${metal ? '' : search(t.item.search, ui.query, 'color')}</fieldset>`;
}

export function itemEditor(ctx) {
  const { ui, t, lang } = ctx;
  const { item } = ui;
  const { slot, type } = item;
  const patterns = patternsFor(slot, type);
  return `${head(t, item.id ? nameOf(item, lang) : t.item.fresh[slot], { back: true, end: itemPic(item, 64) })}<main class="item">${types(ctx)}${colors(ctx)}${
    typeOf(item).neck ? choices(t.item.neck, ['round', 'v'].map((n) => [n, t.item.necks[n]]), item.neck, 'itemNeck') : ''}${
    patterns ? choices(t.item.pattern, patterns.map((p) => [p, t.item.patterns[p]]), item.pattern, 'itemPattern') : ''}${
    t.item.fits[slot] ? choices(t.item.fit, FITS.map((f) => [f, t.item.fits[slot][f]]), item.fit, 'itemFit') : ''}
    <div class="bottom">${button(t.item.save, 'saveItem', undefined, 'ink')}</div></main>`;
}
