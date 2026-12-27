// One list of colors for the whole app: how each looks, how hard it is to match, and what to call it.
// kind: n = neutral, m = muted, b = strong, l = loud (the hardest to match).

const rows = [
  // id, hex, kind, family, Hebrew (one form, or male|female|males|females), English, more search words
  ['white', '#FAFAF7', 'n', 'white', 'לבן|לבנה|לבנים|לבנות', 'white', 'אופוויט off white'],
  ['cream', '#EFE6CF', 'n', 'earth', 'שמנת', 'cream', 'אופוויט אקרו קרם ecru ivory off white'],
  ['beige', '#D2BD97', 'n', 'earth', 'בז׳', 'beige', 'בז חאקי אבן חול khaki stone sand'],
  ['camel', '#BC935F', 'n', 'earth', 'קאמל', 'camel', 'כאמל חום בהיר light brown'],
  ['tan', '#B07A4B', 'n', 'earth', 'חום בהיר', 'tan', 'קוניאק cognac light brown'],
  ['brown', '#70492E', 'n', 'earth', 'חום|חומה|חומים|חומות', 'brown', 'שוקולד מוקה chocolate mocha'],
  ['lightgrey', '#C2C7CC', 'n', 'grey', 'אפור בהיר', 'light grey', 'מלאנז כסף gray silver'],
  ['grey', '#8A8F95', 'n', 'grey', 'אפור|אפורה|אפורים|אפורות', 'grey', 'מלאנז gray'],
  ['charcoal', '#4B5057', 'n', 'grey', 'אפור כהה', 'dark grey', 'פחם גרפיט charcoal graphite gray'],
  ['black', '#202126', 'n', 'black', 'שחור|שחורה|שחורים|שחורות', 'black', ''],
  ['navy', '#1F2F55', 'n', 'blue', 'כחול כהה', 'navy', 'נייבי אינדיגו dark blue indigo'],
  ['blue', '#2358C9', 'b', 'blue', 'כחול|כחולה|כחולים|כחולות', 'blue', 'רויאל קובלט royal cobalt'],
  ['lightblue', '#B4D1EA', 'm', 'blue', 'תכלת', 'light blue', 'כחול בהיר sky'],
  ['denimdark', '#2D4166', 'n', 'denim', 'ג׳ינס כהה', 'dark denim', 'jeans אינדיגו indigo'],
  ['denim', '#4A6A92', 'n', 'denim', 'ג׳ינס כחול', 'blue denim', 'jeans'],
  ['denimlight', '#9DB8D2', 'n', 'denim', 'ג׳ינס בהיר', 'light denim', 'jeans'],
  ['teal', '#1F6F78', 'm', 'teal', 'פטרול', 'teal', 'טורקיז כהה petrol'],
  ['turquoise', '#37B6C4', 'b', 'teal', 'טורקיז', 'turquoise', 'אקווה aqua'],
  ['mint', '#BFE3D0', 'm', 'green', 'מנטה', 'mint', 'ירוק בהיר'],
  ['sage', '#9CA986', 'm', 'green', 'מרווה', 'sage', 'ירוק אפור'],
  ['lightgreen', '#A9D18E', 'm', 'green', 'ירוק בהיר', 'light green', 'פיסטוק pistachio'],
  ['green', '#2F7D4B', 'b', 'green', 'ירוק|ירוקה|ירוקים|ירוקות', 'green', 'אזמרגד emerald'],
  ['brightgreen', '#3FBF3F', 'l', 'green', 'ירוק זוהר', 'bright green', 'ניאון ליים neon lime'],
  ['darkgreen', '#1F4A36', 'm', 'green', 'ירוק כהה', 'dark green', 'ירוק בקבוק bottle forest'],
  ['olive', '#6C6E42', 'n', 'green', 'זית', 'olive', 'ירוק זית חאקי צבאי army khaki green'],
  ['yellow', '#F0C53A', 'l', 'yellow', 'צהוב|צהובה|צהובים|צהובות', 'yellow', ''],
  ['mustard', '#C99A2C', 'm', 'yellow', 'חרדל', 'mustard', 'צהוב כהה'],
  ['orange', '#DD7A34', 'l', 'orange', 'כתום|כתומה|כתומים|כתומות', 'orange', 'קורל אפרסק coral peach'],
  ['rust', '#A9502C', 'm', 'orange', 'חמרה', 'rust', 'חלודה טרקוטה terracotta brick copper נחושת'],
  ['red', '#C2322E', 'b', 'red', 'אדום|אדומה|אדומים|אדומות', 'red', ''],
  ['maroon', '#72243A', 'm', 'red', 'בורדו', 'burgundy', 'יין אדום כהה wine maroon dark red'],
  ['pink', '#EBB4C0', 'm', 'pink', 'ורוד|ורודה|ורודים|ורודות', 'pink', 'קורל אפרסק סלמון coral peach salmon'],
  ['hotpink', '#E0468A', 'l', 'pink', 'פוקסיה', 'hot pink', 'ורוד חזק fuchsia magenta'],
  ['lavender', '#C3B4DC', 'm', 'purple', 'לילך', 'lavender', 'סגול בהיר lilac light purple'],
  ['purple', '#6A4A8C', 'b', 'purple', 'סגול|סגולה|סגולים|סגולות', 'purple', ''],
  ['plum', '#4B2A57', 'm', 'purple', 'חציל', 'plum', 'סגול כהה eggplant dark purple'],
  // Only for watches and jewelry.
  ['silver', '#C3C9D0', 'n', 'metal', 'כסוף|כסופה|כסופים|כסופות', 'silver', ''],
  ['gold', '#D2A53A', 'n', 'metal', 'זהוב|זהובה|זהובים|זהובות', 'gold', ''],
];

