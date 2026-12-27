// What to buy: the pieces that add the most looks, with a price and a store.
import { act, button, dollOf, esc, head, icon, itemPic, nameOf, nav } from './parts.js';
import { keyOf } from '../engine/items.js';
import { CHECKED, searchLink } from '../data/products.js';
import { shortDate } from '../i18n.js';
import { matches, toBuy } from '../brain.js';

const price = (product) => (product ? `<span class="price" dir="ltr">₪${product.price}</span>` : '');
const count = (t, n) => (n === 1 ? t.buy.looks(1) : `${t.buy.looksParts[0]} <strong>${n}</strong> ${t.buy.looksParts[1]}`);

export function buy(ctx) {
  const { t, lang } = ctx;
  const { gap, items } = toBuy(ctx);
  let body;
  if (!gap) body = `<div class="card today"><p>${t.buy.needFirst}</p>${button(t.home.addClothes, 'go', 'setup/1', 'ink')}</div>`;
  else if (!items.length) body = `<div class="card today"><p>${t.buy.nothing}</p></div>`;
  else {
    const [first, ...rest] = items;
    body = `<p class="lead">${t.buy.gaps[gap.code]}</p>
      <button type="button" class="card first-buy" ${act('go', `product/${keyOf(first.item)}`)}><span><b>${esc(nameOf(first.item, lang))}</b><span>${count(t, first.count)}</span>${price(first.product)}</span>${dollOf(first.look, lang)}</button>
      ${rest.map((r) => `<button type="button" class="card product" data-key="${keyOf(r.item)}" ${act('go', `product/${keyOf(r.item)}`)}>${itemPic(r.item, 64)}<span>${esc(nameOf(r.item, lang))}<small>${t.buy.looks(r.count)}</small></span>${price(r.product)}</button>`).join('')}
      ${items.some((i) => i.product) ? `<p class="hint">${t.buy.checked(shortDate(CHECKED))}</p>` : ''}`;
  }
  return `${head(t, t.buy.title)}<main class="buy">${body}</main>${nav(t, 'buy')}`;
}

export function product(ctx) {
  const { t, lang, route } = ctx;
  const found = toBuy(ctx).items.find((i) => keyOf(i.item) === route[1]);
  if (!found) return buy(ctx);
  const { item, look, product: real } = found;
  const others = matches(ctx, item);
  const store = real
    ? `<div class="store"><span class="price" dir="ltr">₪${real.price}</span><span>${esc(real.store)}<small>${t.buy.checkedOne(shortDate(real.checked || CHECKED))}</small></span></div><p class="hint">${esc(real.name)}</p>`
    : '';
  const link = `<a class="btn ink" href="${esc(real ? real.url : searchLink(nameOf(item, 'he')))}" target="_blank" rel="noopener noreferrer">${real ? t.buy.store : t.buy.find}${icon('out', 20)}</a>`;
  return `${head(t, nameOf(item, lang), { back: true })}<main class="product-page"><div class="duo plain"><div>${itemPic(item, 150, nameOf(item, lang))}</div><div aria-label="${t.buy.dummy}">${dollOf(look, lang)}</div></div>${store}
    ${others.length ? `<section class="strip"><h2>${t.closet.goesWith}</h2><div class="matches">${others.slice(0, 12).map((i) => `<span>${itemPic(i, 52, nameOf(i, lang))}</span>`).join('')}</div></section>` : ''}
    <div class="bottom">${link}${button(t.buy.have, 'have', keyOf(item))}</div></main>`;
}
