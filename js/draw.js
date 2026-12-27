// All the drawings: the dummy, every piece of clothing, and the small icons.
// Everything here returns SVG text. Shapes are drawn for the right side and mirrored.
import { COLORS } from './engine/colors.js';
import { typeOf } from './engine/items.js';

const SKIN = '#DCE2E7';
const SKIN_EDGE = '#BCC6CE';
const INK = '#16202A';
const PAPER = '#FAFAF7';
const DARK_SOLE = '#2B2622';

const hexOf = (color) => COLORS[color].hex;
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.3 * r + 0.59 * g + 0.11 * b;
};
const isPale = (hex) => lum(hex) > 0.42;
const edge = (hex) => (isPale(hex) ? 'rgba(22,32,42,.34)' : 'rgba(10,14,20,.55)');
const seam = (hex) => (isPale(hex) ? 'rgba(22,32,42,.30)' : 'rgba(255,255,255,.34)');
const contrast = (hex) => (isPale(hex) ? INK : PAPER);

// ---------- fabric patterns ----------

const tones = { d: ['rgba(22,32,42,.62)', 'rgba(22,32,42,.26)'], l: ['rgba(255,255,255,.74)', 'rgba(255,255,255,.24)'] };
const swatch = (id, size, body) => `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse">${body}</pattern>`;

/** Put this once on the page. d = dark marks for pale clothes, l = light marks for dark clothes, -s = small pictures. */
export const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${
  Object.entries(tones).flatMap(([t, [strong, soft]]) => [['', 1], ['-s', 0.56]].map(([end, k]) => {
    const n = (v) => +(v * k).toFixed(2);
    return swatch(`stripes-${t}${end}`, n(12), `<rect width="${n(12)}" height="${n(4.4)}" fill="${strong}"/>`)
      + swatch(`vstripes-${t}${end}`, n(8), `<rect width="${n(1.8)}" height="${n(8)}" fill="${strong}"/>`)
      + swatch(`check-${t}${end}`, n(18), `<rect width="${n(18)}" height="${n(8)}" fill="${soft}"/><rect width="${n(8)}" height="${n(18)}" fill="${soft}"/><rect y="${n(12.4)}" width="${n(18)}" height="${n(1.4)}" fill="${strong}"/><rect x="${n(12.4)}" width="${n(1.4)}" height="${n(18)}" fill="${strong}"/>`)
      + swatch(`print-${t}${end}`, n(24), `<g transform="scale(${k})" fill="${soft}"><path d="M4 3C9 0 14 5 10 9C6 13-1 7 4 3Z"/><path d="M17 13C23 11 25 18 20 21C15 23 11 16 17 13Z"/><circle cx="4" cy="18" r="2"/><circle cx="19" cy="5" r="1.8"/></g>`);
  })).join('')
}</defs></svg>`;

/** Color and pattern of one piece. */
function fabricOf(item, small = false) {
  const shirtFront = item.slot === 'shirt' && !(typeOf(item).collar && item.type !== 'polo');
  let over = null;
  if (item.pattern === 'check') over = 'check';
  if (item.pattern === 'stripes') over = shirtFront ? 'stripes' : 'vstripes';
  if (item.pattern === 'print' && !shirtFront) over = 'print';
  return { hex: hexOf(item.color), over, small };
}

/** A piece of cloth: color, pattern on top, outline. */
function cloth(d, f, w = 1.2) {
  const line = `stroke="${edge(f.hex)}" stroke-width="${w}" stroke-linejoin="round"`;
  if (!f.over) return `<path d="${d}" fill="${f.hex}" ${line}/>`;
  return `<path d="${d}" fill="${f.hex}"/><path d="${d}" fill="url(#${f.over}-${isPale(f.hex) ? 'd' : 'l'}${f.small ? '-s' : ''})" ${line}/>`;
}
const stitch = (d, hex, w = 1.2, more = '') => `<path d="${d}" fill="none" stroke="${seam(hex)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const dashed = 'stroke-dasharray="3 3"';
const dots = (list, hex, r) => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${isPale(hex) ? 'rgba(22,32,42,.5)' : 'rgba(255,255,255,.62)'}"/>`).join('');
const mirror = (width) => (s) => `${s}<g transform="translate(${width} 0) scale(-1 1)">${s}</g>`;
const both = mirror(220); // the dummy
const twice = mirror(64); // small pictures

// ---------- the dummy ----------

// Right side: shoulder x y, sleeve end outer x y, sleeve end inner x y, armpit x y, hem x y.
const SHORT = {
  slim: [160, 113, 169.5, 149, 152, 155.5, 146, 134, 145, 237],
  regular: [162, 114, 173, 151, 153, 159, 148, 136, 147, 239],
  loose: [167, 118, 181, 163, 157, 171, 152, 144, 153, 247],
};
const LONG = {
  slim: [163, 115, 178.5, 226, 163.5, 231, 147, 144, 145, 237],
  regular: [165, 117, 180, 226, 163, 231, 149, 149, 147, 239],
  loose: [170, 121, 187, 226, 164, 232, 154, 160, 153, 247],
};
const OUTER = {
  slim: [165, 116, 180, 225, 163.5, 231, 149, 148, 149],
  regular: [167, 118, 181, 225, 163, 231, 151, 152, 152],
  loose: [172, 121, 189, 226, 165, 233, 156, 162, 158],
};
const m = (x) => 220 - x;

const NECKS = {
  round: { cut: 'M91 88C98 101 122 101 129 88', rib: 'M88.5 90C96 106 124 106 131.5 90' },
  v: { cut: 'M91 88L110 119L129 88', rib: 'M88 89.5L110 125L132 89.5' },
  collar: { cut: 'M93 88L110 108L127 88', rib: '' },
};

function topPath(neck, [sx, sy, ox, oy, ix, iy, px, py, hx, hy]) {
  return `${neck}L142 92C${sx - 9} ${sy - 18} ${sx - 3} ${sy - 11} ${sx} ${sy}L${ox} ${oy}L${ix} ${iy}L${px} ${py}L${hx} ${hy}`
    + `C${hx - 23} ${hy + 5} ${m(hx) + 23} ${hy + 5} ${m(hx)} ${hy}L${m(px)} ${py}L${m(ix)} ${iy}L${m(ox)} ${oy}L${m(sx)} ${sy}`
    + `C${m(sx - 3)} ${sy - 11} ${m(sx - 9)} ${sy - 18} 78 92Z`;
}

function body(withLegs) {
  const skin = (d) => `<path d="${d}" fill="${SKIN}" stroke="${SKIN_EDGE}" stroke-width="1.2" stroke-linejoin="round"/>`;
  return (withLegs ? both(skin('M111 236L146 236C148 262 147 292 145 322C144 344 143 356 142 372C141 396 139 412 139 428C143 436 149 440 149 447L149 449L117 450C116 440 119 434 119 426C119 408 115 390 114 368C113 346 112 330 112 304L111 274Z')) : '')
    + both(skin('M148 102C160 108 165 128 168 150L177 214C180 228 180 238 175 249C172 256 165 254 165 246L161 214L149 156Z'))
    + skin('M84 92C72 95 66 102 67 114L74 240L146 240L153 114C154 102 148 95 136 92Z')
    + skin('M101 58L101 82C101 88 92 91 84 93L136 93C128 91 119 88 119 82L119 58Z')
    + skin('M110 12C125 12 132 25 131 41C130 57 120 69 110 69C100 69 90 57 89 41C88 25 95 12 110 12Z');
}