// Lab color space: L is how light a color is, a and b are its tint.
const lab = (hex) => {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047);
  const y = f(0.2126 * r + 0.7152 * g + 0.0722 * b);
  const z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};

export const COLORS = Object.fromEntries(
  rows.map(([id, hex, kind, family, he, en, words]) => {
    const forms = he.split('|');
    const [m, f = m, mp = m, fp = m] = forms;
    const [L, a, b] = lab(hex);
    return [id, { id, hex, kind, family, he: { m, f, mp, fp }, en, words, L, a, b }];
  }),
);

/** What watches and jewelry come in. */
export const METALS = ['silver', 'gold', 'black'];

/** Every color for clothes. */
export const COLOR_IDS = Object.keys(COLORS).filter((id) => COLORS[id].family !== 'metal');

/** Difference in lightness, 0 to 100. */
export const gap = (a, b) => Math.abs(COLORS[a].L - COLORS[b].L);

/** How different two colors look. Lightness counts fully, tint counts half. */
export const diff = (a, b) => {
  const A = COLORS[a];
  const B = COLORS[b];
  return Math.hypot(A.L - B.L, 0.5 * Math.hypot(A.a - B.a, A.b - B.b));
};

export const isStrong = (id) => 'bl'.includes(COLORS[id].kind);
export const isNeutral = (id) => COLORS[id].kind === 'n';
export const isLight = (id) => COLORS[id].L > 70;
export const isDark = (id) => COLORS[id].L < 40;

const clean = (s) => s.toLowerCase().replace(/[׳'`’"״\-־]/g, '').trim();

/** Colors whose name or search words match what was typed, best match first. */
export function searchColors(text, ids = COLOR_IDS) {
  const q = clean(text);
  if (!q) return [];
  const rank = (id) => {
    const c = COLORS[id];
    const names = [...new Set([...Object.values(c.he), c.en])].map(clean);
    if (names.includes(q)) return 0;
    if (names.some((n) => n.startsWith(q))) return 1;
    if (names.some((n) => n.includes(q))) return 2;
    return clean(c.words).split(/\s+/).some((w) => w.startsWith(q)) || clean(c.words).includes(q) ? 3 : 9;
  };
  return ids.map((id) => [rank(id), id]).filter(([r]) => r < 9).sort((x, y) => x[0] - y[0]).map(([, id]) => id);
}
