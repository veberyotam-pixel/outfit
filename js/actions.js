// What every button does. Each action gets the app context c and the button's value.
// c.s is everything that's saved, c.ui is only for what's on the screen right now.
import { COLORS } from './engine/colors.js';
import { EXTRA, MAIN, OCCASIONS, SLOTS, TYPES, colorsFor, firstTypes, keyOf, makeItem } from './engine/items.js';
import { score, shown } from './engine/score.js';
import { findSame } from './engine/advice.js';
import { isSkipped, nextIdea } from './engine/daily.js';
import { backupText, empty, newId, readBackup } from './store.js';
import { nameOf } from './i18n.js';
import { advise, ideasNow, sameLook, timesWorn, todayIdeas } from './brain.js';
import { STEPS } from './screens/more.js';

export const freshUi = () => ({ slot: 'shirt', extra: null, item: null, moreTypes: false, query: '', sheet: null, toast: null, undo: null, install: null });

// ---------- helpers ----------

const copy = (value) => JSON.parse(JSON.stringify(value));
const canScore = (look) => !!(look?.pants && (look.shirt || look.jacket));

/** Remembers how things were, for the undo button. */
const keep = (c) => { c.ui.undo = JSON.stringify(c.s); };
const say = (c, text, undo = false) => { c.ui.toast = { text, undo, id: newId() }; };

function addClothing(c, item) {
  const saved = { ...item, id: newId(), added: c.today };
  c.s.clothes.push(saved);
  c.s.missing = c.s.missing.filter((key) => key !== keyOf(item));
  return saved;
}

/** "I don't have it": out of the closet, and never offered again. Extras are never offered anyway. */
function neverAgain(c, item) {
  const { s } = c;
  s.clothes = s.clothes.filter((i) => i.id !== item.id);
  if (!MAIN.includes(item.slot)) return;
  const key = keyOf(item);
  if (!s.clothes.some((i) => keyOf(i) === key) && !s.missing.includes(key)) s.missing.push(key);
}

function skipToday(c, item) {
  const { s, today } = c;
  if (s.skip?.date !== today) s.skip = { date: today, items: [] };
  s.skip.items.push(item.id || keyOf(item));
}

const newDraft = (c, look = {}) => ({
  date: c.today,
  occasion: c.s.today?.date === c.today ? c.s.today.occasion : null,
  look: { open: false, ...look },
  kind: 'new',
});
const firstEmpty = (look) => MAIN.find((slot) => !look[slot]) || 'shirt';

/** Finds the next outfit for today. After a few, it stops before the weak ones. */
function suggest(c) {
  const { s } = c;
  const idea = nextIdea(todayIdeas(c), s.today.seen);
  s.today.look = idea && (s.today.seen.length < 2 || shown(idea.score) >= 7) ? copy(idea.look) : null;
}

function wearLook(c, look, occasion) {
  const { s, today, t } = c;
  keep(c);
  const entry = { id: newId(), date: today, occasion, score: score(look, occasion).score, look: copy(look) };
  s.log = [entry, ...s.log.filter((d) => !(d.date === today && d.occasion === occasion))];
  s.draft = null;
  s.today = null;
  say(c, t.worn, true);
  c.restart('home');
}

const findEntry = (c, arg) => {
  const [list, id] = arg.split(':');
  return { list, entry: c.s[list === 'log' ? 'log' : 'saved'].find((d) => d.id === id) };
};

const changing = (c) => c.route[1].split('+');

// ---------- the actions ----------