/** Small logo or a printed picture on the chest. */
function chest(item, f) {
  if (f.over) return '';
  const ink = contrast(f.hex);
  if (item.pattern === 'logo') return `<rect x="121" y="127" width="11" height="6.5" rx="3.2" fill="${ink}" opacity=".85"/>`;
  if (item.pattern === 'print') {
    return `<g fill="none" stroke="${ink}" stroke-width="4.2" stroke-linecap="round" opacity=".85"><circle cx="110" cy="152" r="17"/><path d="M95 157C101 148 106 149 110 154C114 159 120 159 125 151"/></g>`;
  }
  return '';
}

function shirtOnBody(item, { under = false, tucked = false } = {}) {
  const f = fabricOf(item);
  const t = typeOf(item);
  const { type } = item;
  const buttons = type === 'button' || type === 'buttonshort';
  const neck = NECKS[t.collar ? 'collar' : item.neck === 'v' ? 'v' : 'round'];
  const cut = [...(t.short ? SHORT : LONG)[item.fit || 'regular']];
  if (tucked) cut.splice(8, 2, 144, 226);
  const [, , ox, oy, ix, iy, , , hx, hy] = cut;
  let s = '';
  if (type === 'tank') {
    s += cloth(`M95 89C97 114 123 114 125 89L135 91C134 110 139 126 ${hx} 135L${hx} ${hy}C124 ${hy + 5} 96 ${hy + 5} ${m(hx)} ${hy}L${m(hx)} 135C81 126 86 110 85 91Z`, f);
    return s + stitch('M92.5 90C95 118 125 118 127.5 90', f.hex) + chest(item, f);
  }
  s += under
    ? cloth(`${neck.cut}L142 92L${hx} ${hy + 1}C${hx - 23} ${hy + 6} ${m(hx) + 23} ${hy + 6} ${m(hx)} ${hy + 1}L78 92Z`, f)
    : cloth(topPath(neck.cut, cut), f);
  if (neck.rib) s += stitch(neck.rib, f.hex);
  if (!under) {
    s += both(stitch(`M${cut[6]} ${cut[7]}C${cut[6] + 2} 122 149 110 144 98`, f.hex));
    const cuff = t.short ? 5 : ['sweatshirt', 'hoodie', 'knit', 'button'].includes(type) ? 11 : 5;
    const along = (x, y, x0, y0) => { const d = Math.hypot(x0 - x, y0 - y); return `${(x + ((x0 - x) * cuff) / d).toFixed(1)} ${(y + ((y0 - y) * cuff) / d).toFixed(1)}`; };
    s += both(stitch(`M${along(ox, oy, cut[0], cut[1])}L${along(ix, iy, cut[6], cut[7])}`, f.hex));
  }
  if (['sweatshirt', 'hoodie', 'knit'].includes(type)) s += stitch(`M${m(hx)} ${hy - 9}C${m(hx) + 23} ${hy - 4} ${hx - 23} ${hy - 4} ${hx} ${hy - 9}`, f.hex);
  if (type === 'knit') s += stitch([84, 97, 110, 123, 136].map((x) => `M${x} 132L${x} ${hy - 14}`).join(''), f.hex, 1, 'opacity=".55" stroke-dasharray="1 4"');
  if (type === 'hoodie') s += stitch('M88 192L132 192L141 226L79 226Z', f.hex, 1.4);
  s += chest(item, f);
  if (buttons || type === 'polo') {
    const end = buttons ? hy + 3 : 136;
    s += stitch(`M110 108L110 ${end}`, f.hex, 1.3);
    s += dots(buttons ? [120, 142, 164, 186, 208].map((y) => [113.6, y]) : [[113.6, 117], [113.6, 129]], f.hex, 1.5);
    s += both(cloth('M109 109C115 103 124 92 127 80C131 82 134 86 136 91L124 109Z', f));
  }
  return s;
}

const hoodBehind = (f) => cloth('M83 97C76 73 95 65 110 65C125 65 144 73 137 97Z', f);
const hoodFront = (f, open) => both(cloth(open
  ? 'M117 90C123 89 128 85 129 80C137 83 141 89 142 96L127 114C124 104 121 96 117 90Z'
  : 'M110 99C118 97 127 90 129 80C137 83 141 89 142 95C134 105 122 111 110 113Z', f));

const HEM = { overshirt: 247, denimjacket: 235, bomber: 238, leather: 238, ziphoodie: 243, cardigan: 246, blazer: 258, wind: 246, puffer: 243, coat: 322 };

