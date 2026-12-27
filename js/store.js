// Saves everything on the phone, as one object, after every change.
import { TYPES, SLOTS, OCCASIONS, makeItem } from './engine/items.js';
import { COLORS } from './engine/colors.js';
import { CITIES } from './data/cities.js';

const NAME = 'outfits';

export const empty = () => ({
  v: 1,
  lang: 'he',
  setupDone: false,
  city: null, // id from data/cities.js
  clothes: [], // items with id and added date
  missing: [], // 'slot:type:color' for "I don't have it"
  skip: null, // { date, items } for "not today"
  log: [], // { id, date, occasion, score, look }, newest first
  saved: [], // same shape as log
  draft: null, // { date, occasion, look, kind: 'new' | 'view' }
  today: null, // { date, occasion, look, seen, anyway }
  weather: null, // { date, at, feels, rain }
  backupAt: null,
  savedAt: 0,
});

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ---------- checking what comes in ----------

const isDate = (d) => typeof d === 'string' && /^\d{4}-\d\d-\d\d$/.test(d) && !Number.isNaN(Date.parse(d));
const isId = (id) => typeof id === 'string' && /^[\w-]{1,40}$/.test(id);
const isOccasion = (o) => OCCASIONS.includes(o);
const isKey = (key) => {
  if (typeof key !== 'string') return false;
  const [slot, type, color, more] = key.split(':');
  return more === undefined && !!TYPES[slot]?.[type] && !!COLORS[color];
};

function cleanItem(raw, slot) {
  if (!raw || typeof raw !== 'object' || !SLOTS.includes(raw.slot) || (slot && raw.slot !== slot)) return null;
  if (!Object.hasOwn(TYPES[raw.slot], raw.type) || !Object.hasOwn(COLORS, raw.color)) return null;
  const item = makeItem(raw.slot, raw.type, raw.color, { neck: raw.neck === 'v' ? 'v' : 'round', pattern: raw.pattern, fit: raw.fit });
  if (isId(raw.id)) item.id = raw.id;
  if (isDate(raw.added)) item.added = raw.added;
  return item;
}

export function cleanLook(raw) {
  const look = {};
  if (!raw || typeof raw !== 'object') return look;
  for (const slot of SLOTS) {
    const item = cleanItem(raw[slot], slot);
    if (item) look[slot] = item;
  }
  look.open = !!(look.jacket && raw.open);
  return look;
}

function cleanEntry(raw) {
  if (!raw || !isDate(raw.date)) return null;
  const look = cleanLook(raw.look);
  if (!look.pants && !look.shirt) return null;
  const score = Number(raw.score);
  return {
    id: isId(raw.id) ? raw.id : newId(),
    date: raw.date,
    occasion: isOccasion(raw.occasion) ? raw.occasion : null,
    score: Number.isFinite(score) ? Math.min(10, Math.max(1, score)) : 5,
    look,
  };
}

const list = (value) => (Array.isArray(value) ? value : []);

/** Builds a safe state from anything. Returns null if it isn't ours. */
export function clean(raw) {
  if (!raw || typeof raw !== 'object' || raw.v !== 1 || !Array.isArray(raw.clothes) || !Array.isArray(raw.log)) return null;
  const s = empty();
  s.lang = raw.lang === 'en' ? 'en' : 'he';
  s.setupDone = !!raw.setupDone;
  s.city = CITIES.some((c) => c.id === raw.city) ? raw.city : null;
  const ids = new Set();
  for (const item of raw.clothes.map((i) => cleanItem(i)).filter(Boolean)) {
    if (!item.id || ids.has(item.id)) item.id = newId();
    ids.add(item.id);
    s.clothes.push(item);
  }
  s.missing = [...new Set(list(raw.missing).filter(isKey))];
  if (raw.skip && isDate(raw.skip.date)) s.skip = { date: raw.skip.date, items: list(raw.skip.items).filter((i) => isId(i) || isKey(i)) };
  s.log = raw.log.map(cleanEntry).filter(Boolean).sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  s.saved = list(raw.saved).map(cleanEntry).filter(Boolean);
  if (raw.draft && isDate(raw.draft.date)) {
    s.draft = { date: raw.draft.date, occasion: isOccasion(raw.draft.occasion) ? raw.draft.occasion : null, look: cleanLook(raw.draft.look), kind: raw.draft.kind === 'view' ? 'view' : 'new' };
  }
  if (raw.today && isDate(raw.today.date) && isOccasion(raw.today.occasion)) {
    const look = raw.today.look ? cleanLook(raw.today.look) : null;
    s.today = { date: raw.today.date, occasion: raw.today.occasion, look, seen: list(raw.today.seen).map(cleanLook).filter((l) => l.shirt && l.pants), anyway: !!raw.today.anyway };
  }
  const w = raw.weather;
  if (w && isDate(w.date) && Number.isFinite(w.feels) && Number.isFinite(w.at)) s.weather = { date: w.date, at: w.at, feels: w.feels, rain: !!w.rain };
  s.backupAt = isDate(raw.backupAt) ? raw.backupAt : null;
  s.savedAt = Number.isFinite(raw.savedAt) ? raw.savedAt : 0;
  return s;
}

// ---------- saving ----------

let db = null;
const openDb = () => new Promise((resolve, reject) => {
  const ask = indexedDB.open(NAME, 1);
  ask.onupgradeneeded = () => ask.result.createObjectStore('kv');
  ask.onsuccess = () => resolve(ask.result);
  ask.onerror = () => reject(ask.error);
});
const inDb = (mode, work) => new Promise((resolve, reject) => {
  const t = db.transaction('kv', mode);
  const ask = work(t.objectStore('kv'));
  t.oncomplete = () => resolve(ask.result);
  t.onerror = () => reject(t.error);
  t.onabort = () => reject(t.error);
});

const parse = (text) => { try { return JSON.parse(text); } catch { return null; } };

/** Reads both copies and keeps the newer one. */
export async function load() {
  const found = [];
  try { found.push(clean(parse(localStorage.getItem(NAME)))); } catch { /* storage is blocked */ }
  try {
    db = await openDb();
    found.push(clean(await inDb('readonly', (kv) => kv.get('state'))));
  } catch { db = null; }
  return found.filter(Boolean).sort((a, b) => b.savedAt - a.savedAt)[0] || null;
}

/** The quick copy is written right away, in case the app is closed in the same second. */
export function save(state) {
  state.savedAt = Date.now();
  let saved = false;
  try { localStorage.setItem(NAME, JSON.stringify(state)); saved = true; } catch { /* full or blocked */ }
  if (!db) return Promise.resolve(saved);
  return inDb('readwrite', (kv) => kv.put(JSON.parse(JSON.stringify(state)), 'state')).then(() => true, () => saved);
}

export const askToKeep = () => { navigator.storage?.persist?.().catch(() => {}); };

// ---------- backup file ----------

export const backupText = (state) => JSON.stringify({ app: NAME, ...state }, null, 1);
export function readBackup(text) {
  const raw = parse(text);
  return raw && raw.app === NAME ? clean(raw) : null;
}
