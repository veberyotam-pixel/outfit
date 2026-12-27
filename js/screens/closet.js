// My clothes: only what you own, and a page for each piece.
import { act, button, esc, head, icon, itemPic, nameOf, nav, round, tile } from './parts.js';
import { EXTRA, MAIN, makeItem } from '../engine/items.js';
import { lastWorn } from '../engine/daily.js';
import { detailOf, shortOf, whenText } from '../i18n.js';
import { matches, restsToday, timesWorn } from '../brain.js';

const EXAMPLE = { shirt: ['tee', 'white'], pants: ['jeans', 'denimdark'], jacket: ['bomber', 'olive'], shoes: ['sneakers', 'white'] };

function own(ctx, item) {
  const { s, t, lang, today } = ctx;
  const rest = restsToday(ctx, item);
  const last = lastWorn(item, s.log);
  const note = rest && last !== today ? t.closet.rests(item) : last ? whenText(last, today, lang) : '';
  return `<button type="button" class="own${rest ? ' rest' : ''}" data-key="${item.id}" aria-label="${esc(`${nameOf(item, lang)}${note ? `, ${note}` : ''}`)}" ${act('go', `piece/${item.id}`)}>${itemPic(item, 50)}<span>${esc(shortOf(item, lang))}</span><small>${esc(note)}</small></button>`;
}

export function closet(ctx) {
  const { s, t } = ctx;
  const section = (name, slots) => {
    const items = s.clothes.filter((i) => slots.includes(i.slot));
    return items.length ? `<section class="group" data-key="${name}"><h2>${t.groups[name]} <span>${items.length}</span></h2><div class="four">${items.map((i) => own(ctx, i)).join('')}</div></section>` : '';
  };
  const body = s.clothes.length
    ? MAIN.map((slot) => section(slot, [slot])).join('') + section('extra', EXTRA)
    : `<div class="card today"><p>${t.closet.empty}</p>${button(t.home.addClothes, 'go', 'setup/1', 'ink')}</div>`;
  return `${head(t, t.closet.title, { end: round('plus', t.closet.add, 'sheet', 'addWhat') })}<main class="closet">${body}</main>${nav(t, 'closet')}`;
}

export const addWhat = ({ t }) => `<h2>${t.closet.addWhat}</h2><div class="four">${MAIN.map((slot) =>
  tile(itemPic(makeItem(slot, ...EXAMPLE[slot]), 52), t.slots[slot], 'go', `item/${slot}`)).join('')}</div><div class="four">${EXTRA.map((slot) =>
  tile(`<span class="plus">${icon(slot, 34, 1.5)}</span>`, t.slots[slot], 'go', `item/${slot}`)).join('')}</div>${button(t.closet.many, 'go', 'setup/1')}`;

export function piece(ctx) {
  const { s, t, lang, today, route } = ctx;
  const item = s.clothes.find((i) => i.id === route[1]);
  if (!item) return closet(ctx);
  const last = lastWorn(item, s.log);
  const facts = [detailOf(item, { open: true }, lang)].filter((x) => x && item.slot !== 'jacket');
  const others = MAIN.includes(item.slot) ? matches(ctx, item) : [];
  return `${head(t, nameOf(item, lang), { back: true })}<main class="piece"><div class="card close-up">${itemPic(item, 190, nameOf(item, lang))}</div>
    <p class="facts">${[...facts, t.closet.worn(timesWorn(s, item)), last ? t.closet.last(whenText(last, today, lang)) : ''].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join('')}</p>
    ${others.length ? `<section class="strip"><h2>${t.closet.goesWith}</h2><div class="matches">${others.map((i) => `<span title="${esc(nameOf(i, lang))}">${itemPic(i, 52, nameOf(i, lang))}</span>`).join('')}</div></section>` : ''}
    <div class="bottom">${button(t.closet.lookWith, 'lookWith', item.id, 'ink')}<div class="two">${button(`${icon('edit', 20)}${t.closet.edit}`, 'go', `item/${item.slot}/${item.id}`)}${button(`${icon('trash', 20)}${t.closet.remove}`, 'removeItem', item.id)}</div></div></main>`;
}