function jacketOnBody(item, open) {
  const f = fabricOf(item);
  const { type } = item;
  const { hex } = f;
  const hem = HEM[type];
  const [sx, sy, ox, oy, ix, iy, px, py, wide] = OUTER[item.fit || 'regular'];
  const puffy = type === 'puffer' ? 3 : 0;
  const hx = wide + puffy + (type === 'coat' ? 6 : 0);
  const waist = type === 'coat' ? `L${wide} 234` : '';
  const side = `L144 92C${sx - 10} ${sy - 22} ${sx - 3 + puffy} ${sy - 14} ${sx + puffy} ${sy}L${ox + puffy} ${oy}L${ix - puffy / 2} ${iy}L${px} ${py}${waist}L${hx} ${hem - 4}C${hx} ${hem - 1} ${hx - 2} ${hem} ${hx - 5} ${hem}`;
  const lapels = type === 'blazer' || type === 'coat';
  const hood = type === 'ziphoodie' || type === 'wind';
  const showsShirt = !!typeOf(item).showsShirt || type === 'coat';
  const vEnd = { blazer: 170, coat: 160, cardigan: 152 }[type];
  let s = '';

  if (open) s += both(cloth(`M123 84${side}L134 ${hem}C134 196 131 134 121 97Z`, f));
  else if (showsShirt) {
    const front = type === 'blazer' ? `L124 ${hem}C115 ${hem - 6} 110 ${hem - 22} 110 ${hem - 38}` : `L110 ${hem}`;
    s += both(cloth(`M122 84${side}${front}L110 ${vEnd}C118 136 122 112 120 92Z`, f));
  } else {
    const l = `C${m(hx - 2)} ${hem} ${m(hx)} ${hem - 1} ${m(hx)} ${hem - 4}${type === 'coat' ? `L${m(wide)} 234` : ''}L${m(px)} ${py}L${m(ix - puffy / 2)} ${iy}L${m(ox + puffy)} ${oy}L${m(sx + puffy)} ${sy}C${m(sx - 3 + puffy)} ${sy - 14} ${m(sx - 10)} ${sy - 22} 76 92Z`;
    s += cloth(`M89 87C98 93 122 93 131 87${side}L${m(hx - 5)} ${hem}${l}`, f);
  }

  // Sleeve seams and cuffs.
  s += both(stitch(`M${px} ${py}C${px + 1} 134 ${px} 116 146 102`, hex));
  if (type !== 'puffer') s += both(stitch(`M${ix - 1} ${iy - 12}L${ox - 1.5} ${oy - 10.5}`, hex));

  // What makes each type look like itself.
  const zip = () => (open ? '' : stitch(`M110 80L110 ${hem}`, hex, 1.6));
  if (type === 'bomber') {
    s += open ? both(stitch(`M134 ${hem - 11}L${hx} ${hem - 11}M139 214L145 196`, hex)) : stitch(`M${m(hx) + 0.5} ${hem - 11}L${hx - 0.5} ${hem - 11}`, hex, 1.6) + zip() + both(stitch('M131 214L138 196', hex, 1.4));
  }
  if (type === 'leather') {
    s += zip() + both(stitch(open ? 'M137 128L148 124M139 212L146 192' : 'M124 128L143 122M129 212L137 192', hex, 1.6))
      + both(`<path d="M${px + 9} 128C${px + 14} 152 ${px + 17} 176 ${px + 19} 200" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="2.6" stroke-linecap="round"/>`);
  }
  if (type === 'ziphoodie' || type === 'wind') {
    s += zip() + both(stitch(open ? 'M137 224L147 196' : 'M124 226L141 194', hex, 1.4));
    if (type === 'ziphoodie') s += open ? both(stitch(`M134 ${hem - 10}L${hx} ${hem - 10}`, hex)) : stitch(`M${m(hx) + 0.5} ${hem - 10}L${hx - 0.5} ${hem - 10}`, hex);
    else s += both(stitch(open ? 'M130 128L150 134' : 'M110 126L150 134', hex));
  }
  if (type === 'puffer') {
    const rows = [116, 139, 162, 185, 208, 229];
    s += rows.map((y) => (open ? both(stitch(`M${y < 130 ? 125 : 131} ${y}C137 ${y + 4} 145 ${y + 3} ${hx - 2} ${y - 1}`, hex, 1.5)) : stitch(`M${m(hx) + 2} ${y - 1}C90 ${y + 5} 130 ${y + 5} ${hx - 2} ${y - 1}`, hex, 1.5))).join('');
    s += both(stitch(`M${px + 3} 176L${sx + 8} 169M${px + 6} 199L${sx + 11} 192M${ix - 1} 218L${ox + 1} 212`, hex, 1.5)) + zip();
  }
  if (type === 'overshirt') {
    s += open ? both(stitch('M137 134L149 134L149 150L143 153L137 150Z', hex)) : both(stitch('M124 134L142 134L142 151L133 155L124 151Z', hex)) + stitch(`M110 94L110 ${hem}`, hex, 1.4) + dots([120, 146, 172, 198, 224].map((y) => [113.6, y]), hex, 1.6);
  }
  if (type === 'denimjacket') {
    s += both(stitch(open ? 'M127 124L150 124M137 124L137 142L143 146L149 142' : 'M110 124L150 124M124 124L124 142L133 146L142 142L142 124', hex, 1.2))
      + both(stitch(open ? `M141 146L138 ${hem - 11}` : `M129 146L122 ${hem - 11}`, hex, 1, dashed))
      + (open ? both(stitch(`M134 ${hem - 11}L${hx} ${hem - 11}`, hex)) : stitch(`M${m(hx) + 0.5} ${hem - 11}L${hx - 0.5} ${hem - 11}`, hex) + stitch(`M110 94L110 ${hem}`, hex, 1.4) + dots([116, 138, 160, 182, 204].map((y) => [113.6, y]), hex, 1.7));
  }
  if (type === 'cardigan') {
    s += open
      ? both(stitch(`M126 92C134 130 138 190 138 ${hem}`, hex)) + dots([150, 172, 194, 216, 236].map((y) => [136 - (y < 170 ? 3 : 0), y]), hex, 1.7)
      : both(stitch(`M126 90C125 118 120 140 114 156L114 ${hem}`, hex)) + dots([162, 182, 202, 222, 240].map((y) => [110, y]), hex, 1.8);
    s += open ? both(stitch(`M138 ${hem - 10}L${hx} ${hem - 10}`, hex)) : both(stitch(`M114 ${hem - 10}L${hx} ${hem - 10}`, hex));
  }
  if (lapels) {
    const low = type === 'coat' ? 250 : 216;
    s += both(stitch(open ? `M138 ${low}L149 ${low - 2}` : `M126 ${low}L144 ${low - 2}`, hex, 1.8));
    if (!open) s += dots(type === 'coat' ? [[114, 172], [114, 200], [114, 228]] : [[113, 184], [113, 208]], hex, 2.1);
  }

  // Collars.
  if (type === 'bomber') s += open ? both(cloth('M118 78C126 79 133 85 135 91L124 104C121 97 118 90 116 85Z', f)) : cloth('M88 89C89 79 99 76 110 76C121 76 131 79 132 89C124 97 96 97 88 89Z', f);
  if (type === 'leather' || type === 'puffer') s += open ? both(cloth('M117 75C127 77 135 83 136 92L125 107C122 98 118 90 115 83Z', f)) : cloth('M87 91C86 78 97 73 110 73C123 73 134 78 133 91C124 98 96 98 87 91Z', f) + stitch('M110 74L110 96', hex, 1.6);
  if (type === 'overshirt' || type === 'denimjacket') s += both(cloth(open ? 'M119 80C126 82 132 86 135 91L130 111L118 95Z' : 'M110 92C116 90 124 84 128 80L136 91L124 108Z', f));
  if (lapels) s += both(cloth(open ? 'M120 82C127 83 133 86 137 91L145 114L136 117L140 124L129 172C127 142 123 112 117 93Z' : `M121 82C128 83 133 86 137 91L143 113L134 116L138 123L110 ${vEnd + 1}C118 138 121 112 118 93Z`, f));
  if (hood) s += hoodFront(f, open) + (type === 'ziphoodie' ? both(stitch(open ? 'M126 114L127 136' : 'M118 111L118 134', hex, 1.6)) : '');
  return s;
}

const LEGS = {
  slim: { hip: 148, knee: 142, out: 137, inn: 118, mid: 113 },
  regular: { hip: 149, knee: 146, out: 142, inn: 116, mid: 112 },
  loose: { hip: 152, knee: 152, out: 153, inn: 113, mid: 111 },
};