export const ACTIONS = {
  // Moving around
  go: (c, path) => c.go(path),
  back: (c) => c.back(),
  tab(c, name) {
    if (c.route[0] === name) return;
    if (name === 'home') c.restart('home');
    else if (c.route[0] === 'home') c.go(name);
    else c.replace(name);
  },
  sheet: (c, kind) => { c.ui.sheet = { kind }; },
  closeSheet: (c) => { c.ui.sheet = null; },
  undo(c) {
    if (!c.ui.undo) return;
    const { lang } = c.s;
    c.s = { ...JSON.parse(c.ui.undo), lang };
    c.ui.undo = null;
    c.ui.toast = null;
    if (c.route[0] === 'setup' && c.s.setupDone) c.restart('home');
  },
  lang: (c) => { c.s.lang = c.s.lang === 'he' ? 'en' : 'he'; },
  setLang: (c, lang) => { c.s.lang = lang === 'en' ? 'en' : 'he'; },
  install: (c) => c.install(),

  // Home
  occasion(c, id) {
    const { s, today } = c;
    if (!OCCASIONS.includes(id)) return;
    if (s.today?.occasion === id && s.today.date === today) { s.today = null; return; }
    s.today = { date: today, occasion: id, look: null, seen: [], anyway: false };
    suggest(c);
  },
  another(c) {
    if (!c.s.today?.look) return;
    c.s.today.seen.push(c.s.today.look);
    suggest(c);
  },
  notToday: (c) => { c.ui.sheet = { kind: 'whatNot' }; },
  skipPiece(c, slot) {
    const { s, t, lang } = c;
    const item = s.today?.look?.[slot];
    c.ui.sheet = null;
    if (!item) return;
    keep(c);
    skipToday(c, item);
    suggest(c);
    say(c, t.change.later(item, nameOf(item, lang)), true);
  },
  anyway(c) { c.s.today.anyway = true; c.s.today.seen = []; suggest(c); },
  again(c) { c.s.today.seen = []; if (c.s.skip?.date === c.today) c.s.skip = null; suggest(c); },
  wearToday: (c) => { if (c.s.today?.look) wearLook(c, c.s.today.look, c.s.today.occasion); },
  openLook(c, arg) {
    const { entry } = findEntry(c, arg);
    if (!entry) return;
    c.s.draft = { date: c.today, occasion: entry.occasion, look: copy(entry.look), kind: 'view' };
    c.go('score');
  },
  removeEntry(c, arg) {
    const { list, entry } = findEntry(c, arg);
    if (!entry) return;
    keep(c);
    c.s[list] = c.s[list].filter((d) => d !== entry);
    say(c, list === 'log' ? c.t.days.removed : c.t.score.unsaved, true);
  },

  // A new look
  newLook(c) {
    const { s, ui, today } = c;
    if (s.draft?.kind !== 'new' || s.draft.date !== today) s.draft = newDraft(c);
    if (s.today?.date === today) s.draft.occasion = s.today.occasion;
    ui.slot = firstEmpty(s.draft.look);
    ui.extra = null;
    c.go('new');
  },
  editLook(c) { c.s.draft.kind = 'new'; c.ui.slot = 'shirt'; c.ui.extra = null; c.go('new'); },
  slot(c, slot) { c.ui.slot = slot; c.ui.extra = null; },
  extra(c, slot) { c.ui.extra = EXTRA.includes(slot) ? slot : null; },
  pick(c, id) {
    const { s, ui } = c;
    const item = s.clothes.find((i) => i.id === id);
    if (!item) return;
    const { slot } = item;
    const { look } = s.draft;
    const had = look[slot];
    if (had?.id === id) {
      delete look[slot];
      if (slot === 'jacket') look.open = false;
      return;
    }
    look[slot] = { ...item };
    // The first time, move on to the next empty slot. After a jacket stay, to choose open or closed.
    if (!had && (slot === 'shirt' || slot === 'pants')) ui.slot = MAIN.slice(MAIN.indexOf(slot) + 1).find((x) => !look[x]) || slot;
  },
  jacket: (c, way) => { c.s.draft.look.open = way === 'open' && !!c.s.draft.look.jacket; },
  where(c, id) {
    if (!OCCASIONS.includes(id)) return;
    const then = c.ui.sheet?.then;
    c.s.draft.occasion = id;
    c.ui.sheet = null;
    if (then) c.go(then);
  },
  askScore(c) {
    const { look, occasion } = c.s.draft;
    if (!canScore(look)) {
      c.ui.slot = look.pants ? 'shirt' : look.shirt || look.jacket ? 'pants' : 'shirt';
      c.ui.extra = null;
      say(c, c.t.look.needBoth);
    } else if (!occasion) c.ui.sheet = { kind: 'where', then: 'score' };
    else c.go('score');
  },

  // One piece of clothing
  moreTypes: (c) => { c.ui.moreTypes = true; },
  itemType(c, type) {
    const { item } = c.ui;
    const usual = colorsFor(item.slot, type);
    const wasDenim = COLORS[item.color].family === 'denim';
    const denim = !!TYPES[item.slot][type].denim;
    const color = (wasDenim && !denim) || (denim && !TYPES[item.slot][item.type].denim && !usual.includes(item.color)) ? usual[0] : item.color;
    c.ui.item = { ...makeItem(item.slot, type, color, { neck: item.neck, pattern: item.pattern, fit: item.fit }), ...(item.id && { id: item.id, added: item.added }) };
    c.ui.query = '';
  },
  itemColor(c, color) {
    const { item } = c.ui;
    if (!COLORS[color]) return;
    item.color = makeItem(item.slot, item.type, color).color;
    c.ui.query = '';
  },
  itemNeck: (c, neck) => { c.ui.item.neck = neck; },
  itemPattern: (c, pattern) => { c.ui.item.pattern = pattern; },
  itemFit: (c, fit) => { c.ui.item.fit = fit; },
  saveItem(c) {
    const { s, ui, t, lang } = c;
    const { item } = ui;
    let saved;
    if (item.id) {
      saved = { ...item };
      s.clothes = s.clothes.map((i) => (i.id === item.id ? saved : i));
      s.missing = s.missing.filter((key) => key !== keyOf(item));
    } else saved = addClothing(c, item);
    if (c.from === 'new' && s.draft) {
      s.draft.look[saved.slot] = { ...saved };
      const main = MAIN.includes(saved.slot);
      ui.slot = main ? saved.slot : 'extra';
      ui.extra = main ? null : saved.slot;
    }
    if (c.from !== 'new') say(c, t.item.saved(nameOf(saved, lang))); // in a new look you see it right away
    c.back();
  },

  // The score
  easy(c) {
    const { easy } = advise(c);
    if (!easy) return;
    const { t } = c;
    keep(c);
    c.s.draft.look = copy(easy.look);
    say(c, { open: t.score.opened, close: t.score.closedIt }[easy.code] || t.score.tookOff(easy.item.slot), true);
  },
  wear: (c) => { if (canScore(c.s.draft?.look)) wearLook(c, c.s.draft.look, c.s.draft.occasion); },
  saveLook(c) {
    const { s, t, today } = c;
    const { look, occasion } = s.draft;
    keep(c);
    const old = s.saved.find((d) => sameLook(d.look, look));
    if (old) s.saved = s.saved.filter((d) => d !== old);
    else s.saved.unshift({ id: newId(), date: today, occasion, score: score(look, occasion).score, look: copy(look) });
    say(c, old ? t.score.unsaved : t.score.saved, true);
  },
  toScore: (c) => c.back(),
  swap(c) {
    const { s, t } = c;
    const idea = ideasNow(c, changing(c))[0];
    if (!idea) return;
    keep(c);
    const look = copy(idea.look);
    // Choosing something new means you have it, so it goes into the closet.
    for (const item of idea.items) look[item.slot] = { ...(item.id ? item : findSame(s.clothes, item) || addClothing(c, item)) };
    s.draft.look = look;
    say(c, t.score.changed, true);
    c.back();
  },
  dontHave(c, slot) {
    const idea = ideasNow(c, changing(c))[0];
    if (!idea) return;
    if (idea.items.length > 1 && !slot) { c.ui.sheet = { kind: 'whichMissing' }; return; }
    const item = idea.items.find((i) => i.slot === slot) || idea.items[0];
    c.ui.sheet = null;
    keep(c);
    neverAgain(c, item);
    say(c, c.t.change.never(item, nameOf(item, c.lang)), true);
  },
  skipIdea(c, slot) {
    const idea = ideasNow(c, changing(c))[0];
    if (!idea) return;
    if (idea.items.length > 1 && !slot) { c.ui.sheet = { kind: 'whichNot' }; return; }
    const item = idea.items.find((i) => i.slot === slot) || idea.items[0];
    c.ui.sheet = null;
    keep(c);
    skipToday(c, item);
    say(c, c.t.change.later(item, nameOf(item, c.lang)), true);
  },

  // The closet and the shop
  lookWith(c, id) {
    const item = c.s.clothes.find((i) => i.id === id);
    if (!item) return;
    c.s.draft = newDraft(c, { [item.slot]: { ...item } });
    c.ui.slot = firstEmpty(c.s.draft.look);
    c.ui.extra = null;
    c.go('new');
  },
  removeItem(c, id) {
    const item = c.s.clothes.find((i) => i.id === id);
    if (!item) return;
    keep(c);
    neverAgain(c, item);
    say(c, c.t.closet.removed(item, nameOf(item, c.lang)), true);
    c.back();
  },
  have(c, key) {
    const [slot, type, color] = key.split(':');
    const item = makeItem(slot, type, color);
    keep(c);
    if (!findSame(c.s.clothes, item)) addClothing(c, item);
    say(c, c.t.item.saved(nameOf(item, c.lang)), true);
    c.back();
  },

  // Setup
  setupPick(c, key) {
    const { s } = c;
    const old = s.clothes.find((i) => keyOf(i) === key);
    if (!old) { addClothing(c, makeItem(...key.split(':'))); return; }
    if (timesWorn(s, old)) { // a slip here would lose its history
      keep(c);
      say(c, c.t.closet.removed(old, nameOf(old, c.lang)), true);
    }
    s.clothes = s.clothes.filter((i) => i !== old);
  },
  setupNext(c) {
    const n = Number(c.route[1]) || 1;
    if (n < STEPS.length) c.go(`setup/${n + 1}`);
    else ACTIONS.setupLater(c);
  },
  setupLater(c) { c.s.setupDone = true; c.askToKeep(); c.restart('home'); },

  // Settings
  pickCity(c, id) { c.s.city = id; c.s.weather = null; c.refreshWeather(); c.back(); },
  saveBackup(c) { c.s.backupAt = c.today; c.download(`outfits-${c.today}.json`, backupText(c.s)); },
  loadBackup(c, text) {
    const next = readBackup(text);
    if (!next) { say(c, c.t.settings.badFile); return; }
    keep(c);
    c.s = { ...next, lang: c.s.lang, setupDone: true };
    say(c, c.t.settings.loaded, true);
    c.refreshWeather();
  },
  suggestAgain(c, key) {
    const item = makeItem(...key.split(':'));
    keep(c);
    c.s.missing = c.s.missing.filter((k) => k !== key);
    say(c, c.t.settings.backAgain(item, nameOf(item, c.lang)), true);
  },
  wipe(c) {
    keep(c);
    c.s = { ...empty(), lang: c.s.lang };
    c.ui.sheet = null;
    say(c, c.t.settings.wiped, true);
    c.restart('setup/1');
  },
};

