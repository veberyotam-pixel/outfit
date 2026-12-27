// Keeps a copy of the app on the phone, so it opens fast and works without internet.
// The next two lines are written by "npm run offline". Run it after every change, or phones keep the old version.
const VERSION = '401ad0e53e';
const FILES = [
  'css/app.css',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-full-512.png',
  'icons/icon.svg',
  './',
  'js/actions.js',
  'js/brain.js',
  'js/data/cities.js',
  'js/data/products.js',
  'js/draw.js',
  'js/engine/advice.js',
  'js/engine/charts.js',
  'js/engine/colors.js',
  'js/engine/daily.js',
  'js/engine/items.js',
  'js/engine/score.js',
  'js/engine/shop.js',
  'js/engine/style.js',
  'js/html.js',
  'js/i18n.js',
  'js/main.js',
  'js/screens/all.js',
  'js/screens/buy.js',
  'js/screens/closet.js',
  'js/screens/home.js',
  'js/screens/look.js',
  'js/screens/more.js',
  'js/screens/parts.js',
  'js/screens/score.js',
  'js/store.js',
  'js/weather.js',
  'manifest.webmanifest',
];

const APP = `outfits-app-${VERSION}`;
const FONTS = 'outfits-fonts';
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Hebrew:wght@400;500;600;700&display=swap';

// A new version waits until the app is closed, so one visit never mixes old and new files.
self.addEventListener('install', (e) => e.waitUntil(Promise.all([
  caches.open(APP).then((copy) => copy.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))),
  keepFonts().catch(() => {}), // the app also works with the phone's own font
])));

self.addEventListener('activate', (e) => e.waitUntil((async () => {
  // Other apps can live on the same address, so only this app's old copies are removed.
  const old = (await caches.keys()).filter((name) => name.startsWith('outfits-app-') && name !== APP);
  await Promise.all(old.map((name) => caches.delete(name)));
  await self.clients.claim();
})()));

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const { href, origin, host } = new URL(request.url);
  if (origin === self.location.origin) {
    if (href.startsWith(self.registration.scope)) e.respondWith(fromCopy(request));
  } else if (host === 'fonts.googleapis.com' || host === 'fonts.gstatic.com') e.respondWith(font(request));
  // Everything else, like the weather, always comes from the internet.
});

async function fromCopy(request) {
  const copy = await caches.open(APP);
  const file = await copy.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true });
  return file || fetch(request);
}

async function font(request) {
  const fonts = await caches.open(FONTS);
  const saved = await fonts.match(request.url, { ignoreVary: true });
  if (saved) return saved;
  const answer = await fetch(request);
  if (answer.ok) await fonts.put(request.url, answer.clone());
  return answer;
}

/** Saves the Hebrew and English letters on the first visit. */
async function keepFonts() {
  const css = await (await font(new Request(FONT_CSS))).text();
  const files = [...css.matchAll(/\/\* (?:hebrew|latin) \*\/[^}]*?url\((https:[^)]+)\)/g)].map(([, url]) => url);
  await Promise.all(files.map((url) => font(new Request(url))));
}