function pantsOnBody(item, crop) {
  const f = fabricOf(item);
  const { hex } = f;
  const { type } = item;
  const t = typeOf(item);
  const fit = item.fit || 'regular';
  if (t.shorts) {
    const w = { slim: 147, regular: 151, loose: 157 }[fit];
    const end = fit === 'slim' ? 314 : fit === 'loose' ? 336 : 326;
    return cloth(`M75 224L145 224C149 244 ${w - 1} 270 ${w} ${end}L115 ${end + 5}L110 276L105 ${end + 5}L${m(w)} ${end}C${m(w - 1)} 270 71 244 75 224Z`, f)
      + stitch('M110 236L110 274', hex) + both(stitch(`M116 ${end - 3}L${w - 1} ${end - 8}`, hex, 1.1, t.denim ? dashed : ''))
      + both(stitch('M133 243C134 250 140 254 147.5 254', hex));
  }
  const { hip, knee, out, inn, mid } = LEGS[fit];
  const end = crop ? 419 : fit === 'loose' ? 439 : 435;
  const cuffed = type === 'sweats';
  const o = cuffed ? Math.min(out, 139) : out;
  let s = cloth(`M75 224L145 224C${hip} 248 ${hip - 1} 282 ${knee} 322L${cuffed ? knee - 3 : o} ${cuffed ? end - 22 : end}${cuffed ? `C${o + 2} ${end - 12} ${o} ${end - 10} ${o} ${end}` : ''}L${inn} ${end}L${mid} 304L110 272L${m(mid)} 304L${m(inn)} ${end}L${m(o)} ${end}${cuffed ? `C${m(o)} ${end - 10} ${m(o + 2)} ${end - 12} ${m(knee - 3)} ${end - 22}` : ''}L${m(knee)} 322C${m(hip - 1)} 282 ${m(hip)} 248 75 224Z`, f);
  s += stitch('M110 236L110 271', hex);
  if (t.denim) s += both(stitch(`M${knee - 5} 252L${o - 4} ${end - 7}M${inn + 1} ${end - 7}L${o - 1} ${end - 7}`, hex, 1, dashed)) + both(stitch('M133 242C134 249 140 253 147.5 253', hex));
  if (type === 'chinos') s += both(stitch(`M130 256L129 ${end - 9}`, hex, 1)) + both(stitch('M136 242L146 256', hex));
  if (type === 'tailored') s += both(stitch(`M129 238L129 ${end - 1}`, hex, 1.5)) + both(stitch('M137 242L146 257', hex));
  if (type === 'cargo') s += both(stitch(`M128 316L${knee} 314M128 316L128 350L${knee - 2} 349M128 325L${knee} 323`, hex, 1.4)) + both(stitch('M136 242L146 256', hex));
  if (cuffed) s += both(stitch(`M${inn} ${end - 9}L${o} ${end - 9}`, hex, 1.4)) + stitch('M106 236L104 256M114 236L116 256', hex, 1.6) + both(stitch('M137 244L146 260', hex));
  if (item.pattern === 'ripped') {
    const skin = `fill="${SKIN}" stroke="${isPale(hex) ? 'rgba(22,32,42,.35)' : 'rgba(255,255,255,.55)'}" stroke-width="1"`;
    s += `<path d="M121 326C127 323 134 323 140 326C135 333 126 334 121 326Z" ${skin}/><path d="M82 300C87 297 93 297 98 300C94 306 86 307 82 300Z" ${skin}/><path d="M124 328L137 327M85 301L95 301" stroke="${PAPER}" stroke-width="1" fill="none"/>`;
  }
  return s;
}

function shoesOnBody(item) {
  const f = fabricOf(item);
  const { hex } = f;
  const sole = (color, h = 7) => `<rect x="113.5" y="${454 - h}" width="39" height="${h}" rx="${h / 2}" fill="${color}" stroke="rgba(22,32,42,.35)" stroke-width="1"/>`;
  const foot = `<path d="M119 424L139 424C141 435 148 440 149 448L117 448C116 440 119 434 119 424Z" fill="${SKIN}" stroke="${SKIN_EDGE}" stroke-width="1.2"/>`;
  switch (item.type) {
    case 'running':
      return both(cloth('M117 424L140 424C142 434 150 438 152 446L152 449L114 449C113 440 116 434 117 424Z', f) + stitch('M122 435L138 435M121 440L141 440M144 440C139 443 134 446 126 447', hex, 1.4) + sole('#F6F7F7', 9));
    case 'boots':
      return both(cloth('M117 398L141 398L142 430C143 437 150 439 151 446L151 450L115 450C114 441 116 434 117 398Z', f) + stitch('M122 404L122 428C128 432 134 432 138 428L138 404M118 437C126 433 136 433 146 439', hex, 1.3) + sole(DARK_SOLE, 5));
    case 'loafers':
      return both(cloth('M118 431L141 431C143 437 150 440 151 446L151 450L115 450C114 442 116 437 118 431Z', f) + stitch('M117 441C126 436 136 436 146 441M126 439L133 439', hex, 1.6) + sole(DARK_SOLE, 4));
    case 'dress':
      return both(cloth('M118 429L141 429C143 436 150 440 151 446L151 450L115 450C114 442 116 436 118 429Z', f) + stitch('M125 434L135 434M125 437.5L135 437.5M118 444C127 440 138 440 149 444', hex, 1.3) + sole(DARK_SOLE, 4));
    case 'sandals':
      return both(foot + cloth('M118 430L141 430L142 435L117.5 435ZM116.5 440L146 440L148.5 446L116 446Z', f) + sole(DARK_SOLE, 5));
    case 'slides':
      return both(foot + cloth('M117 435L143 435C146 438 148 441 149 447L116 447C115.5 442 116 438 117 435Z', f) + sole(hex === PAPER ? '#E9ECEE' : hex, 6));
    default:
      return both(cloth('M118 426L141 426C142 434 149 438 151 446L151 450L115 450C114 441 117 435 118 426Z', f) + stitch('M122 436L138 436M121 441L141 441', hex, 1.4) + sole('#F6F7F7'));
  }
}

function hatOnHead(item) {
  const f = fabricOf(item);
  if (item.type === 'beanie') return cloth('M87 40C83 14 98 3 110 3C122 3 137 14 133 40Z', f) + stitch('M99 8L97 32M110 5L110 32M121 8L123 32', f.hex, 1) + cloth('M88 31L132 31C135 31 136 33 136 36L136 42C136 45 134 46 131 46L89 46C86 46 84 45 84 42L84 36C84 33 85 31 88 31Z', f);
  if (item.type === 'bucket') return cloth('M92 28C92 13 100 7 110 7C120 7 128 13 128 28L140 46C122 53 98 53 80 46Z', f) + stitch('M92 28C100 32 120 32 128 28', f.hex);
  return cloth('M87 39C84 18 96 6 110 6C124 6 136 18 133 39Z', f) + stitch('M110 7L110 34M99 9C95 18 94 26 94 34M121 9C125 18 126 26 126 34', f.hex, 1) + cloth('M86 38C94 32 126 32 134 38C141 43 134 49 110 47C86 49 79 43 86 38Z', f);
}

function watchOnHand(item, long) {
  const band = hexOf(item.color);
  const face = item.type === 'sport' ? '#20252B' : '#F4F6F7';
  const y = long ? 236 : 222;
  const x = long ? 172 : 169.5;
  return `<g transform="rotate(-8 ${x} ${y})"><rect x="${x - 8.6}" y="${y - 3}" width="17.2" height="6" rx="1.6" fill="${band}" stroke="${edge(band)}" stroke-width="1"/><rect x="${x - 4.6}" y="${y - 5}" width="9.2" height="10" rx="${item.type === 'sport' ? 2.4 : 5}" fill="${face}" stroke="${INK}" stroke-opacity=".6" stroke-width="1.1"/></g>`;
}