/** Typing in a search box. */
export const INPUTS = { color: (c, text) => { c.ui.query = text; }, city: (c, text) => { c.ui.query = text; } };

/** These only move around, so an undo that's on the screen stays. */
export const ONLY_MOVES = new Set(['go', 'back', 'tab', 'sheet', 'closeSheet', 'toScore', 'lang', 'setLang', 'slot', 'extra', 'moreTypes', 'notToday']);

// ---------- around every action ----------

/** Runs when a screen opens. Returns another path if this screen can't open now. */
export function enter(c, [name, a, b]) {
  const { s, ui, today } = c;
  ui.query = '';
  ui.moreTypes = false;
  if (s.today && s.today.date !== today) s.today = null;
  if (name === 'home' && s.today && !s.today.look && s.today.seen.length === 0) suggest(c);
  if (name === 'new' && s.draft?.date !== today) {
    s.draft = newDraft(c);
    ui.slot = 'shirt';
    ui.extra = null;
  }
  if (name === 'item') {
    const slot = SLOTS.includes(a) ? a : 'shirt';
    const type = b && Object.hasOwn(TYPES[slot], b) ? b : firstTypes(slot)[0];
    const old = b && s.clothes.find((i) => i.id === b);
    ui.item = old ? { ...old } : makeItem(slot, type, colorsFor(slot, type)[0]);
  }
  if ((name === 'score' || name === 'change') && !canScore(s.draft?.look)) return 'home';
  if (name === 'change' && !(a && a.split('+').every((slot) => MAIN.includes(slot)))) return 'score';
  return null;
}

/** The app stayed open overnight: yesterday's suggestion and any open question go away. */
export function newDay(c) {
  c.ui.sheet = null;
  settle(c);
}

/** After every change: today's suggestion and the look being made follow the closet. */
export function settle(c) {
  const { s, today } = c;
  const owned = new Map(s.clothes.map((i) => [i.id, i]));
  const renew = (look) => { for (const slot of SLOTS) if (owned.has(look[slot]?.id)) look[slot] = { ...owned.get(look[slot].id) }; };
  if (s.draft) renew(s.draft.look);
  if (s.today && s.today.date !== today) s.today = null;
  // A piece that's gone, changed or skipped today means a new suggestion.
  const stale = (item) => {
    const now = owned.get(item.id);
    return !now || isSkipped(now, s.skip, today) || JSON.stringify(now) !== JSON.stringify(item);
  };
  if (s.today?.look && MAIN.some((slot) => s.today.look[slot] && stale(s.today.look[slot]))) suggest(c);
}
