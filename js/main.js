// Starts the app: loads what's saved, shows the right screen and listens to the buttons.
import { ACTIONS, INPUTS, ONLY_MOVES, enter, freshUi, newDay, settle } from './actions.js';
import { DEFS } from './draw.js';
import { esc, paint } from './html.js';
import { TEXT } from './i18n.js';
import { askToKeep, empty, load, save } from './store.js';
import { getWeather, needsUpdate, weatherFor } from './weather.js';
import { SCREENS, SHEETS } from './screens/all.js';

const root = document.getElementById('app');
const sheet = document.getElementById('sheet');
const toast = document.getElementById('toast');
document.getElementById('defs').innerHTML = DEFS;

let state = empty();
let route = ['home'];
let move = null; // where to go when the current action ends
const ui = freshUi();
const scrolls = new Map();

const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const depth = () => history.state?.n || 0;

/** What screens and actions work with. */
const c = {
  ui,
  get s() { return state; },
  set s(next) { state = next; },
  get t() { return TEXT[state.lang]; },
  get lang() { return state.lang; },
  get today() { return today(); },
  get weather() { return weatherFor(state, today()); },
  get route() { return route; },
  get from() { return history.state?.from; },
  go: (path) => { move = { path }; },
  replace: (path) => { move = { path, replace: true }; },
  back: () => { move = { back: true }; },
  restart: (path) => { move = { path, first: true }; },
  download,
  refreshWeather,
  askToKeep,
  install,
};

// ---------- drawing ----------

function draw(fresh = false) {
  const { t } = c;
  const page = document.documentElement;
  page.lang = t.lang;
  page.dir = t.dir;
  document.title = t.app;
  root.dataset.screen = route[0];
  paint(root, SCREENS[route[0]](c), fresh);
  drawSheet();
  drawToast();
}

function drawSheet() {
  const kind = ui.sheet?.kind;
  if (kind) {
    paint(sheet, SHEETS[kind](c), sheet.dataset.kind !== kind);
    sheet.dataset.kind = kind;
    if (!sheet.open) sheet.showModal();
  } else if (sheet.open) sheet.close();
}

let toastTimer = 0;
let toastShown = null;
function drawToast() {
  const now = ui.toast;
  if (now?.id !== toastShown) {
    toastShown = now?.id;
    clearTimeout(toastTimer);
    if (now) toastTimer = setTimeout(() => { ui.toast = null; ui.undo = null; drawToast(); }, now.undo ? 9000 : 4000);
  }
  toast.dataset.over = root.querySelector('.nav, .setup .bottom, .panel')?.className || '';
  paint(toast, now ? `<div data-key="${now.id}"><span>${esc(now.text)}</span>${now.undo ? `<button type="button" data-act="undo">${c.t.undo}</button>` : ''}</div>` : '');
}

/** If something breaks, say so instead of showing an empty page. */
function trouble(error) {
  console.error(error);
  paint(root, `<main class="trouble"><p>${c.t.problem}</p><button type="button" class="btn ink" data-reload>${c.t.reload}</button></main>`, true);
}

// ---------- moving between screens ----------

function readRoute() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').map((p) => { try { return decodeURIComponent(p); } catch { return ''; } });
  return Object.hasOwn(SCREENS, parts[0]) ? parts : ['home'];
}

function open(scroll = 0) {
  route = readRoute();
  ui.sheet = null;
  const other = enter(c, route);
  if (other) {
    history.replaceState(history.state, '', `#/${other}`);
    route = readRoute();
    enter(c, route);
  }
  draw(true);
  window.scrollTo(0, scroll);
  root.querySelector('h1')?.focus({ preventScroll: true });
}

let first = null; // the screen that takes the place of everything before it
function follow({ path = 'home', replace, back, first: restart }) {
  if (back || restart) {
    if (restart || depth() === 0) first = path;
    if (depth() > 0) history.go(restart ? -depth() : -1); // continues in popstate
    else arrive();
    return;
  }
  scrolls.set(depth(), window.scrollY);
  if (replace) history.replaceState({ n: depth(), from: history.state?.from }, '', `#/${path}`);
  else history.pushState({ n: depth() + 1, from: route[0] }, '', `#/${path}`);
  open();
}

function arrive() {
  const scroll = first ? 0 : scrolls.get(depth()) || 0;
  if (first) history.replaceState({ n: 0 }, '', `#/${first}`);
  first = null;
  open(scroll);
}
window.addEventListener('popstate', () => { try { arrive(); } catch (e) { trouble(e); } });

// ---------- buttons ----------

function run(name, arg) {
  try {
    const before = ui.toast;
    move = null;
    ACTIONS[name](c, arg);
    if (ui.toast === before && !ONLY_MOVES.has(name)) { ui.toast = null; ui.undo = null; }
    settle(c);
    save(state);
    if (move) follow(move);
    else draw();
  } catch (e) { trouble(e); }
}

document.addEventListener('click', (e) => {
  if (e.target === sheet) return run('closeSheet'); // outside the sheet
  if (e.target.closest('[data-reload]')) return location.reload();
  const el = e.target.closest('[data-act]');
  if (el) run(el.dataset.act, el.dataset.arg);
});
document.addEventListener('input', (e) => {
  const name = e.target.dataset?.input;
  if (name) { INPUTS[name](c, e.target.value); draw(); }
});
document.addEventListener('change', async (e) => {
  const name = e.target.dataset?.file;
  const [file] = e.target.files || [];
  if (!name || !file) return;
  const text = await file.text();
  e.target.value = '';
  run(name, text);
});
sheet.addEventListener('close', () => { if (ui.sheet) { ui.sheet = null; draw(); } });

// ---------- the phone ----------

function download(name, text) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}

async function refreshWeather() {
  const day = today();
  if (!needsUpdate(state, day)) return;
  const asked = state.city;
  try {
    const weather = await getWeather(asked, day);
    if (!weather || state.city !== asked) return;
    state.weather = weather;
    save(state);
    if (['home', 'score', 'change'].includes(route[0])) draw();
  } catch { /* no internet: the usual weather for the month is used */ }
}

window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ui.install = e; if (['home', 'settings'].includes(route[0])) draw(); });
window.addEventListener('appinstalled', () => { ui.install = null; draw(); });
async function install() {
  const ask = ui.install;
  ui.install = null;
  await ask?.prompt();
}

// A new day while the app stayed open.
let lastDay = today();
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  refreshWeather();
  if (today() !== lastDay) { lastDay = today(); newDay(c); draw(); }
});

// ---------- start ----------

async function start() {
  const found = await load();
  if (found) state = found;
  if (!state.setupDone && !state.clothes.length && readRoute()[0] === 'home') history.replaceState({ n: 0 }, '', '#/setup/1');
  try { open(); } catch (e) { trouble(e); }
  refreshWeather();
  if ('serviceWorker' in navigator && (location.hostname !== 'localhost' || location.search === '?sw')) navigator.serviceWorker.register('./sw.js').catch(() => {});
}
start();