/** A chain, a cord or a row of beads along a line. k: how big. */
function strand(d, item, k = 1) {
  const hex = hexOf(item.color);
  const line = (color, w, more = '') => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${+(w * k).toFixed(2)}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  if (item.type === 'beads') {
    const gap = `stroke-dasharray="0 ${+(4.9 * k).toFixed(2)}"`;
    return line(edge(hex), 5.2, gap) + line(hex, 3.8, gap);
  }
  if (typeOf(item).metal) return line(edge(hex), 3.6) + line(hex, 2.4) + line(isPale(hex) ? 'rgba(22,32,42,.38)' : 'rgba(255,255,255,.5)', 2.4, `style="stroke-linecap:butt" stroke-dasharray="${+(0.9 * k).toFixed(2)} ${+(2.5 * k).toFixed(2)}"`);
  return line(edge(hex), item.type === 'cord' ? 3.4 : 5.6) + line(hex, item.type === 'cord' ? 2.2 : 4.4);
}

function necklaceOnBody(item, shirt) {
  const collar = shirt && typeOf(shirt).collar;
  // In an open collar, a V-neck or a tank top it lies on the skin. Over a round neck it lies on the shirt.
  const [d, y] = collar ? ['M99 85C100 95 105 101 110 101C115 101 120 95 121 85', 101]
    : shirt && (shirt.neck === 'v' || shirt.type === 'tank') ? ['M97 87C98 99 104 107 110 107C116 107 122 99 123 87', 107]
      : shirt?.type === 'hoodie' ? ['M95 108C97 121 104 129 110 129C116 129 123 121 125 108', 129]
        : ['M94 91C96 108 103 119 110 119C117 119 124 108 126 91', 119];
  const hex = hexOf(item.color);
  return strand(d, item) + (item.type === 'pendant' ? `<circle cx="110" cy="${y + 4}" r="3.4" fill="${hex}" stroke="${edge(hex)}" stroke-width="1"/>` : '');
}

/** On the hand without the watch. */
function braceletOnHand(item, long) {
  const [x, y] = long ? [48, 236] : [50.5, 222];
  return `<g transform="rotate(8 ${x} ${y})">${strand(`M${x - 7.6} ${y - 1}C${x - 3} ${y + 1.6} ${x + 3} ${y + 1.6} ${x + 7.6} ${y - 1}`, item)}</g>`;
}

function ringOnHand(item) {
  const hex = hexOf(item.color);
  const stone = item.type === 'signet' ? `<rect x="45.4" y="242.9" width="5.4" height="4.8" rx="1.4" fill="${hex}" stroke="${edge(hex)}" stroke-width=".9"/>` : '';
  return `<g transform="rotate(10 48 245)"><rect x="44" y="243.8" width="8.2" height="3" rx="1.3" fill="${hex}" stroke="${edge(hex)}" stroke-width=".9"/>${stone}</g>`;
}

function socksOnBody(item, shorts) {
  if (item.type === 'hidden') return '';
  const f = fabricOf(item);
  const top = shorts ? (item.type === 'crew' ? 388 : 414) : 408;
  const w = item.type === 'crew' && shorts ? 1 : 0;
  return both(cloth(`M${117.5 - w} ${top}L${141 + w} ${top}L140 432L118.5 432Z`, f) + stitch(`M${117.5 - w} ${top + 5}L${141 + w} ${top + 5}`, f.hex, 1));
}

/** The dummy wearing an outfit. Any piece can be missing. */
export function doll(look, label = '', cls = '') {
  const { shirt, pants, jacket, shoes, base, socks, belt, hat, watch, bracelet, necklace, ring } = look;
  const open = !!(jacket && look.open);
  const longPants = pants && !typeOf(pants).shorts;
  const crop = longPants && ((socks && socks.type !== 'hidden') || shoes?.type === 'boots');
  const seesShirt = shirt && (!jacket || open || typeOf(jacket).showsShirt || jacket.type === 'coat');
  const canTuck = shirt && ['tee', 'longtee', 'button', 'buttonshort', 'polo'].includes(shirt.type);
  const tucked = !!(belt && pants && canTuck && (!jacket || open));
  const longSleeves = !!jacket || (shirt && !typeOf(shirt).short);

  let s = '<ellipse cx="110" cy="456" rx="64" ry="6" fill="rgba(22,32,42,.10)"/>';
  if (shirt?.type === 'hoodie') s += hoodBehind(fabricOf(shirt));
  if (jacket && typeOf(jacket).hood) s += hoodBehind(fabricOf(jacket));
  s += body(!longPants);
  if (socks) s += socksOnBody(socks, !longPants);
  if (shoes) s += shoesOnBody(shoes);
  if (pants) s += pantsOnBody(pants, crop);
  if (base && (seesShirt || !shirt)) {
    const under = { ...base, slot: 'shirt', fit: 'slim', pattern: 'plain' };
    s += shirt ? `<g>${cloth('M90 89C97 103 123 103 130 89L132 124L88 124Z', fabricOf(under))}</g>` : shirtOnBody(under);
  }
  if (seesShirt) s += shirtOnBody(shirt, { under: !!jacket, tucked });
  if (tucked) {
    const c = hexOf(belt.color);
    s += `<path d="M74.5 223C96 228 124 228 145.5 223L146.5 232C124 237 96 237 73.5 232Z" fill="${c}" stroke="${edge(c)}" stroke-width="1"/><rect x="103.5" y="225" width="13" height="11" rx="2" fill="none" stroke="#C9B26B" stroke-width="2.4"/>`;
  }
  if (necklace && (seesShirt || (!shirt && !jacket)) && shirt?.type !== 'hoodie') s += necklaceOnBody(necklace, shirt);
  if (jacket) s += jacketOnBody(jacket, open);
  if (shirt?.type === 'hoodie' && seesShirt) s += (necklace ? necklaceOnBody(necklace, shirt) : '') + hoodFront(fabricOf(shirt), !!jacket) + (jacket ? '' : both(stitch('M117 112L118 138', hexOf(shirt.color), 1.8)));
  if (watch) s += watchOnHand(watch, longSleeves);
  if (bracelet) s += braceletOnHand(bracelet, longSleeves);
  if (ring) s += ringOnHand(ring);
  if (hat) s += hatOnHead(hat);
  return `<svg class="doll ${cls}" viewBox="26 0 168 466" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${s}</svg>`;
}

// ---------- small pictures ----------

const NECK = { round: 'M24 11C27 17 37 17 40 11', v: 'M24 11L32 24L40 11', collar: 'M25 11L32 19L39 11' };
const NECK_LINE = { round: 'M22 12C26 20 38 20 42 12', v: 'M22 12L32 28L42 12' };
const TEE = 'L50 15L60 29L50 36L47 32L47 54L17 54L17 32L14 36L4 29L14 15Z';
const SLEEVES = (hem) => `L50 16L59 45L50 48L47 36L47 ${hem}L17 ${hem}L17 36L14 48L5 45L14 16Z`;
const PANTS = {
  slim: 'M21 3L43 3C45 18 44 38 42 61L34.5 61L32 24L29.5 61L22 61C20 38 19 18 21 3Z',
  regular: 'M21 3L43 3C45 20 46 40 46 61L35 61L32 24L29 61L18 61C18 40 19 20 21 3Z',
  loose: 'M20 3L44 3C47 20 51 40 52 61L35 61L32 24L29 61L12 61C13 40 17 20 20 3Z',
};
const SOLE = (color, y = 41, h = 7) => `<rect x="4" y="${y}" width="56" height="${h}" rx="${h / 2}" fill="${color}" stroke="rgba(22,32,42,.35)" stroke-width="1.2"/>`;

const PICS = {
  shirt(item, f) {
    const { type } = item;
    const { hex } = f;
    const t = typeOf(item);
    const neck = t.collar ? 'collar' : item.neck === 'v' ? 'v' : 'round';
    const ink = contrast(hex);
    const mark = f.over ? '' : item.pattern === 'logo' ? `<rect x="36" y="25" width="6" height="3.8" rx="1.9" fill="${ink}" opacity=".85"/>`
      : item.pattern === 'print' ? `<g fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" opacity=".85"><circle cx="32" cy="36" r="8"/><path d="M25 38.5C28 34 30 35 32 37C34 39 37 39 39 35.5"/></g>` : '';
    if (type === 'tank') return cloth('M22 8L27 8C27 22 37 22 37 8L42 8C42 20 44 25 48 28L48 56L16 56L16 28C20 25 22 20 22 8Z', f) + stitch('M25 8C25 25 39 25 39 8', hex) + mark;
    const long = !t.short;
    let s = type === 'hoodie' ? cloth('M20 14C18 5 26 3 32 3C38 3 46 5 44 14Z', f) : '';
    s += cloth(NECK[neck] + (long ? SLEEVES(55) : TEE), f);
    if (NECK_LINE[neck]) s += stitch(NECK_LINE[neck], hex);
    if (['sweatshirt', 'hoodie', 'knit'].includes(type)) s += stitch('M17 50L47 50', hex) + twice(stitch('M42.5 0', hex)) + twice(stitch('M48.6 43.5L57.6 40.5', hex));
    if (type === 'longtee') s += twice(stitch('M49 45L58 42', hex));
    if (type === 'button') s += twice(stitch('M48.6 43.5L57.6 40.5', hex));
    if (type === 'knit') s += stitch('M23 24L23 47M29 28L29 47M35 28L35 47M41 24L41 47', hex, 1, 'stroke-dasharray="1 2.4"');
    if (type === 'hoodie') s += stitch('M24 38L40 38L44 48L20 48Z', hex) + twice(cloth('M32 15C36 14 40 10 41 6C44 8 46 11 46 15C42 20 37 22 32 23Z', f)) + twice(stitch('M35 22L35 30', hex, 1.4));
    s += mark;
    if (type === 'button' || type === 'buttonshort' || type === 'polo') {
      const polo = type === 'polo';
      s += stitch(polo ? 'M32 19L32 30' : `M32 19L32 ${long ? 55 : 54}`, hex) + dots(polo ? [[34, 23], [34, 27.5]] : [[34, 25], [34, 33], [34, 41], [34, 49]], hex, 0.9);
      s += twice(cloth('M31.5 19.5C35 17 38 13 39 8C41 9 43 11 44 13L37 21Z', f));
    }
    return s;
  },
  pants(item, f) {
    const { hex } = f;
    const { type } = item;
    const t = typeOf(item);
    const fit = item.fit || 'regular';
    const pockets = stitch('M25 9.5C25 14 23 16 20 16M39 9.5C39 14 41 16 44 16', hex);
    if (t.shorts) {
      const w = { slim: 48.5, regular: 51, loose: 54 }[fit];
      const end = { slim: 44, regular: 48, loose: 52 }[fit];
      return cloth(`M18 11L46 11C49 23 ${w - 1} 35 ${w} ${end}L34.5 ${end + 2}L32 31L29.5 ${end + 2}L${64 - w} ${end}C${65 - w} 35 15 23 18 11Z`, f)
        + stitch('M17.5 16L46.5 16M32 16L32 30', hex) + stitch('M24 18C24 23 21 25 16.5 25M40 18C40 23 43 25 47.5 25', hex)
        + twice(stitch(`M35 ${end - 2}L${w - 0.6} ${end - 4}`, hex, 1, t.denim ? 'stroke-dasharray="2 2"' : ''));
    }
    let s = cloth(PANTS[fit], f) + stitch('M20.5 7.5L43.5 7.5M32 7.5L32 22', hex);
    if (t.denim) s += pockets + twice(stitch(`M35.5 57.5L${{ slim: 42, regular: 46, loose: 51 }[fit]} 57.5`, hex, 1, 'stroke-dasharray="2 2"'));
    if (type === 'chinos') s += pockets;
    if (type === 'tailored') s += twice(stitch('M39 10L39.5 60M42 9.5L44.5 16', hex));
    if (type === 'cargo') s += pockets + twice(stitch('M38.5 30L46 30M38.5 30L38.5 41L46 41M38.5 33.5L46 33.5', hex));
    if (type === 'sweats') s += stitch('M30 8L28.5 16M34 8L35.5 16', hex, 1.5) + twice(stitch('M35 56L46 56', hex, 1.6));
    if (item.pattern === 'ripped') s += `<path d="M36 34C39 32.5 42 32.5 45 34C42 37.5 38.5 37.5 36 34ZM20 27C22.5 25.5 25.5 25.5 28 27C25.5 30 22.5 30 20 27Z" fill="${SKIN}" stroke="rgba(22,32,42,.35)" stroke-width=".8"/>`;
    return s;
  },
  jacket(item, f) {
    const { hex } = f;
    const { type } = item;
    const hem = { overshirt: 57, denimjacket: 52, cardigan: 56, blazer: 58, coat: 62, wind: 56, ziphoodie: 55 }[type] || 54;
    const hood = type === 'ziphoodie' || type === 'wind';
    let s = hood ? cloth('M20 14C18 5 26 3 32 3C38 3 46 5 44 14Z', f) : '';
    if (type === 'blazer' || type === 'coat' || type === 'cardigan') {
      const v = type === 'cardigan' ? 30 : 34;
      s += `<path d="M24 11L32 ${v + 2}L40 11Z" fill="#F1F3F5" stroke="rgba(22,32,42,.25)"/>`;
      s += twice(cloth(`M39 10L50 16L59 45L50 48L47 36L47 ${hem}L${type === 'blazer' ? `36 ${hem}C33 ${hem - 3} 32 ${hem - 8} 32 ${hem - 12}` : `32 ${hem}`}L32 ${v}Z`, f));
      if (type === 'cardigan') s += twice(stitch(`M41 12L34.5 ${v}L34.5 ${hem}`, hex)) + dots([33, 39, 45, 51].map((y) => [32, y]), hex, 1.1) + twice(stitch('M48.6 43.5L57.6 40.5', hex));
      else s += twice(cloth(`M39 9L43 12L46 21L42 23L44 26L32 ${v + 0.5}C37 24 39 17 38 11Z`, f)) + dots(type === 'coat' ? [[34.5, 40], [34.5, 47]] : [[33.5, 40]], hex, 1.2) + twice(stitch(`M37 ${type === 'coat' ? 48 : 47}L45 ${type === 'coat' ? 47.5 : 46.5}`, hex, 1.4));
      return s;
    }
    s += cloth(`M23 11L41 11${SLEEVES(hem)}`, f);
    if (type === 'overshirt') s += stitch(`M32 16L32 ${hem}M21 28L28 28L28 35L21 35ZM36 28L43 28L43 35L36 35Z`, hex);
    if (type === 'denimjacket') s += stitch(`M32 16L32 ${hem}M17 47.5L47 47.5M17 26L47 26M22 26L22 32L25.5 34L29 32L29 26M35 26L35 32L38.5 34L42 32L42 26`, hex) + twice(stitch('M38 35L35.5 47', hex, 1, 'stroke-dasharray="2 2"'));
    if (type === 'overshirt' || type === 'denimjacket') s += cloth('M24 9L32 15L27 23L20 13Z', f) + cloth('M40 9L32 15L37 23L44 13Z', f);
    if (type === 'bomber') s += cloth('M23 11C26 7 38 7 41 11C37 16 27 16 23 11Z', f) + stitch('M32 14L32 54M17 48L47 48M22 42L25 35M42 42L39 35', hex);
    if (type === 'leather') s += cloth('M22 11C24 5 40 5 42 11C38 16 26 16 22 11Z', f) + stitch('M32 8L32 54M21 28L28 26M36 26L43 28M21 44L25 36M43 44L39 36', hex, 1.4);
    if (type === 'puffer') s += cloth('M22 12C23 5 41 5 42 12C38 17 26 17 22 12Z', f) + stitch('M32 9L32 54M17 24C26 27 38 27 47 24M17 33C26 36 38 36 47 33M17 42C26 45 38 45 47 42M48.5 26L53.5 24M49.5 34L56 32', hex, 1.4);
    if (hood) s += stitch(`M32 20L32 ${hem}M21 46L26 36M43 46L38 36`, hex) + (type === 'ziphoodie' ? stitch('M17 50L47 50', hex) : stitch('M17 27L32 24L47 27', hex)) + twice(cloth('M32 15C36 14 40 10 41 6C44 8 46 11 46 15C42 20 37 22 32 23Z', f));
    return s;
  },
  shoes(item, f) {
    const { hex } = f;
    switch (item.type) {
      case 'running':
        return cloth('M5 40L7 22C12 27 18 25 22 18L28 16C31 27 40 32 49 33C56 34 60 38 60 42Z', f) + stitch('M28 25L33 21M33 29L38 25M38 32L42 28M9 34C18 36 26 35 33 40', hex, 1.5) + `<path d="M4 40C16 43 40 38 60 40C62 44 60 49 56 49L9 49C4 49 2 44 4 40Z" fill="#F6F7F7" stroke="rgba(22,32,42,.35)" stroke-width="1.2"/>`;
      case 'boots':
        return cloth('M17 6L36 6L37 27C41 32 53 33 57 40L58 47L14 47C13 34 17 22 17 6Z', f) + stitch('M23 12L23 28C26 31 30 31 32 28L32 12M15 40C24 39 33 40 41 42', hex, 1.3) + SOLE(DARK_SOLE, 46, 5);
      case 'loafers':
        return cloth('M5 45L6 29C12 32 20 31 26 27C34 34 46 35 54 38C58 40 59 43 59 45Z', f) + stitch('M27 28C31 33 32 38 30 44M34 32L41 41M36 33L43 36', hex, 1.5) + SOLE(DARK_SOLE, 44, 4.5);
      case 'dress':
        return cloth('M5 45L6 26C12 30 18 28 23 22L28 21C32 29 44 34 53 37C58 39 60 42 60 45Z', f) + stitch('M28 28L33 25M32 31L37 28M44 34C42 38 42 41 43 44M8 36C16 37 24 36 30 40', hex, 1.3) + SOLE(DARK_SOLE, 44, 4.5);
      case 'sandals':
        return `<path d="M6 45L8 26C13 28 19 26 22 22C28 30 44 34 54 39C58 41 59 43 59 45Z" fill="${SKIN}" stroke="${SKIN_EDGE}" stroke-width="1.2"/>` + cloth('M6.5 33L25 27L28 32L6 39ZM33 32L44 35L38 45L27 45Z', f) + SOLE(DARK_SOLE, 44, 5);
      case 'slides':
        return `<path d="M6 45L8 26C13 28 19 26 22 22C28 30 44 34 54 39C58 41 59 43 59 45Z" fill="${SKIN}" stroke="${SKIN_EDGE}" stroke-width="1.2"/>` + cloth('M24 24C32 31 40 33 49 36L46 45L20 45Z', f) + SOLE(hex === PAPER ? '#E9ECEE' : hex, 44, 6);
      default:
        return cloth('M6 41L6 24C10 28 18 27 22 20L27 18C31 27 39 32 48 33C55 34 58 37 58 42Z', f) + stitch('M27 27L32 22M32 31L37 26M37 34L41 29', hex, 1.4) + SOLE('#F6F7F7');
    }
  },
  base: (item, f) => PICS.shirt({ ...item, slot: 'shirt', pattern: 'plain' }, f),
  socks(item, f) {
    const top = { hidden: 34, ankle: 24, crew: 6 }[item.type];
    const d = item.type === 'hidden'
      ? 'M22 36C28 40 34 40 40 34L42 44C40 50 32 54 26 57C18 61 10 56 14 49C17 45 21 42 22 36Z'
      : `M24 ${top}L43 ${top}L43 40C43 46 34 51 28 56C20 62 9 57 13 48C16 43 24 42 24 34Z`;
    return cloth(d, f) + (item.type === 'hidden' ? '' : stitch(`M24 ${top + 5}L43 ${top + 5}`, f.hex)) + stitch('M35 38C35 43 39 45 42.5 44M15 48C18 49 21 53 21 58', f.hex);
  },
  belt: (item, f) => cloth('M3 26L61 26C62.5 26 63 27 63 28L63 36C63 37 62.5 38 61 38L3 38C1.8 38 1 37 1 36L1 28C1 27 1.8 26 3 26Z', f) + dots([[42, 32], [48, 32], [54, 32]], f.hex, 1.2) + '<rect x="13" y="22" width="19" height="20" rx="3" fill="none" stroke="#B79F57" stroke-width="3.4"/><path d="M22 32L32 32" stroke="#B79F57" stroke-width="2.6"/>',
  hat(item, f) {
    if (item.type === 'beanie') return cloth('M12 42C10 18 22 8 32 8C42 8 54 18 52 42Z', f) + stitch('M22 14L20 38M32 9L32 38M42 14L44 38', f.hex) + cloth('M12 38L52 38C54.5 38 56 39.5 56 42L56 49C56 51.5 54.5 53 52 53L12 53C9.5 53 8 51.5 8 49L8 42C8 39.5 9.5 38 12 38Z', f);
    if (item.type === 'bucket') return cloth('M18 32C18 17 24 11 32 11C40 11 46 17 46 32L59 50C44 57 20 57 5 50Z', f) + stitch('M18 32C26 36 38 36 46 32M10 48C24 53 40 53 54 48', f.hex);
    return cloth('M10 41C8 22 18 12 30 12C42 12 49 22 49 40C36 36 22 36 10 41Z', f) + stitch('M30 12L30 36M19 16C15 23 14 31 14 38M40 16C44 23 45 30 45 37', f.hex) + cloth('M10 41C24 34 46 36 59 45C62 48 60 51 56 50C42 45 26 44 12 47C8 47 8 43 10 41Z', f);
  },
  watch(item, f) {
    const sport = item.type === 'sport';
    const band = cloth('M24 4L40 4L41 20L23 20ZM23 44L41 44L40 60L24 60Z', f) + (item.type === 'metal' ? stitch('M24 9L40 9M23.5 14L40.5 14M23.5 50L40.5 50M24 55L40 55', f.hex) : stitch('M32 48L32 57', f.hex, 1.4, 'stroke-dasharray="1.4 2.6"'));
    return band + (sport
      ? `<rect x="17" y="17" width="30" height="30" rx="7" fill="#20252B" stroke="${INK}" stroke-width="1.4"/><path d="M25 32L31 32M34 28L34 36M39 28L39 36" stroke="#C7F0D8" stroke-width="2.4" stroke-linecap="round"/>`
      : `<circle cx="32" cy="32" r="15.5" fill="#F6F8F9" stroke="${item.type === 'metal' && item.color !== 'gold' ? '#8A8F95' : '#B79F57'}" stroke-width="3"/><path d="M32 23L32 32L38 35" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`);
  },
  bracelet: (item) => strand('M10 32C10 22 20 16 32 16C44 16 54 22 54 32C54 42 44 48 32 48C20 48 10 42 10 32Z', item, item.type === 'cord' ? 1.7 : 1.55)
    + (item.type === 'leather' ? '<rect x="26" y="43.4" width="12" height="9.2" rx="2.4" fill="#C3C9D0" stroke="rgba(22,32,42,.5)" stroke-width="1.2"/>' : '')
    + (item.type === 'cord' ? `<path d="M32 48L27 57M32 48L38 56" fill="none" stroke="${hexOf(item.color)}" stroke-width="3" stroke-linecap="round"/>` : ''),
  necklace(item) {
    const hex = hexOf(item.color);
    if (item.type !== 'pendant') return strand('M12 7C12 30 21 52 32 52C43 52 52 30 52 7', item, 1.45);
    return strand('M13 6C13 24 22 41 32 41C42 41 51 24 51 6', item, 1.3) + `<circle cx="32" cy="50" r="7" fill="${hex}" stroke="${edge(hex)}" stroke-width="1.4"/><circle cx="32" cy="50" r="3.4" fill="none" stroke="${seam(hex)}" stroke-width="1.2"/>`;
  },
  ring(item) {
    const hex = hexOf(item.color);
    const [cy, r] = item.type === 'signet' ? [38, 17] : [32, 19];
    const band = `<circle cx="32" cy="${cy}" r="${r}" fill="none" stroke="${edge(hex)}" stroke-width="8.4"/><circle cx="32" cy="${cy}" r="${r}" fill="none" stroke="${hex}" stroke-width="6.2"/><path d="M${32 - r + 1} ${cy - 4}C${32 - r + 3} ${cy - 11} ${32 - 9} ${cy - r + 1} ${32 - 4} ${cy - r - 0.5}" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.8" stroke-linecap="round"/>`;
    return band + (item.type === 'signet' ? `<ellipse cx="32" cy="18" rx="12.5" ry="8.6" fill="${hex}" stroke="${edge(hex)}" stroke-width="1.4"/><ellipse cx="32" cy="18" rx="8" ry="4.9" fill="none" stroke="${seam(hex)}" stroke-width="1.2"/>` : '');
  },
};

/** A small picture of one piece. */
export function itemPic(item, px = 44, label = '') {
  return `<svg class="pic" viewBox="0 0 64 64" width="${px}" height="${px}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${PICS[item.slot](item, fabricOf(item, true))}</svg>`;
}

// ---------- icons ----------

const ICONS = {
  home: 'M4 11L12 4L20 11V20H14V14H10V20H4Z',
  hanger: 'M12 9V7.5C14 7 14.5 5.8 14 4.7C13.4 3.4 11 3.2 10.2 4.8M12 9L21 16.5C21.8 17.3 21.4 18.5 20.2 18.5H3.8C2.6 18.5 2.2 17.3 3 16.5Z',
  bag: 'M5 8H19L20 20H4ZM9 10V7C9 3.5 15 3.5 15 7V10',
  plus: 'M12 5V19M5 12H19',
  back: 'M9 5L16 12L9 19',
  mark: 'M7 4H17V20L12 16L7 20Z',
  search: 'M11 5A6 6 0 1 0 11 17A6 6 0 1 0 11 5ZM15.5 15.5L20 20',
  check: 'M5 12.5L10 17.5L19 7',
  close: 'M6 6L18 18M18 6L6 18',
  base: 'M8 4V9C8 11 6 11 6 13V20H18V13C18 11 16 11 16 9V4M8 4C9 10 15 10 16 4',
  socks: 'M9 3H15V12L10 18C8 20.5 4 18 6 15L9 11ZM9 6H15',
  belt: 'M3 9H21V15H3ZM9 7H15V17H9ZM12 12H15',
  hat: 'M4 15C4 8 8 6 11 6C15 6 18 9 18 14M4 15H15C18 15 21 16 21 18C17 18 16 17 4 17Z',
  watch: 'M12 7A5 5 0 1 0 12 17A5 5 0 1 0 12 7ZM9 7.5L10 3H14L15 7.5M9 16.5L10 21H14L15 16.5M12 10V12L13.5 13',
  bracelet: 'M3 12A9 6 0 1 0 21 12A9 6 0 1 0 3 12ZM6.5 11.5A5.5 3 0 1 0 17.5 11.5A5.5 3 0 1 0 6.5 11.5Z',
  necklace: 'M4 3C4 11 8 16 12 16C16 16 20 11 20 3M12 16V17.5M12 17.5A2 2 0 1 0 12 21.5A2 2 0 1 0 12 17.5Z',
  ring: 'M12 9A6 6 0 1 0 12 21A6 6 0 1 0 12 9ZM9 3H15L16.5 5.5L12 9L7.5 5.5Z',
  edit: 'M5 19L6 15L16 5L19 8L9 18ZM14 7L17 10',
  trash: 'M5 7H19M10 7V4.5H14V7M7 7L8 20H16L17 7M10.5 11V16M13.5 11V16',
  settings: 'M4 7H13M17 7H20M4 17H7M11 17H20M15 4.8A2.2 2.2 0 1 0 15 9.2A2.2 2.2 0 1 0 15 4.8ZM9 14.8A2.2 2.2 0 1 0 9 19.2A2.2 2.2 0 1 0 9 14.8Z',
  out: 'M9 5H5V19H19V15M13 5H19V11M19 5L11 13',
  save: 'M12 4V14M8 10.5L12 14.5L16 10.5M5 19H19',
  load: 'M12 15V5M8 8.5L12 4.5L16 8.5M5 19H19',
  pin: 'M12 21C8 16 6 13 6 10A6 6 0 0 1 18 10C18 13 16 16 12 21ZM12 8A2 2 0 1 0 12 12A2 2 0 1 0 12 8Z',
};

export const icon = (name, px = 24, w = 1.8) => `<svg class="icon icon-${name}" viewBox="0 0 24 24" width="${px}" height="${px}" aria-hidden="true"><path d="${ICONS[name]}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
