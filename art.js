'use strict';
// Toda a arte do jogo é desenhada por código, pixel a pixel, em baixa resolução.

const CIRCLES = [
  { n: 'Limbo', ord: 'Primeiro círculo', line: 'Aqui ninguém grita. Só suspiram.',
    sky: ['#1b1450', '#3a2a8c', '#3f6fc4', '#6fd0d6', '#c9f5d8'], far: '#3560a8', mid: '#23307a', rim: '#7fe0e0',
    gr: ['#8ff0c0', '#3fae9a', '#256b7c', '#173a5a'], acc: '#8ffff0', skin: ['#b8c8e8', '#f0f8ff', '#7080b8'],
    fm: 'arches', mm: 'trees', wx: 'mist', pool: ['damned', 'damned', 'imp'], root: 45 },
  { n: 'Luxúria', ord: 'Segundo círculo', line: 'O vento nunca solta quem se deixou levar.', boss: 'minos',
    sky: ['#2a0845', '#6a1478', '#c22a8a', '#ff6a9a', '#ffc0a8'], far: '#96247f', mid: '#560f5e', rim: '#ff8ad0',
    gr: ['#ff9ad8', '#d04a9c', '#8a2478', '#4a1250'], acc: '#ff7ac8', skin: ['#f0a0b0', '#ffd8d0', '#a85080'],
    fm: 'spires', mm: 'columns', wx: 'wind', pool: ['damned', 'imp', 'seer'], root: 47 },
  { n: 'Gula', ord: 'Terceiro círculo', line: 'A chuva é podre e a fome não acaba.', boss: 'cerberus',
    sky: ['#1a2408', '#3c5a10', '#7c9c18', '#c8d838', '#f8f088'], far: '#5f8018', mid: '#4a2a50', rim: '#d8f060',
    gr: ['#f08ac0', '#a04880', '#682a5c', '#3a1638'], acc: '#c8ff50', skin: ['#a8c060', '#e0f090', '#607830'],
    fm: 'teeth', mm: 'teeth', wx: 'rain', pool: ['damned', 'hound', 'brute'], root: 43 },
  { n: 'Ganância', ord: 'Quarto círculo', line: 'Todo ouro do mundo, e nada para comprar.',
    sky: ['#3a0a1c', '#8a1c24', '#d85a20', '#ffb030', '#fff090'], far: '#b04a22', mid: '#6a1a24', rim: '#ffd860',
    gr: ['#ffe070', '#d89a28', '#8c5418', '#4a2814'], acc: '#ffe060', skin: ['#e0b060', '#fff0a0', '#98602c'],
    fm: 'columns', mm: 'gold', wx: 'glint', pool: ['knight', 'damned', 'brute'], root: 48 },
  { n: 'Ira', ord: 'Quinto círculo', line: 'No fundo do Estige, eles ainda brigam.',
    sky: ['#081c30', '#0c4a5c', '#168a80', '#ff8a3c', '#ffd070'], far: '#14606a', mid: '#0c3448', rim: '#ff9a50',
    gr: ['#7adf70', '#2f9a5c', '#1c5c50', '#10303a'], acc: '#ff8a3c', skin: ['#70b898', '#c0f0c0', '#386c68'],
    fm: 'spires', mm: 'trees', wx: 'ember', pool: ['hound', 'knight', 'imp', 'damned'], root: 41 },
  { n: 'Heresia', ord: 'Sexto círculo', line: 'Os túmulos estão abertos. E acesos.',
    sky: ['#24062c', '#6a0c38', '#d0202c', '#ff6a1c', '#ffd040'], far: '#9a1c34', mid: '#4a0a30', rim: '#ff9038',
    gr: ['#ffa050', '#b84a3c', '#6a2440', '#34122c'], acc: '#ffb030', skin: ['#d89080', '#ffd8b0', '#8c4058'],
    fm: 'arches', mm: 'tombs', wx: 'ember', pool: ['seer', 'knight', 'damned', 'imp'], root: 46 },
  { n: 'Violência', ord: 'Sétimo círculo', line: 'O rio ferve com tudo o que derramaram.', boss: 'minotaur',
    sky: ['#14082c', '#40105c', '#8a1a6a', '#e0304c', '#ff8a58'], far: '#6a1a62', mid: '#30104a', rim: '#ff5a6a',
    gr: ['#ff6a60', '#b0203c', '#641638', '#300c2c'], acc: '#ff5068', skin: ['#c07898', '#ffc0c8', '#703860'],
    fm: 'teeth', mm: 'trees', wx: 'ember', pool: ['hound', 'brute', 'knight', 'damned'], root: 42 },
  { n: 'Fraude', ord: 'Oitavo círculo', line: 'Nada aqui é o que diz ser. Inclusive a saída.',
    sky: ['#0a0c38', '#28208a', '#6a3ad8', '#c060ff', '#80f0ff'], far: '#4a30b0', mid: '#241468', rim: '#80f0ff',
    gr: ['#80f0ff', '#6a6ae0', '#4030a0', '#201858'], acc: '#80f0ff', skin: ['#b090f0', '#f0d8ff', '#6048a8'],
    fm: 'gears', mm: 'arches', wx: 'glint', pool: ['seer', 'imp', 'knight', 'brute'], root: 44 },
  { n: 'Traição', ord: 'Nono círculo', line: 'O centro do inferno não queima. Congela.', boss: 'lucifer',
    sky: ['#060c30', '#10307a', '#2a78d0', '#70d0ff', '#f0c8ff'], far: '#3068bc', mid: '#183a80', rim: '#d0f8ff',
    gr: ['#ffffff', '#a0e0ff', '#5090d8', '#20488c'], acc: '#c0f8ff', skin: ['#90b8e0', '#e8ffff', '#4870b0'],
    fm: 'giants', mm: 'crystals', wx: 'snow', pool: ['knight', 'seer', 'hound', 'brute', 'imp'], root: 40 },
];

/* ---------- primitivas ---------- */
let g; // contexto de destino atual
const rnd = Math.round, PI = Math.PI, D2R = PI / 180;
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const mkc = (w, h, cpu) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: !!cpu }); x.imageSmoothingEnabled = false; return [c, x]; };
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hex(c) { if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3]; const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
function mix(a, b, k) { const p = hex(a), q = hex(b); return '#' + p.map((v, i) => rnd(lerp(v, q[i], k)).toString(16).padStart(2, '0')).join(''); }
function R(x, y, w, h, c) { g.fillStyle = c; g.fillRect(rnd(x), rnd(y), w, h); }
function limb(x0, y0, x1, y1, w0, c, w1 = w0) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1) | 0; g.fillStyle = c;
  for (let i = 0; i <= n; i++) { const k = i / n, w = Math.max(1, rnd(lerp(w0, w1, k))); g.fillRect(rnd(lerp(x0, x1, k) - w / 2), rnd(lerp(y0, y1, k) - w / 2), w, w); }
}
function ell(x, y, rx, ry, c) {
  g.fillStyle = c;
  for (let j = -ry; j <= ry; j++) { const h = rnd(rx * Math.sqrt(Math.max(0, 1 - (j * j) / ((ry + .4) * (ry + .4))))); if (h > 0) g.fillRect(rnd(x) - h, rnd(y + j), h * 2, 1); }
}
function poly(p, c) {
  let a = 1e9, b = -1e9; for (const q of p) { a = Math.min(a, q[1]); b = Math.max(b, q[1]); }
  g.fillStyle = c;
  for (let y = Math.floor(a); y <= b; y++) {
    const xs = [], Y = y + .5;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const A = p[i], B = p[j]; if ((A[1] > Y) !== (B[1] > Y)) xs.push(A[0] + (Y - A[1]) / (B[1] - A[1]) * (B[0] - A[0])); }
    xs.sort((m, n) => m - n);
    for (let i = 0; i + 1 < xs.length; i += 2) { const u = rnd(xs[i]), v = rnd(xs[i + 1]); g.fillRect(u, y, Math.max(1, v - u), 1); }
  }
}
function joint(ax, ay, bx, by, l1, l2, bend) {
  const dx = bx - ax, dy = by - ay, d = clamp(Math.hypot(dx, dy), .1, l1 + l2 - .01);
  const a = Math.atan2(dy, dx) + bend * Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
  return [ax + Math.cos(a) * l1, ay + Math.sin(a) * l1];
}
function limb2(ax, ay, bx, by, l1, l2, bend, w, c, hi, w1 = w) {
  const j = joint(ax, ay, bx, by, l1, l2, bend);
  limb(ax, ay, j[0], j[1], w, c); limb(j[0], j[1], bx, by, w, c, w1);
  if (hi) { const q = Math.max(1, Math.round(w * .34)), o = w > 6 ? w * .22 : 1; limb(ax + o, ay - o, j[0] + o, j[1] - o, q, hi); limb(j[0] + o, j[1] - o, bx + o, by - o, q, hi); }
}

/* ---------- sprite com contorno automático ---------- */
const SW = 300, SH = 230, OX = 150, OY = 190;
// montados na CPU: o boneco pronto, com contorno, vai de uma vez só para a placa de vídeo
const [sbC, sb] = mkc(SW, SH, 1), [tbC, tb] = mkc(SW, SH, 1), OUTS = mkc(142, 122, 1), OUTB = mkc(SW + 2, SH + 2, 1);
// só a área que o sprite ocupa é limpa e copiada: [x, y, largura, altura] a partir dos pés
const BOX = { s: [-70, -108, 140, 120], b: [-OX, -OY, SW, SH] };
let bx = BOX.s;
function sil(col) { const [x, y, w, h] = bx, X = OX + x, Y = OY + y; tb.globalCompositeOperation = 'source-over'; tb.clearRect(X, Y, w, h); tb.drawImage(sbC, X, Y, w, h, X, Y, w, h); tb.globalCompositeOperation = 'source-atop'; tb.fillStyle = col; tb.fillRect(X, Y, w, h); }
function sprite(ctx, x, y, face, fn, o = {}) {
  bx = o.box || (o.big ? BOX.b : BOX.s); const [px, py, w, h] = bx, X = OX + px, Y = OY + py, [oC, oc] = w <= 140 && h <= 120 ? OUTS : OUTB, put = (c, i, j) => oc.drawImage(c, X, Y, w, h, 1 + i, 1 + j, w, h);
  sb.save(); sb.setTransform(1, 0, 0, 1, 0, 0); sb.beginPath(); sb.rect(X, Y, w, h); sb.clip(); sb.clearRect(X, Y, w, h); sb.setTransform(face, 0, 0, 1, OX, OY);
  g = sb; fn(); sb.restore(); oc.globalAlpha = 1; oc.clearRect(0, 0, w + 2, h + 2);
  ctx.save(); ctx.translate(rnd(x), rnd(y)); if (o.rot) { ctx.translate(0, -(o.piv || 16)); ctx.rotate(o.rot); ctx.translate(0, o.piv || 16); }
  if (o.sc) ctx.scale(o.sc, o.sc); if (o.a != null) ctx.globalAlpha = o.a;
  if (!o.noOut) { sil(o.out || '#120818'); put(tbC, -1, 0); put(tbC, 1, 0); put(tbC, 0, -1); put(tbC, 0, 1); }
  if (o.flash) { sil(o.flash); put(tbC, 0, 0); }
  else { put(sbC, 0, 0); if (o.tint) { sil(o.tint); oc.globalAlpha = o.ta ?? .4; put(tbC, 0, 0); } }
  ctx.drawImage(oC, 0, 0, w + 2, h + 2, px - 1, py - 1, w + 2, h + 2);
  ctx.restore();
}

/* ---------- texto pixelado ---------- */
const FONT = { s: '16px VT323,monospace', m: '20px "Jersey 10",monospace', n: '26px "Jersey 10",monospace', N: '44px "Jersey 10",monospace', b: '24px "Jacquard 24",serif', B: '48px "Jacquard 24",serif' };
let tcache = new Map();
function text(ctx, s, x, y, c = '#fff', o = {}) {
  s = String(s); const f = o.f || 's', key = f + c + (o.o ?? 1) + (o.i || 0) + (o.g || 0) + s; let t = tcache.get(key);
  if (!t) {
    if (tcache.size > 500) tcache.clear();
    const px = parseInt(FONT[f]); tb.font = FONT[f]; const w = Math.ceil(tb.measureText(s).width) + 6 + (o.i ? rnd(px * .3) : 0), h = rnd(px * 1.5) + 4;
    const m = document.createElement('canvas'); m.width = w; m.height = h; const k = m.getContext('2d', { willReadFrequently: true }); /* na CPU: ler pixels da placa de vídeo travava o quadro */ k.font = FONT[f]; k.fillStyle = c; k.textBaseline = 'alphabetic'; k.fillText(s, 2, px + 2);
    const im = k.getImageData(0, 0, w, h), q = hex(c); for (let i = 0; i < im.data.length; i += 4) { const on = im.data[i + 3] > 110; im.data[i] = q[0]; im.data[i + 1] = q[1]; im.data[i + 2] = q[2]; im.data[i + 3] = on ? 255 : 0; }
    if (o.g) { const e = hex(o.g); for (let y = 0; y < h; y++) { const v = clamp((y / px - .35) * 1.6, 0, 1); for (let x = 0; x < w; x++) { const i = (y * w + x) * 4; for (let j = 0; j < 3; j++) im.data[i + j] = lerp(q[j], e[j], v); } } } k.putImageData(im, 0, 0); if (o.i) { const [z, zz] = mkc(w, h); for (let y = 0; y < h; y++) zz.drawImage(m, 0, y, w, 1, rnd((px - y) * .22), y, w, 1); k.clearRect(0, 0, w, h); k.drawImage(z, 0, 0); } const [n, l] = mkc(w, h);
    if (o.o !== 0) { const [z, zz] = mkc(w, h); zz.drawImage(m, 0, 0); zz.globalCompositeOperation = 'source-in'; zz.fillStyle = '#120818'; zz.fillRect(0, 0, w, h); for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [0, 2]]) l.drawImage(z, i, j); }
    l.drawImage(m, 0, 0); t = { c: n, w: w - 6, px }; tcache.set(key, t);
  }
  const dx = o.al === 'c' ? -t.w / 2 : o.al === 'r' ? -t.w : 0;
  ctx.drawImage(t.c, rnd(x + dx) - 2, rnd(y - t.px) - 2); return t.w;
}

/* ---------- brilho em degraus ---------- */
const glowC = {};
function glow(ctx, x, y, r, c, a = .5) {
  r = rnd(r); if (r < 2) return; const k = c + r; let m = glowC[k];
  if (!m) { const [n, l] = mkc(r * 2, r * 2); const old = g; g = l; for (let i = 4; i > 0; i--) { l.globalAlpha = .22; ell(r, r, rnd(r * i / 4), rnd(r * i / 4), c); } g = old; m = glowC[k] = n; }
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a; ctx.drawImage(m, rnd(x) - r, rnd(y) - r); ctx.restore();
}

/* ---------- herói: o Cavaleiro Caído ---------- */
function scythe(q, sh, sh1, bl, ed, F, big = 1) {
  const a = q.sa * D2R, C = Math.cos(a), S = Math.sin(a), s = q.ss || 1, [hx, hy] = q.h1, p = (u, v) => [hx + C * u - S * v * s, hy + S * u + C * v * s], A = p(-17, 0), B = p(29, 0); if (F) { bl = '#ff5020'; ed = '#ffe080'; }
  limb(A[0], A[1], B[0], B[1], 3, sh); limb(A[0], A[1], B[0], B[1], 1, sh1); const e = p(-18, 0); R(e[0] - 1, e[1] - 1, 3, 3, ed);
  const k = big, O = [p(25, -2), p(32, 1), p(33, 8 * k), p(29, 17 * k), p(21, 25 * k)], I = [p(21, 25 * k), p(25, 16 * k), p(27, 9 * k), p(25, 3)]; poly([...O, ...I], bl); for (let i = 1; i < 4; i++) limb(I[i - 1][0], I[i - 1][1], I[i][0], I[i][1], 1.5, ed); return p;
}
const capeShape = (c, w0, w1, col, hi, torn) => { const l = [], r = [], n = c.length - 1; for (let i = 0; i <= n; i++) { const w = w0 + (w1 - w0) * i / n; l.push([c[i][0] - w * .5, c[i][1] - w * .6]); r.push([c[i][0] + w * .5, c[i][1] + w * .7]); } poly([...l, ...r.reverse()], col); const e = c[n], b = c[n - 1], dx = e[0] - b[0], dy = e[1] - b[1]; if (torn) for (let i = -1; i < 2; i++) poly([[e[0] + i * w1 * .32 - 2, e[1] + i * w1 * .36 - 2], [e[0] + i * w1 * .3 + dx * (1.4 + (i & 1)), e[1] + i * w1 * .36 + dy * 1.4 + 2], [e[0] + i * w1 * .32 + 2, e[1] + i * w1 * .36 + 3]], col); for (let i = 0; i < n; i++) limb(c[i][0], c[i][1] + i * .8, c[i + 1][0], c[i + 1][1] + (i + 1) * .8, 1, hi); };
const crossUp = q => { if (q.cross) { const [x, y] = q.h2; R(x - 1, y - 9, 3, 13, '#ffe070'); R(x - 4, y - 6, 9, 3, '#ffe070'); R(x, y - 8, 1, 11, '#fff'); } };
// q: pose {hip,lean,f1,f2,h1,h2,sa,ss,head,cape,fury,cross}
function heroCav(q) { // armadura negra, elmo com chifres, visor em brasa
  const hy = -16 + (q.hip || 0), L = q.lean || 0, sx = L, sy = hy - 14, F = q.fury, a = '#3a3f58', a1 = '#8c98c0', a2 = '#20233a', au = '#e0a838', au1 = '#ffe08a', ey = F ? '#ffff90' : '#ff4030';
  if (q.cape) capeShape(q.cape, 7, 14, F ? '#ff5020' : '#8c1430', F ? '#ffb040' : '#d83048', 1);
  limb2(sx - 4, sy + 2, q.h2[0], q.h2[1], 8, 8, 1, 6, a2, null, 5); R(q.h2[0] - 2, q.h2[1] - 3, 5, 5, '#4c5274');
  limb2(-3, hy, q.f2[0], q.f2[1] - 2, 8, 8, -1, 7, a2, null, 6); R(q.f2[0] - 4, q.f2[1] - 4, 9, 4, '#181a2c');
  limb2(3, hy, q.f1[0], q.f1[1] - 2, 8, 8, -1, 7, a, a1, 6); R(q.f1[0] - 4, q.f1[1] - 4, 10, 4, '#2c3048'); R(q.f1[0] - 1, q.f1[1] - 4, 7, 1, a1); const kx = (3 + q.f1[0]) / 2 + 2, ky = (hy + q.f1[1]) / 2 - 1; ell(kx, ky, 3, 3, au); R(kx - 1, ky - 2, 2, 2, au1);
  // couraça com filete dourado e saiote
  poly([[sx - 9, sy - 2], [sx + 8, sy - 2], [sx + 8, sy + 7], [6, hy + 1], [-6, hy + 1], [sx - 9, sy + 6]], a); poly([[sx, sy - 1], [sx + 7, sy - 1], [sx + 7, sy + 6], [5, hy - 2], [1, hy - 2]], '#5c6690'); poly([[sx + 1, sy], [sx + 6, sy], [sx + 5, sy + 4], [sx + 2, sy + 4]], a1); limb(sx - 8, sy - 1, sx + 8, sy - 1, 2, au); limb(sx + 1, sy, 1, hy, 1, au);
  poly([[-7, hy], [7, hy], [9, hy + 6], [4, hy + 5], [1, hy + 9], [-3, hy + 5], [-8, hy + 7]], '#6c1028'); R(-7, hy - 1, 15, 3, '#2a1c20'); R(0, hy - 1, 4, 3, au); R(1, hy - 1, 2, 1, au1);
  // elmo fechado
  const x = sx + 1, y = sy - 8; for (const [d, c, c1] of [[-4, '#8c7c68', '#a89880'], [4, '#d8c8a8', '#fff4d8']]) { limb(x + d * .6, y - 5, x + d - 4, y - 12, 4, c, 3); limb(x + d - 4, y - 12, x + d + 1, y - 19, 3, c1, 1); }
  ell(x, y - 1, 7, 7, a); R(x - 6, y - 1, 13, 8, a); poly([[x + 1, y - 7], [x + 7, y - 2], [x + 8, y + 7], [x + 2, y + 8]], '#5c6690'); R(x + 1, y - 1, 8, 3, '#0c0610'); R(x + 3, y, 5, 1, ey); R(x + 6, y, 2, 1, '#fff0c0'); for (let i = 0; i < 3; i++) R(x + 3 + i * 2, y + 4, 1, 3, '#0c0610'); limb(x + 1, y - 8, x + 1, y - 2, 2, au); ell(x - 2, y - 4, 2, 2, a1);
  scythe(q, '#241c28', '#6c5060', '#4c5478', F ? '#ffe080' : '#ff5040', F, 1.25);
  limb2(sx + 5, sy + 2, q.h1[0], q.h1[1], 8, 8, 1, 6, a, a1, 6); ell(sx + 2, sy + 2, 6, 4, a2); ell(sx + 2, sy + 1, 5, 3, '#5c6690'); ell(sx + 3, sy, 3, 1, a1); poly([[sx - 5, sy + 1], [sx - 10, sy - 6], [sx - 1, sy - 1]], '#d8c8a8'); limb(sx - 3, sy + 4, sx + 7, sy + 4, 1, au); R(q.h1[0] - 3, q.h1[1] - 3, 6, 5, '#4c5274'); R(q.h1[0] - 2, q.h1[1] - 3, 4, 1, a1); crossUp(q);
}
function heroCeif(q) { // caveira sob o capuz, manto rasgado, fio espectral
  const hy = -16 + (q.hip || 0), L = q.lean || 0, sx = L, sy = hy - 14, F = q.fury, gl = F ? '#ff7030' : '#50ffd8', gl1 = F ? '#ffe080' : '#d0fff4';
  if (q.cape) capeShape(q.cape, 6, 17, '#1e1836', '#4a3c7c', 1);
  limb2(sx - 3, sy + 2, q.h2[0], q.h2[1], 8, 8, 1, 5, '#2a2248', null, 5); R(q.h2[0] - 1, q.h2[1] - 2, 4, 3, '#d8ccb0');
  limb2(-2, hy, q.f2[0], q.f2[1] - 2, 8, 8, -1, 4, '#241c40', null, 3); R(q.f2[0] - 3, q.f2[1] - 3, 7, 3, '#a89c84');
  limb2(2, hy, q.f1[0], q.f1[1] - 2, 8, 8, -1, 4, '#322858', '#54468c', 3); R(q.f1[0] - 3, q.f1[1] - 3, 8, 3, '#d8ccb0'); R(q.f1[0] + 1, q.f1[1] - 2, 1, 2, '#6c6050'); R(q.f1[0] + 3, q.f1[1] - 2, 1, 2, '#6c6050');
  // manto: saia em tiras e peito de costelas
  poly([[sx - 8, sy - 1], [sx + 7, sy - 1], [7, hy + 2], [9, hy + 9], [5, hy + 6], [3, hy + 12], [0, hy + 6], [-3, hy + 11], [-5, hy + 6], [-9, hy + 10], [-6, hy]], '#2c2450'); limb(sx - 6, sy, -6, hy + 6, 1, '#54468c');
  for (let i = 0; i < 4; i++) { const y = sy + 2 + i * 3, x = lerp(sx, 0, i / 5); R(x, y, 7 - i, 2, '#d8ccb0'); R(x + 5 - i, y + 1, 2, 1, '#8c8068'); } R(sx + 2, sy + 1, 1, 12, '#8c8068'); R(sx + 1, sy + 5, 4, 4, gl); R(sx + 2, sy + 6, 2, 2, gl1);
  R(-6, hy, 13, 2, '#6c5c3c'); for (let i = 0; i < 3; i++) R(-3 + i * 4, hy + 2 + (i & 1), 2, 2, '#c8b878');
  // capuz pontudo com a caveira dentro
  const x = sx + 1, y = sy - 7; poly([[x - 7, y + 8], [x - 9, y - 2], [x - 5, y - 9], [x - 9, y - 14], [x + 2, y - 10], [x + 7, y - 4], [x + 6, y - 1], [x + 1, y + 8]], '#2c2450'); limb(x - 4, y - 9, x + 6, y - 4, 2, '#54468c'); limb(x - 8, y - 1, x - 5, y + 7, 1, '#54468c');
  ell(x + 2, y, 5, 5, '#0c0818'); ell(x + 3, y, 4, 4, '#ece0c4'); R(x + 1, y + 3, 5, 3, '#ece0c4'); R(x + 2, y - 1, 2, 3, '#0c0818'); R(x + 5, y - 1, 2, 3, '#0c0818'); R(x + 3, y, 1, 2, gl); R(x + 6, y, 1, 2, gl); for (let i = 0; i < 3; i++) R(x + 1 + i * 2, y + 5, 1, 1, '#0c0818'); R(x + 1, y - 3, 3, 1, '#fff8e4');
  scythe(q, '#3c3040', '#8c7c94', '#5a5480', gl, F, 1.1);
  limb2(sx + 4, sy + 2, q.h1[0], q.h1[1], 8, 8, 1, 5, '#362c60', '#6858a4', 6); poly([[sx - 1, sy + 3], [sx + 1, sy - 4], [sx + 8, sy - 2], [sx + 7, sy + 4]], '#443874'); limb(sx + 1, sy - 4, sx + 8, sy - 2, 1, '#7c6cb8'); R(q.h1[0] - 2, q.h1[1] - 2, 5, 4, '#ece0c4'); R(q.h1[0], q.h1[1] - 1, 1, 3, '#8c8068'); crossUp(q);
}
function heroExil(q) { // cabelo branco, casaco comprido, asa partida
  const hy = -16 + (q.hip || 0), L = q.lean || 0, sx = L, sy = hy - 13, F = q.fury, c = '#26304c', c1 = '#5c78a8', sk = '#f0bc98', w = '#e8ecff', w1 = '#a8b0e0', ac = F ? '#ff8030' : '#ff3c6c';
  // asa quebrada nas costas e abas do casaco no lugar da capa
  const b = q.cape ? (q.cape[3][1] - q.cape[0][1]) * .25 : 2; for (let i = 0; i < 5; i++) { const an = (-168 + i * 19 + b) * D2R, n = 20 - i * 2.6; limb(sx - 4, sy + 1, sx - 4 + Math.cos(an) * n, sy + 1 + Math.sin(an) * n * .9 + 3, 4, i & 1 ? '#5a4a78' : '#7a68a0', 2); } limb(sx - 3, sy + 1, sx - 8, sy - 11, 2, '#c8b8e8');
  if (q.cape) { const k = q.cape.map(([x, y], i) => [x * .72 - 1, y * .8 + 6 + i * 1.6]); capeShape(k.slice(1), 6, 11, c, c1, 0); }
  limb2(sx - 3, sy + 2, q.h2[0], q.h2[1], 8, 8, 1, 4, '#1c2238', null, 3); R(q.h2[0] - 1, q.h2[1] - 2, 4, 4, '#c89478');
  limb2(-2, hy, q.f2[0], q.f2[1] - 2, 8, 8, -1, 5, '#1c1a2c', null, 3); R(q.f2[0] - 3, q.f2[1] - 3, 7, 3, '#14121f');
  limb2(2, hy, q.f1[0], q.f1[1] - 2, 8, 8, -1, 5, '#302c48', '#5a5480', 4); R(q.f1[0] - 3, q.f1[1] - 7, 5, 4, '#6c3424'); R(q.f1[0] - 3, q.f1[1] - 3, 8, 3, '#4c2418'); R(q.f1[0] - 3, q.f1[1] - 7, 6, 1, '#e0a838');
  poly([[sx - 6, sy - 1], [sx + 6, sy - 1], [4, hy - 3], [6, hy + 2], [-6, hy + 2], [-4, hy - 3]], c); poly([[sx + 1, sy], [sx + 6, sy], [4, hy - 2], [1, hy - 2]], '#8c1c3c'); limb(sx + 1, sy - 1, 1, hy, 1, c1); for (let i = 0; i < 3; i++) R(lerp(sx, 0, i / 3) + 3, sy + 3 + i * 3, 2, 1, '#ffd070');
  poly([[1, hy], [6, hy], [9, hy + 8], [4, hy + 7]], c); limb(6, hy, 9, hy + 8, 1, c1); R(-5, hy - 1, 11, 2, '#6c3424'); R(1, hy - 1, 3, 2, '#ffd070');
  // cachecol
  poly([[sx - 5, sy - 3], [sx + 6, sy - 3], [sx + 5, sy + 1], [sx - 5, sy + 1]], ac); if (q.cape) { const m = q.cape; limb(sx - 4, sy - 1, m[2][0] - 2, m[2][1] - 3, 3, ac, 3); limb(m[2][0] - 2, m[2][1] - 3, m[4][0] - 3, m[4][1] - 7, 3, ac, 2); }
  // cabelo comprido, rosto e olho aceso
  const x = sx + 1, y = sy - 8; if (q.cape) { const m = q.cape, h = i => [x - 4 + (m[i][0] - m[0][0]) * .75, y + 1 + (m[i][1] - m[0][1]) * .8]; for (let i = 0; i < 5; i++) { const A = h(i), B = h(i + 1); limb(A[0], A[1], B[0], B[1], 7 - i, i > 2 ? w1 : w, 6 - i); } const A = h(1), B = h(4); limb(A[0], A[1] + 2, B[0], B[1] + 1, 1, w1); }
  ell(x, y, 6, 6, w); R(x, y - 1, 6, 6, sk); R(x + 5, y + 1, 2, 2, sk); R(x + 1, y + 4, 4, 1, '#c07868'); R(x + 3, y, 2, 2, '#2a1030'); R(x + 4, y, 1, 1, F ? '#ffff80' : '#ffd050'); poly([[x - 5, y - 5], [x + 3, y - 7], [x + 7, y - 2], [x + 3, y - 1], [x + 1, y + 1], [x, y - 2], [x - 2, y + 5], [x - 6, y + 2]], w); limb(x - 3, y - 5, x + 4, y - 4, 1, '#ffffff'); limb(x - 2, y - 1, x - 3, y + 4, 1, w1); R(x - 5, y - 4, 10, 1, '#3c2c50'); R(x + 1, y - 5, 3, 3, ac);
  scythe(q, '#5c2c3c', '#c06c70', '#c8d0f4', '#ffffff', F, 1);
  limb2(sx + 4, sy + 2, q.h1[0], q.h1[1], 8, 8, 1, 4, c, c1, 3); ell(sx + 3, sy + 1, 4, 3, '#3c4c74'); R(sx + 1, sy - 1, 5, 1, '#ffd070'); R(q.h1[0] - 3, q.h1[1] - 1, 3, 3, '#6c3424'); R(q.h1[0] - 1, q.h1[1] - 2, 4, 4, sk); crossUp(q);
}
const HDRAW = { cav: heroCav, ceif: heroCeif, exil: heroExil };
function drawHero(q, h) { HDRAW[h || P && P.hero || 'cav'](q); }

/* ---------- inimigos: (t, a, s) t=tempo, a=-1..0 preparo, 0..1 golpe, s=cores ---------- */
const DRAW = {
  damned(t, a, s, e) {
    const w = Math.sin(t * .16) * 5, w2 = -w, b = Math.abs(Math.sin(t * .16)) * 1.5, L = 5 + (a < 0 ? a * 9 : a * 8);
    limb2(-2, -12, w2 - 1, -1, 7, 7, -1, 3, s[2]); limb2(2, -12, w + 1, -1, 7, 7, -1, 4, s[0], s[1], 3);
    limb2(L - 3, -23 + b, L + 5 + (a < 0 ? a * 14 : a * 10), -14 + (a < 0 ? a * 14 : 0), 8, 8, -1, 3, s[2]);
    poly([[L - 6, -26 + b], [L + 4, -26 + b], [3, -11], [-4, -11]], s[0]); for (let i = 0; i < 3; i++) R(lerp(L, 1, i / 3) - 1, -23 + b + i * 3, 5, 1, s[2]);
    poly([[-5, -13], [4, -13], [6, -6], [1, -8], [-3, -4], [-6, -7]], '#6a3050');
    ell(L + 4, -30 + b, 5, 5, s[0]); R(L + 3, -34 + b, 4, 2, s[1]); R(L + 4, -31 + b, 2, 2, '#ff3050'); R(L + 8, -31 + b, 1, 2, '#ff3050'); R(L + 4, -28 + b, 5, a ? 4 : 2, '#3a0820');
    const hx = L + 9 + (a < 0 ? a * 18 : a * 14), hy = -16 + b + (a < 0 ? a * 18 : a * 3);
    limb2(L + 2, -23 + b, hx, hy, 8, 9, -1, 4, s[0], s[1], 3); for (let i = -1; i < 2; i++) limb(hx, hy, hx + 5, hy + i * 3, 1, '#fff4d0');
  },
  imp(t, a, s) {
    const f = Math.sin(t * .35), y = -18; const wing = (k, c, c2) => { poly([[-2 * k, y - 4], [-14, y - 14 * f - 8], [-24, y - 10 * f + 2], [-17, y - 4 * f + 2], [-11, y + 5], [-3, y + 3]], c); limb(-2, y - 4, -14, y - 14 * f - 8, 1, c2); limb(-14, y - 14 * f - 8, -24, y - 10 * f + 2, 1, c2); };
    wing(1, '#8a1c50', '#ff80a0'); limb(-3, y + 6, -10, y + 12 + f * 2, 2, '#c03050', 1); poly([[-12, y + 9 + f * 2], [-8, y + 13 + f * 2], [-14, y + 15 + f * 2]], '#ffb040');
    limb2(0, y + 5, 3, y + 14, 5, 5, -1, 3, '#a02848'); ell(0, y + 1, 6, 7, '#e04058'); ell(2, y + 2, 3, 5, '#ff9080');
    ell(4, y - 8, 6, 5, '#e04058'); R(2, y - 12, 5, 1, '#ff9080'); poly([[0, y - 11], [-4, y - 19], [3, y - 13]], '#ffe0a0'); poly([[5, y - 12], [8, y - 20], [8, y - 11]], '#ffe0a0');
    R(4, y - 9, 2, 2, '#ffff60'); R(8, y - 9, 2, 2, '#ffff60'); R(4, y - 6, 6, a < 0 ? 3 : 1, '#400818');
    if (a < 0) { ell(13, y - 2, rnd(2 - a * 4), rnd(2 - a * 4), '#ffa030'); ell(13, y - 2, rnd(-a * 3), rnd(-a * 3), '#fff0a0'); }
    limb(3, y, 10 + (a > 0 ? 5 : 0), y - 1, 2, '#c03050');
  },
  hound(t, a, s) {
    const r = t * .35, c = '#4a2c78', c1 = '#7a50b8', c2 = '#2c1850', up = a < 0 ? a * -4 : 0;
    for (const [x, p, k] of [[-10, 0, c2], [9, 2, c2], [-8, 3.1, c], [11, 5.1, c]]) { const m = Math.sin(r + p) * 5; limb2(x, -11 + up * .5, x + m, -1, 6, 6, x < 0 ? 1 : -1, 3, k); R(x + m - 1, -2, 4, 2, '#ffd8a0'); }
    limb(-13, -14, -22, -20 + Math.sin(r) * 3, 3, c, 1); ell(-7, -14 + up * .4, 8, 5, c); ell(5, -15 + up, 9, 6, c); ell(4, -17 + up, 7, 3, c1);
    for (let i = 0; i < 6; i++) { const h = 4 + Math.sin(t * .4 + i * 2) * 2; poly([[-10 + i * 4, -17 + up * i / 6], [-9 + i * 4, -21 - h + up * i / 6], [-6 + i * 4, -18 + up * i / 6]], i & 1 ? '#ff5038' : '#ffb040'); }
    ell(15, -18 + up, 6, 5, c1); poly([[17, -21 + up], [27, -18 + up], [26, -15 + up], [16, -15 + up]], c1); poly([[16, -14 + up], [25, -13 + up - a * 0], [15, -10 + up + (a ? 3 : 0)]], c); for (let i = 0; i < 4; i++) R(18 + i * 2, -15 + up, 1, 2, '#fff');
    R(17, -20 + up, 3, 2, '#ffff50'); poly([[10, -21 + up], [9, -28 + up], [14, -22 + up]], c1);
  },
  brute(t, a, s) {
    const w = Math.sin(t * .09) * 5, b = Math.sin(t * .09 * 2), up = a < 0 ? -a : 0, d = a > 0 ? a : 0, L = -up * 5 + d * 6, k0 = mix(s[0], '#6a9c3c', .7), k1 = mix(s[1], '#c0e060', .7), k2 = mix(s[2], '#2c5040', .7);
    limb2(-8, -14, -8 - w, -2, 8, 8, -1, 9, k2, null, 8); limb2(8, -14, 9 + w, -2, 8, 8, -1, 10, k0, null, 8); R(4 + w, -3, 11, 3, k2);
    limb2(L - 10, -38, L - 8 + d * 28 - up * 6, -20 - up * 40 + d * 14, 13, 13, -1, 8, k2, null, 9);
    ell(L * .5, -26 + b, 19, 17, k0); ell(L * .5 + 3, -31 + b, 13, 9, k1); ell(L * .5 + 2, -29 + b, 13, 9, k0);
    const m = a ? 6 : 3; ell(L * .5 + 6, -21 + b, 11, m, '#400820'); for (let i = 0; i < 6; i++) { R(L * .5 - 3 + i * 3, -21 + b - m + Math.abs(i - 2.5), 2, 3, '#fff8d0'); R(L * .5 - 2 + i * 3, -21 + b + m - 2 - Math.abs(i - 2.5), 2, 3, '#fff8d0'); } R(L * .5 + 2, -21 + b, 9, 2, '#ff5080');
    ell(L + 6, -45 + b, 7, 6, k0); R(L + 5, -50 + b, 6, 2, k1); R(L + 7, -46 + b, 2, 2, '#fff060'); R(L + 11, -46 + b, 2, 2, '#fff060'); poly([[L, -48 + b], [L - 7, -54 + b], [L + 3, -51 + b]], '#ffe8b0');
    const hx = L + 18 - up * 16 + d * 14, hy = -18 - up * 46 + d * 14; const ca = (-50 - up * 95 + d * 75) * D2R, CX = Math.cos(ca), CY = Math.sin(ca); limb(hx - CX * 5, hy - CY * 5, hx + CX * 26, hy + CY * 26, 4, '#6a3c2c', 11); for (let i = 0; i < 4; i++) for (const q of [-1, 1]) { const u = 12 + i * 5, z = 3 + i; limb(hx + CX * u - CY * q * z, hy + CY * u + CX * q * z, hx + CX * u - CY * q * (z + 4), hy + CY * u + CX * q * (z + 4), 2, '#fff0c8', 1); } limb2(L + 8, -37, hx, hy, 12, 12, -1, 8, k0, k1, 6); limb(L + 12, -34, L + 13, -32, 8, '#5a3a70'); R(hx - 3, hy - 3, 6, 6, k1); R(hx - 5, hy + 3, 9, 3, '#5a3a70');
  },
  knight(t, a, s, e) {
    const w = Math.sin(t * .13) * 5, B = '#f0e4c0', B2 = '#a89070', L = 1 + (a < 0 ? a * 4 : a * 7);
    limb2(-2, -14, -w - 2, -1, 7, 8, -1, 3, B2); limb2(2, -14, w + 2, -1, 7, 8, -1, 3, B); R(w, -3, 6, 3, '#3868b0'); R(-w - 4, -3, 6, 3, '#284880');
    const sa = a < 0 ? -110 + (1 + a) * 60 - 20 : a > 0 ? lerp(-120, 30, Math.min(1, a * 1.6)) : -65, r = sa * D2R, hx = L + 5 + Math.cos(r) * 7, hy = -22 + Math.sin(r) * 6;
    limb(L, -15, L, -28, 2, B); for (let i = 0; i < 3; i++) R(L - 4, -26 + i * 3, 9, 2, B); poly([[L - 7, -30], [L + 7, -30], [L + 5, -24], [L - 5, -24]], '#3868b0'); R(L - 4, -29, 9, 1, '#88c8ff'); poly([[-5, -16], [6, -16], [7, -9], [-6, -9]], '#c02848'); R(-5, -16, 11, 2, '#ffd050');
    ell(L + 1, -35, 5, 5, B); R(L + 2, -36, 2, 3, '#201030'); R(L + 5, -36, 2, 3, '#201030'); R(L + 2, -35, 1, 1, '#50ffff'); R(L + 5, -35, 1, 1, '#50ffff'); R(L + 1, -31, 6, 1, '#604838'); poly([[L - 5, -36], [L - 3, -42], [L + 5, -42], [L + 7, -37]], '#4880d0'); R(L - 5, -37, 13, 1, '#ffd050'); poly([[L, -42], [L - 9, -48], [L - 5, -38]], '#ff4060');
    limb(hx, hy, hx + Math.cos(r) * 24, hy + Math.sin(r) * 24, 3, '#b8d0f0', 1); limb(hx, hy, hx + Math.cos(r) * 22, hy + Math.sin(r) * 22, 1, '#fff'); limb(hx - Math.sin(r) * 4, hy + Math.cos(r) * 4, hx + Math.sin(r) * 4, hy - Math.cos(r) * 4, 2, '#ffd050'); limb2(L + 1, -27, hx, hy, 6, 7, 1, 3, B);
    if (!e || e.shield) { const x = L + 9 - (a > 0 ? 8 : 0), y = -21; poly([[x - 5, y - 11], [x + 5, y - 10], [x + 6, y + 3], [x, y + 12], [x - 5, y + 4]], '#ffd050'); poly([[x - 3, y - 9], [x + 3, y - 8], [x + 4, y + 2], [x, y + 9], [x - 3, y + 3]], '#d02848'); R(x - 1, y - 7, 2, 13, '#fff0c0'); R(x - 3, y - 3, 6, 2, '#fff0c0'); }
  },
  seer(t, a, s) {
    const y = -6 + Math.sin(t * .07) * 3, up = a < 0 ? -a : 0; const c = '#5828a8', c1 = '#9a58f0', c2 = '#341468';
    poly([[-7, y - 28], [7, y - 28], [10, y - 6], [6 + Math.sin(t * .1) * 2, y + 3], [2, y - 3], [-3 + Math.sin(t * .12) * 2, y + 4], [-7, y - 3], [-11, y + 1]], c); poly([[2, y - 27], [7, y - 27], [9, y - 6], [4, y - 5]], c1); R(-1, y - 26, 3, 20, '#ffc840'); R(0, y - 26, 1, 20, '#fff0a0');
    limb2(-5, y - 25, -10 - up * 3, y - 16 - up * 18, 7, 7, 1, 4, c2); limb2(5, y - 25, 12 + up * 2, y - 17 - up * 18, 7, 7, -1, 5, c, c1); R(11 + up * 2, y - 19 - up * 18, 3, 4, '#e8d0ff');
    poly([[-7, y - 28], [-7, y - 38], [0, y - 46], [8, y - 38], [8, y - 28]], c2); poly([[-5, y - 38], [0, y - 45], [3, y - 41]], c1); ell(2, y - 33, 4, 5, '#ffe8b0'); R(1, y - 35, 2, 2, '#301050'); R(4, y - 35, 2, 2, '#301050'); R(3, y - 31, 1, 4, '#ff4060'); R(1, y - 38, 4, 1, '#fff');
    if (a < 0) for (let i = 0; i < 3; i++) { const q = t * .15 + i * 2.1; ell(1 + Math.cos(q) * 14, y - 46 + Math.sin(q) * 5, 3, 3, '#60ffd0'); R(Math.cos(q) * 14, y - 47 + Math.sin(q) * 5, 2, 2, '#fff'); }
  },
  /* ---------- chefes ---------- */
  minos(t, a, s, e) {
    const up = a < 0 ? -a : 0, d = a > 0 ? a : 0, b = Math.sin(t * .05) * 1.5, c = '#5a68b8', c1 = '#98b0f0', c2 = '#38407c', L = -up * 6 + d * 12, sw = e && e.atk === 'sweep';
    let px = -8, py = -16; for (let i = 0; i < 16; i++) { const k = i / 16, x = -8 - i * 3.5 + (sw && d ? i * 9 * d : 0), y = -14 + i * .9 + Math.sin(t * .08 + i * .6) * (3 + i * .3) * (1 - d); limb(px, py, x, Math.min(y, -2), 11 - k * 8, i & 1 ? '#48b878' : '#2c8c68'); R(x - 1, Math.min(y, -2) + 1, 2, 2, '#d0ff90'); px = x; py = Math.min(y, -2); }
    limb2(-10, -30, -13, -3, 15, 15, -1, 12, c2); limb2(8, -30, 12, -3, 15, 15, -1, 13, c, c1); R(5, -4, 17, 4, c2); R(-20, -4, 15, 4, '#28305c');
    limb2(L - 16, -64, L - 22 + d * 40, -38 - up * 50 + d * 26, 18, 18, 1, 9, c2, null, 11);
    poly([[L - 21, -70 + b], [L + 20, -70 + b], [13, -30], [-14, -30]], c); poly([[L - 2, -68 + b], [L + 19, -68 + b], [12, -46], [2, -46]], c1); poly([[L + 1, -65 + b], [L + 16, -65 + b], [11, -48], [3, -48]], c); for (let i = 0; i < 3; i++) R(2, -44 + i * 4, 9, 1, c2);
    poly([[-16, -34], [15, -34], [18, -14], [6, -20], [-4, -12], [-18, -18]], '#b82858'); R(-16, -36, 32, 4, '#ffd050'); ell(3, -34, 4, 4, '#ff5070');
    ell(L + 6, -81 + b, 10, 11, c); R(L + 5, -89 + b, 9, 3, c1); poly([[L - 2, -78 + b], [L + 18, -78 + b], [L + 14, -60 + b], [L + 8, -52 + b], [L + 2, -62 + b]], '#f0f0ff'); poly([[L + 6, -74 + b], [L + 14, -74 + b], [L + 9, -56 + b]], '#b8c0e8'); R(L + 7, -83 + b, 4, 2, '#ffff50'); R(L + 13, -83 + b, 3, 2, '#ffff50'); R(L + 8, -76 + b, 7, 2 + rnd(up * 3), '#401040');
    for (let i = 0; i < 5; i++) poly([[L - 5 + i * 5, -89 + b], [L - 3 + i * 5, -99 + b - (i === 2 ? 5 : 0)], [L + i * 5, -89 + b]], '#ffd050'); R(L - 5, -91 + b, 24, 4, '#ffb030'); R(L + 5, -90 + b, 3, 2, '#ff4060');
    const hx = L + 28 - up * 26 + d * 14, hy = -36 - up * 60 + d * 28; limb2(L + 16, -63, hx, hy, 19, 19, -1, 11, c, c1, 12); ell(hx, hy, 8, 8, c); ell(hx + 2, hy - 3, 4, 3, c1); R(hx - 9, hy - 10, 12, 4, '#ffd050');
  },
  cerberus(t, a, s, e) {
    const run = e && (e.st === 'act' && e.atk === 'charge'), r = t * (run ? .5 : .07), up = a < 0 ? -a : 0, c = '#b83048', c1 = '#f07868', c2 = '#6c1840', cr = up * 6;
    limb(-34, -38, -52, -52 + Math.sin(t * .1) * 5, 6, c, 3); poly([[-50, -52], [-62, -60 + Math.sin(t * .1) * 5], [-53, -46]], '#c8ff50');
    for (const [x, p, k] of [[-26, 0, c2], [18, 2, c2], [-20, 3.1, c], [24, 5.1, c]]) { const m = Math.sin(r + p) * (run ? 13 : 2); limb2(x, -28 + cr, x + m, -4, 15, 14, x < 0 ? 1 : -1, 10, k, null, 8); R(x + m - 5, -5, 14, 5, k); for (let i = 0; i < 3; i++) R(x + m + i * 4 - 2, -3, 2, 3, '#fff0c0'); }
    ell(-20, -36 + cr, 17, 13, c); ell(2, -38 + cr, 24, 15, c); ell(0, -45 + cr, 20, 7, c1); ell(0, -43 + cr, 20, 7, c); for (let i = 0; i < 7; i++) poly([[-26 + i * 7, -48 + cr], [-26 + i * 7, -58 + cr - (i & 1) * 4], [-19 + i * 7, -49 + cr]], '#5a1040');
    const head = (x, y, m, k, k1, eye) => { limb(12, -42 + cr, x - 6, y + 2, 13, k, 11); ell(x, y, 10, 9, k); poly([[x + 3, y - 6], [x + 21, y - 2], [x + 21, y + 3], [x + 2, y + 4]], k); R(x + 4, y - 6, 10, 2, k1); R(x + 17, y - 3, 4, 3, '#200818'); poly([[x + 1, y + 4], [x + 18, y + 5 + m], [x + 15, y + 9 + m], [x - 3, y + 9]], k); poly([[x + 4, y + 4], [x + 19, y + 3], [x + 16, y + 5 + m]], '#480818'); for (let i = 0; i < 4; i++) { poly([[x + 6 + i * 4, y + 3], [x + 9 + i * 4, y + 3], [x + 7 + i * 4, y + 7]], '#fff8d8'); } R(x + 4, y - 4, 5, 3, eye); R(x + 7, y - 4, 1, 3, '#300010'); poly([[x - 8, y - 5], [x - 11, y - 17], [x - 1, y - 8]], k); poly([[x - 7, y - 7], [x - 9, y - 13], [x - 3, y - 8]], k1); R(x - 7, y + 8, 5, 5, '#ffd050'); };
    const m = up * 7 + (a > 0 ? 7 : 0) + 1 + Math.sin(t * .1);
    head(20, -68 + cr + Math.sin(t * .06) * 2, m, '#8a2450', '#d05878', '#80ff60'); head(42, -40 + cr + Math.sin(t * .07 + 1) * 2, m, '#d04840', '#ff9870', '#ffff50'); head(34, -57 + cr + Math.sin(t * .065 + 2) * 2, m, c, c1, '#ffd050');
  },
  minotaur(t, a, s, e) {
    const run = e && e.st === 'act' && e.atk === 'charge', w = run ? Math.sin(t * .5) * 14 : Math.sin(t * .08) * 4, up = a < 0 ? -a : 0, d = a > 0 ? a : 0, c = '#a04c28', c1 = '#f09850', c2 = '#602438', L = run ? 18 : 4 - up * 8 + d * 12, dn = run ? 10 : 0;
    limb(-10, -34, -24, -26 + Math.sin(t * .1) * 6, 3, c2, 2); R(-28, -28 + Math.sin(t * .1) * 6, 6, 6, '#ff5068');
    limb2(-8, -34, -10 - w, -4, 16, 16, 1, 11, c2, null, 8); limb2(8, -34, 10 + w, -4, 16, 16, 1, 13, c, c1, 8); R(-16 - w, -5, 12, 5, '#30142c'); R(4 + w, -5, 13, 5, '#40203c');
    limb2(L - 16, -64 + dn, L + 14 - up * 28 + d * 8, -48 - up * 34 + d * 22 + dn, 17, 17, 1, 10, c2);
    poly([[L - 24, -72 + dn], [L + 20, -70 + dn], [14, -32], [-13, -32]], c); poly([[L - 1, -69 + dn], [L + 18, -68 + dn], [12, -50], [1, -50]], c1); poly([[L + 1, -66 + dn], [L + 15, -65 + dn], [10, -52], [2, -52]], c); for (let i = 0; i < 3; i++) R(1, -48 + i * 5, 10, 1, c2);
    poly([[-15, -36], [15, -36], [17, -18], [4, -14], [-16, -20]], '#7a1c50'); R(-15, -38, 31, 4, '#ffd050'); for (let i = 0; i < 4; i++) ell(-10 + i * 7, -32, 2, 3, '#f8ecc8');
    ell(L - 6, -74 + dn, 16, 8, '#4a1c38'); const x = L + 13, y = -80 + dn; ell(x, y, 10, 10, c); poly([[x + 2, y - 4], [x + 18, y + 3], [x + 17, y + 11], [x, y + 9]], c1); R(x + 13, y + 4, 4, 2, '#401020'); ell(x + 15, y + 10, 3, 3, '#ffd050'); ell(x + 15, y + 10, 1, 1, c1); R(x + 2, y - 5, 5, 3, '#ff3050'); R(x + 5, y - 4, 1, 1, '#ffff80');
    for (const [k, q] of [[-4, '#c8b090'], [4, '#fff4d0']]) { limb(x + k - 2, y - 8, x + k + 7, y - 17, 6, q, 4); limb(x + k + 7, y - 17, x + k + 20, y - 21, 4, q, 1); }
    const r = (run ? -20 : -48 - up * 115 + d * 100) * D2R, hx = L + 16 - up * 18 + d * 10, hy = -50 - up * 36 + d * 20 + dn, C = Math.cos(r), S = Math.sin(r), p = (u, v) => [hx + C * u - S * v, hy + S * u + C * v];
    const A = p(-18, 0), B = p(44, 0); limb(A[0], A[1], B[0], B[1], 4, '#5a3040'); limb(A[0], A[1], B[0], B[1], 1, '#b07060'); for (const q of [1, -1]) { poly([p(28, 0), p(24, 8 * q), p(20, 19 * q), p(34, 23 * q), p(48, 19 * q), p(43, 8 * q), p(40, 0)], '#a0a8d8'); const u = p(20, 19 * q), v = p(34, 23 * q), z = p(48, 19 * q); limb(u[0], u[1], v[0], v[1], 2, '#fff'); limb(v[0], v[1], z[0], z[1], 2, '#fff'); }
    limb2(L + 14, -64 + dn, hx, hy, 17, 17, 1, 12, c, c1, 9); ell(hx, hy, 6, 6, c1);
  },
  lucifer(t, a, s, e) {
    const up = a < 0 ? -a : 0, d = a > 0 ? a : 0, f = Math.sin(t * .06), b = f * 2, c = '#3a3a9c', c1 = '#7c8cf0', c2 = '#20205c', L = -up * 5 + d * 8, hot = e && e.ph2, W = hot ? '#a01850' : '#3c1c80', W1 = hot ? '#ff7040' : '#a070ff';
    for (const [oy, len, k] of [[0, 1, 1], [16, .8, .5], [30, .62, .1]]) for (const q of [-1, 1]) { const F = f * 10 * k + up * 22 * k - d * 8, sx = L + q * 12, sy = -84 + oy, p1 = [sx + q * 42 * len, sy - 36 * len - F], p2 = [sx + q * 86 * len, sy - 8 * len - F * .6], p3 = [sx + q * 66 * len, sy + 14 * len], p4 = [sx + q * 40 * len, sy + 12 * len], p5 = [sx + q * 18 * len, sy + 20 * len]; poly([[sx, sy], p1, p2, [sx + q * 70 * len, sy], p3, [sx + q * 50 * len, sy + 2], p4, [sx + q * 26 * len, sy + 4], p5], q < 0 ? mix(W, '#100830', .25) : W); limb(sx, sy, p1[0], p1[1], 4, W1, 2); for (const z of [p2, p3, p4, p5]) limb(p1[0], p1[1], z[0], z[1], 1, W1); R(p1[0] - 2, p1[1] - 5, 4, 6, '#fff0d0'); }
    limb2(-8, -42, -12, -5, 20, 19, -1, 12, c2, null, 8); limb2(8, -42, 12, -5, 20, 19, -1, 13, c, c1, 9); R(6, -6, 14, 6, c2); R(-18, -6, 13, 6, '#181848');
    limb2(L - 17, -82, L - 26 - up * 4, -52 - up * 58, 20, 20, 1, 10, c2);
    poly([[L - 24, -92 + b], [L + 22, -92 + b], [14, -40], [-14, -40]], c); poly([[L - 1, -89 + b], [L + 20, -89 + b], [13, -66], [1, -66]], c1); poly([[L + 1, -86 + b], [L + 17, -86 + b], [11, -68], [2, -68]], c); for (let i = 0; i < 4; i++) { R(1, -63 + i * 5, 11, 1, c2); } R(L - 1, -88 + b, 2, 40, c2);
    ell(L + 1, -76 + b, 4, 5, hot ? '#ffb030' : '#70f0ff'); ell(L + 1, -76 + b, 2, 2, '#fff');
    poly([[-15, -46], [15, -46], [19, -18], [8, -26], [0, -12], [-9, -25], [-18, -16]], '#8c1c50'); R(-15, -48, 31, 5, '#ffd050'); R(-2, -48, 5, 5, '#ff4060');
    const y = -104 + b, face = (x, k, k1, w) => { ell(x, y, w, 11, k); R(x + 1, y - 3, 4, 3, '#fffff0'); R(x + 3, y - 2, 2, 2, '#ff2040'); R(x - 5, y - 3, 3, 3, '#fffff0'); R(x - 1, y + 4, 6, 2 + rnd((up + d) * 3), '#300818'); R(x - 3, y - 9, 7, 2, k1); };
    face(L - 9, '#e8c040', '#fff090', 8); face(L + 14, '#302040', '#7058a0', 8); face(L + 3, '#e03848', '#ff9080', 10);
    for (const q of [-1, 1]) { limb(L + 3 + q * 7, y - 7, L + 3 + q * 16, y - 18, 6, '#e8d8b8', 4); limb(L + 3 + q * 16, y - 18, L + 3 + q * 12, y - 32, 4, '#fff8e0', 1); } for (let i = 0; i < 5; i++) poly([[L - 6 + i * 4, y - 9], [L - 5 + i * 4, y - 17 - (i === 2) * 5], [L - 2 + i * 4, y - 9]], hot ? '#ffb030' : '#a0f8ff');
    const hx = L + 28 - up * 6 + d * 16, hy = -56 - up * 62 + d * 14; limb2(L + 18, -82, hx, hy, 21, 21, -1, 11, c, c1, 9); ell(hx, hy, 6, 6, c1); for (let i = -1; i < 2; i++) limb(hx, hy, hx + 10, hy + i * 5, 2, '#f8f0ff', 1);
    if (up) { ell(hx, hy - 8, rnd(3 + up * 7), rnd(3 + up * 7), hot ? '#ff8030' : '#60e0ff'); ell(hx, hy - 8, rnd(up * 5), rnd(up * 5), '#fff'); }
  },
};

/* ---------- cenários ---------- */
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const TW = 768;
const MOTIF = {
  spires(r, c, rim, dk, base, k) { for (let i = 0; i < 13; i++) { const x = i * 59 + r() * 25, w = 14 + r() * 20 | 0, h = (50 + r() * 90) * k | 0; wrap(x, o => { R(o, base - h, w, h + 80, c); R(o, base - h, 2, h + 80, mix(c, rim, .4)); poly([[o - 3, base - h], [o + w / 2, base - h - w * 1.7], [o + w + 3, base - h]], c); limb(o - 3, base - h, o + w / 2, base - h - w * 1.7, 1, rim); for (let q = 0; q < 3; q++) { const y = base - h + 8 + q * 16; R(o + w / 2 - 2, y, 4, 7, q === i % 3 ? rim : dk); R(o + w / 2 - 1, y - 1, 2, 1, q === i % 3 ? rim : dk); } }); } },
  arches(r, c, rim, dk, base, k) { const s = 96; for (let i = 0; i < 8; i++) { const h = (78 + (i * 37 % 40)) * k | 0, brk = r() < .3; wrap(i * s, o => { R(o, base - h, 17, h + 80, c); R(o, base - h, 2, h + 80, mix(c, rim, .5)); R(o - 4, base - h, 25, 5, c); R(o - 4, base - h, 25, 1, rim); if (!brk) { for (let x = 0; x < s - 15; x++) { const q = (x / (s - 16)) * 2 - 1, y = Math.sqrt(1 - Math.min(1, q * q)) * 34; R(o + 16 + x, base - h - 16, 1, Math.max(5, 50 - y), c); } R(o, base - h - 18, s, 3, rim); for (let x = 4; x < s; x += 14) R(o + x, base - h - 25, 8, 8, c); } else { poly([[o, base - h], [o + 3, base - h - 18], [o + 9, base - h - 7], [o + 17, base - h]], c); } }); } },
  trees(r, c, rim, dk, base, k) { const br = (x, y, a, l, w) => { if (l < 5) return; const X = x + Math.cos(a) * l, Y = y + Math.sin(a) * l; limb(x, y, X, Y, w, c, w * .7); if (w > 2) limb(x - w / 2, y, X - w / 3, Y, 1, mix(c, rim, .55)); const n = r() < .4 ? 3 : 2; for (let i = 0; i < n; i++) br(X, Y, a + (i - (n - 1) / 2) * .8 + (r() - .5) * .5, l * (.62 + r() * .16), w * .66); }; for (let i = 0; i < 7; i++) br(60 + i * 105 + r() * 30, base + 25, -PI / 2 + (r() - .5) * .4, (34 + r() * 22) * k, 9); },
  teeth(r, c, rim, dk, base, k) { for (let i = 0; i < 20; i++) { const x = i * 39 + r() * 18, w = 22 + r() * 34, h = (28 + r() * 90) * k, b = (r() - .5) * 24; wrap(x, o => { poly([[o - w / 2, base + 60], [o - w / 4, base - h * .4], [o + b, base - h], [o + w / 4, base - h * .3], [o + w / 2, base + 60]], c); poly([[o - w / 2, base + 60], [o - w / 4, base - h * .4], [o + b, base - h], [o - w / 9, base - h * .3], [o - w / 5, base + 60]], mix(c, rim, .3)); limb(o - w / 4, base - h * .4, o + b, base - h, 1, rim); }); } for (let i = 0; i < 14; i++) { const x = i * 55 + r() * 30, w = 12 + r() * 22, h = (20 + r() * 50) * k; wrap(x, o => { poly([[o - w / 2, -2], [o + w / 2, -2], [o + 2, h]], c); limb(o - w / 2, 0, o + 2, h, 1, mix(c, rim, .5)); }); } },
  columns(r, c, rim, dk, base, k) { for (let i = 0; i < 9; i++) { const h = (70 + r() * 90) * k | 0, w = 18, x = i * 85 + r() * 22, br = r() < .45; wrap(x, o => { R(o, base - h, w, h + 80, c); for (let q = 2; q < w; q += 5) R(o + q, base - h, 1, h + 80, dk); R(o, base - h, 2, h + 80, mix(c, rim, .55)); if (br) poly([[o, base - h], [o + 4, base - h - 11], [o + 9, base - h - 3], [o + w, base - h]], c); else { R(o - 5, base - h - 6, w + 10, 6, c); R(o - 5, base - h - 6, w + 10, 1, rim); ell(o - 3, base - h, 4, 4, c); ell(o + w + 3, base - h, 4, 4, c); } R(o - 4, base - 6, w + 8, 60, c); }); } },
  gold(r, c, rim, dk, base, k) { for (let i = 0; i < 8; i++) { const x = i * 96 + r() * 40, w = 60 + r() * 40, h = 34 + r() * 44; wrap(x, o => { ell(o, base + 26, rnd(w), rnd(h + 14), mix(c, '#d88a20', .55)); }); for (let q = 0; q < 90; q++) { const u = (r() * 2 - 1) * w * .9, v = base + 26 - Math.sqrt(Math.max(0, 1 - (u / w) ** 2)) * (h + 14) * (.35 + r() * .62); const co = ['#ffe070', '#ffb030', '#b86018', '#fff8c0'][q % 4]; wrap(x + u, o => R(o, v, 3, 1, co)); } } },
  tombs(r, c, rim, dk, base, k) { for (let i = 0; i < 9; i++) { const x = i * 85 + r() * 22, w = 40 + r() * 16 | 0, h = 26 + r() * 22 | 0; wrap(x, o => { for (let q = 0; q < 6; q++) { const fh = 18 + ((q * 13 + i * 7) % 22); poly([[o + 4 + q * w / 6, base - h], [o + 6 + q * w / 6, base - h - fh], [o + 12 + q * w / 6, base - h]], q & 1 ? '#ff6a1c' : '#ffc040'); } R(o, base - h, w, h + 60, c); R(o - 3, base - h, w + 6, 4, mix(c, rim, .5)); R(o - 3, base - h, w + 6, 1, rim); R(o + w / 2 - 2, base - h + 9, 4, 16, mix(c, rim, .4)); R(o + w / 2 - 6, base - h + 13, 12, 3, mix(c, rim, .4)); poly([[o + w + 4, base + 5], [o + w + 16, base - h + 3], [o + w + 21, base - h + 5], [o + w + 11, base + 5]], c); }); } },
  gears(r, c, rim, dk, base, k) { for (let i = 0; i < 7; i++) { const x = i * 112 + r() * 40, R0 = 26 + r() * 34 | 0, y = base - 20 - r() * 100; wrap(x, o => { for (let q = 0; q < 12; q++) { const a = q * PI / 6; limb(o, y, o + Math.cos(a) * (R0 + 7), y + Math.sin(a) * (R0 + 7), 8, c); } ell(o, y, R0, R0, mix(c, rim, .3)); ell(o + 1, y + 1, R0 - 2, R0 - 2, c); ell(o, y, R0 * .55 | 0, R0 * .55 | 0, dk); for (let q = 0; q < 3; q++) { const a = q * PI / 3 + i; limb(o - Math.cos(a) * R0 * .6, y - Math.sin(a) * R0 * .6, o + Math.cos(a) * R0 * .6, y + Math.sin(a) * R0 * .6, 5, c); } R(o - 3, y, 6, 200, c); }); } },
  crystals(r, c, rim, dk, base, k) { for (let i = 0; i < 24; i++) { const x = i * 32 + r() * 20, w = 9 + r() * 16, h = 30 + r() * 80, l = (r() - .5) * 46; wrap(x, o => { poly([[o - w / 2, base + 50], [o - w / 2 + l, base - h + w], [o + l, base - h], [o + w / 2 + l, base - h + w], [o + w / 2, base + 50]], mix(c, rim, .15 + (i % 3) * .1)); poly([[o - w / 2, base + 50], [o - w / 2 + l, base - h + w], [o + l, base - h], [o, base + 50]], mix(c, rim, .45)); limb(o + l, base - h, o, base + 40, 1, rim); }); } },
  giants(r, c, rim, dk, base, k) { for (let i = 0; i < 4; i++) { const x = 90 + i * 192, s = .8 + r() * .5; wrap(x, o => { ell(o, base + 20, 62 * s | 0, 62 * s | 0, c); ell(o + 4, base - 60 * s, 24 * s | 0, 29 * s | 0, c); limb(o - 48 * s, base - 5, o - 60 * s, base - 85 * s, 17 * s, c, 11 * s); ell(o - 8, base - 74 * s, 12 * s | 0, 9 * s | 0, mix(c, rim, .35)); R(o + 2, base - 63 * s, 7, 3, rim); R(o + 16 * s, base - 63 * s, 6, 3, rim); R(o + 5, base - 47 * s, 13, 5, dk); for (let q = 0; q < 6; q++) poly([[o - 14 + q * 7, base - 38 * s], [o - 8 + q * 7, base - 38 * s], [o - 11 + q * 7, base - 18 * s + (q % 3) * 6]], mix(c, rim, .5)); }); } },
};
function wrap(x, f) { x = rnd(x); f(x); if (x > TW - 160) f(x - TW); if (x < 100) f(x + TW); }
let BG = null;
function makeBG(ci, W, H, gl) {
  // mesmas cores do círculo, afundadas na sombra; personagens e brilhos ficam com a cor cheia
  const C0 = CIRCLES[ci], K = '#05020a', C = { ...C0, sky: C0.sky.map((c, i) => mix(c, K, [.82, .74, .62, .5, .4][i])), far: mix(C0.far, K, .62), mid: mix(C0.mid, K, .7), rim: mix(C0.rim, K, .42), gr: C0.gr.map((c, i) => mix(c, K, [.45, .6, .62, .66][i])) }, moon = mix(C0.sky[4], '#ff3020', .35), r = rng(ci * 991 + 7), b = {};
  // céu com dithering
  const [s, sx] = mkc(W, H), im = sx.createImageData(W, H), cs = C.sky.map(hex), n = cs.length - 1, hz = gl + 6;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = clamp(y / hz, 0, 1) * n * 3, th = (BAY[(y & 3) * 4 + (x & 3)] + .5) / 16, q = Math.min(n * 3, Math.floor(v) + (v % 1 > th ? 1 : 0)) / 3, i = Math.min(n - 1, q | 0), f = q - i, o = (y * W + x) * 4; for (let k = 0; k < 3; k++) im.data[o + k] = lerp(cs[i][k], cs[i + 1][k], f); im.data[o + 3] = 255; }
  sx.putImageData(im, 0, 0); g = sx;
  const mx = W * (.3 + r() * .42), my = gl * .36, mr = 26 + r() * 16 | 0;
  sx.globalAlpha = .12; ell(mx, my, mr + 18, mr + 18, moon); ell(mx, my, mr + 8, mr + 8, moon); sx.globalAlpha = 1; ell(mx, my, mr, mr, moon); ell(mx - mr * .2, my - mr * .2, mr * .75 | 0, mr * .75 | 0, mix(moon, '#ffffff', .3)); for (let i = 0; i < 7; i++) { const a = r() * 7, q = r() * mr * .7; ell(mx + Math.cos(a) * q, my + Math.sin(a) * q, 2 + r() * 4 | 0, 2 + r() * 3 | 0, mix(moon, K, .28)); }
  if (ci === 6 || ci === 5) ell(mx + 9, my - 5, mr - 5, mr - 5, C.sky[1]); // eclipse
  for (let i = 0; i < 26; i++) { const y = r() * gl * .8, w = 24 + r() * 90; sx.globalAlpha = .3; const col = C.sky[clamp(rnd(y / gl * 4 + (r() < .5 ? 1 : -1)), 0, 4)], x = r() * W - 30; R(x, y, w | 0, 2, col); R(x + 9, y - 2, w * .6 | 0, 2, col); R(x + 16, y + 2, w * .5 | 0, 1, col); } sx.globalAlpha = 1;
  if (ci < 1 || ci > 6) for (let i = 0; i < 60; i++) R(r() * W, r() * gl * .5, 1, 1, r() < .3 ? '#fff' : C.rim);
  for (let i = 0; i < 34; i++) { const x = r() * W, y = r() * gl * .34 - 8, w = 40 + r() * 90; sx.globalAlpha = .5; ell(x, y, w | 0, 5 + r() * 9 | 0, mix(C.sky[0], K, .5)); } sx.globalAlpha = 1;
  b.sky = s;
  const layer = (m, c, base, k) => { const [cv, x] = mkc(TW, H); g = x; MOTIF[m](r, c, C.rim, mix(c, '#080418', .45), base, k); x.globalCompositeOperation = 'source-atop'; for (let y = 0; y < 60; y++) { const a = y / 60; for (let q = 0; q < TW; q += 1) if (a * .8 > (BAY[(y & 3) * 4 + (q & 3)] + .5) / 16) R(q, base - 40 + y, 1, 1, mix(c, C.sky[3], .4)); } x.globalCompositeOperation = 'source-over'; return cv; };
  b.far = layer(C.fm, C.far, gl - 14, .98); b.mid = layer(C.mm, C.mid, gl - 2, .78);
  // chão
  const [gc, gx] = mkc(TW, 240); g = gx; const G = C.gr, F0 = mix(G[1], G[2], .55), F1 = mix(G[2], G[3], .25), edge = 128;
  for (let y = 0; y < edge; y++) { const v = y / edge; for (let x = 0; x < TW; x++) R(x, 6 + y, 1, 1, v * 1.1 > (BAY[(y & 3) * 4 + (x & 3)] + .5) / 16 ? F1 : F0); }
  const seam = mix(F1, G[3], .45), lit = mix(F0, G[1], .4); let yy = 12, rh = 9;
  while (yy < edge) { for (let x = -rh * 2 * r(); x < TW;) { const w = rh * (2.4 + r() * 2.2) | 0; for (let q = 3; q < w - 2; q++) if (r() < .72) R(x + q, yy, 1, 1, seam); limb(x, yy, x - rh * .3, yy + rh, 1, seam); if (r() < .3) R(x + 4, yy + 2, w * .5 | 0, 1, lit); if (r() < .16) limb(x + w * .4, yy + 2, x + w * .6, yy + rh - 3, 1, seam); x += w; } yy += rh; rh *= 1.28; }
  for (let i = 0; i < 30; i++) { const x = 20 + r() * (TW - 40), y = 18 + r() * (edge - 26), s = 10 + r() * 26; gx.globalAlpha = .3; ell(x, y, s | 0, s * .24 | 0, i & 1 ? G[1] : G[3]); gx.globalAlpha = 1; }
  for (let i = 0; i < 230; i++) { const x = r() * TW, y = 12 + r() * (edge - 14), k = .6 + y / edge, c = [G[0], G[1], mix(G[1], G[2], .5)][r() * 3 | 0]; if (r() < .72) { for (let q = -2; q < 3; q++) limb(x + q, y, x + q * 1.9, y - (3 + r() * 4) * k, 1, c); } else { R(x, y, 4 * k, 2, G[1]); R(x, y, 3 * k, 1, G[0]); R(x, y + 2, 4 * k, 1, G[3]); } }
  R(0, 4, TW, 4, G[1]); for (let x = 0; x < TW; x += 2) { const h = 2 + r() * 6; R(x, 6 - h, 2, h, r() < .3 ? G[0] : G[1]); if (r() < .35) R(x, 8, 2, 1 + r() * 4, G[1]); }
  R(0, edge + 4, TW, 110, G[3]); R(0, edge + 3, TW, 3, G[0]); R(0, edge + 6, TW, 3, G[1]); for (let x = 0; x < TW; x += 3) R(x, edge + 8, 3, 1 + r() * 5, G[1]);
  b.ground = gc; b.stone = [mix(G[0], G[1], .55), mix(G[2], G[3], .2), mix(G[3], K, .35)]; b.ob = makeOb(ci, r); return b;
}

/* ---------- mapa visto de cima: chão orgânico, mata em volta e obstáculos ---------- */
const OBK = [['tree', 'bush'], ['spire', 'tree'], ['tree', 'bush'], ['gold', 'column'], ['tree', 'bush'], ['tomb', 'column'], ['tree', 'column'], ['column', 'crystal'], ['crystal', 'rock']];
const OBD = {
  tree(r, c, l, d) { ell(48, 111, 13, 5, d); for (const q of [-1, 1]) limb(48, 104, 48 + q * 13, 113, 5, c, 2); const br = (x, y, a, n, w) => { if (n < 6) return; const X = x + Math.cos(a) * n, Y = y + Math.sin(a) * n; limb(x, y, X, Y, w, c, w * .7); if (w > 2) limb(x - w / 2 + 1, y, X - w / 3, Y, 1, l); const m = r() < .5 ? 3 : 2; for (let i = 0; i < m; i++) br(X, Y, a + (i - (m - 1) / 2) * .85 + (r() - .5) * .4, n * (.62 + r() * .14), w * .66); }; br(48, 110, -PI / 2 + (r() - .5) * .25, 33 + r() * 9, 11); },
  bush(r, c, l, d) { for (let i = 0; i < 4; i++) { const y = 104 - i * 17, w = 25 - i * 5; poly([[48 - w, y], [48, y - 30], [48 + w, y]], i & 1 ? mix(c, d, .25) : c); for (let q = 0; q < 6; q++) R(48 - w + 3 + q * w / 3, y - 2 - r() * 4, 3, 5, i & 1 ? mix(c, d, .25) : c); limb(48 - w + 3, y - 2, 47, y - 28, 2, l); } R(45, 103, 6, 10, d); },
  spire(r, c, l, d) { const h = 62 + r() * 24; ell(48, 110, 17, 6, d); poly([[34, 110], [38, 110 - h * .6], [48, 110 - h - 18], [58, 110 - h * .6], [62, 110]], c); poly([[34, 110], [38, 110 - h * .6], [48, 110 - h - 18], [46, 110]], mix(c, l, .3)); limb(38, 110 - h * .6, 48, 110 - h - 18, 1, l); R(45, 78, 6, 13, d); R(46, 80, 4, 10, l); },
  column(r, c, l, d) { const h = 44 + r() * 40 | 0; ell(48, 109, 18, 7, c); ell(48, 106, 15, 5, mix(c, l, .4)); R(38, 106 - h, 20, h, c); for (let q = 3; q < 20; q += 5) R(38 + q, 106 - h, 1, h, d); R(38, 106 - h, 3, h, mix(c, l, .5)); if (r() < .5) poly([[38, 107 - h], [42, 96 - h], [49, 103 - h], [58, 107 - h]], c); else { R(33, 100 - h, 30, 7, c); poly([[33, 100 - h], [38, 95 - h], [58, 95 - h], [63, 100 - h]], mix(c, l, .5)); } },
  tomb(r, c, l, d) { R(26, 88, 44, 22, c); poly([[24, 88], [29, 74], [67, 74], [72, 88]], mix(c, l, .45)); R(24, 87, 48, 4, l); R(45, 94, 4, 13, d); R(41, 97, 12, 3, d); for (let q = 0; q < 6; q++) poly([[30 + q * 6, 82], [32 + q * 6, 62 - r() * 16], [37 + q * 6, 82]], q & 1 ? '#ff6a1c' : '#ffc040'); },
  crystal(r, c, l, d) { ell(48, 110, 19, 6, d); for (const [x, h, w] of [[36, 34, 12], [60, 40, 13], [48, 66 + r() * 20, 18]]) { const t = (x - 48) * .5; poly([[x - w / 2, 110], [x - w / 2 + t, 110 - h + w], [x + t, 110 - h], [x + w / 2 + t, 110 - h + w], [x + w / 2, 110]], c); poly([[x - w / 2, 110], [x - w / 2 + t, 110 - h + w], [x + t, 110 - h], [x, 110]], mix(c, l, .55)); limb(x + t, 110 - h, x, 108, 1, l); } },
  rock(r, c, l, d) { poly([[24, 111], [28, 92], [42, 80], [60, 84], [72, 98], [74, 111]], c); poly([[28, 92], [42, 80], [60, 84], [50, 94]], mix(c, l, .5)); limb(50, 94, 54, 110, 1, d); },
  gold(r, c, l, d) { ell(48, 104, 28, 12, '#8c5418'); ell(48, 98, 21, 14, '#c07c20'); for (let i = 0; i < 90; i++) { const a = r() * 7, q = Math.sqrt(r()); R(48 + Math.cos(a) * q * 24, 100 + Math.sin(a) * q * 13, 3, 1, ['#ffe070', '#ffb030', '#fff8c0', '#8c5418'][i & 3]); } },
};
function makeOb(ci, r) {
  const G = CIRCLES[ci].gr, K = '#05020a', c = mix(mix(G[2], G[3], .3), K, .3), l = mix(G[1], G[0], .3), d = mix(G[3], K, .6), o = g, out = [];
  for (let i = 0; i < 6; i++) { const [a, x] = mkc(96, 120), [s, y] = mkc(96, 120), [f, z] = mkc(96, 120); g = x; OBD[OBK[ci][i > 3 ? 1 : 0]](r, c, l, d); y.drawImage(a, 0, 0); y.globalCompositeOperation = 'source-in'; y.fillStyle = '#0a0412'; y.fillRect(0, 0, 96, 120); for (const [u, v] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) z.drawImage(s, u, v); z.drawImage(a, 0, 0); out.push(f); }
  g = o; return out;
}
const RX = 60, RY = 110; // folga da imagem da sala em volta da área onde se anda
function makeRoom(q) {
  const r = rng(q.off + 11), G = CIRCLES[ci].gr, K = '#05020a', w = q.w + RX * 2, h = RY + ZM + 90, [cv, x] = mkc(w, h), nw = w >> 1, nh = h >> 1, im = x.createImageData(w, h), px = new Uint32Array(im.data.buffer), old = g;
  const lat = Array.from({ length: 4096 }, r), ns = (a, b) => { const i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), L0 = (m, n) => lat[(m & 63) + (n & 63) * 64]; return lerp(lerp(L0(i, j), L0(i + 1, j), s), lerp(L0(i, j + 1), L0(i + 1, j + 1), s), t); };
  const pk = c => { const [a, b, d] = hex(c); return (255 << 24 | d << 16 | b << 8 | a) >>> 0; }, S = (c, k) => mix(c, K, k), gb = mix(G[1], G[2], .55), db = mix(mix(G[3], '#7a4632', .55), K, .12), sb0 = mix(mix(G[2], '#6c6880', .55), K, .1);
  const P0 = { g: [gb, mix(gb, G[1], .35), mix(gb, G[2], .5)].map(c => pk(S(c, .3))), d: [db, mix(db, '#d09060', .14), mix(db, K, .2)].map(pk), s: [sb0, mix(sb0, '#ffffff', .09), mix(sb0, K, .16)].map(pk), f: [S(G[3], .3), S(G[3], .45), S(mix(G[2], G[3], .6), .35)].map(pk) }, eD = pk(S(db, .5)), eG = pk(S(mix(G[1], G[0], .35), .25)), eS = pk(S(sb0, .55)), eF = pk(S(G[3], .75)), bl = ['#6c0a1e', '#8c1026', '#500616', '#2c0410', '#b41c34'].map(pk);
  const cx0 = q.w / 2, plaza = q.type !== 'fight', cls = new Uint8Array(nw * nh); // 0 grama, 1 terra, 2 pedra, 3 mata
  const seg = (a, b, x0, y0, x1, y1) => { const dx = x1 - x0, dy = y1 - y0, t = clamp(((a - x0) * dx + (b - y0) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(a - x0 - dx * t, b - y0 - dy * t); }, ways = Object.keys(q.d).map(k => ({ n: [cx0, -80], s: [cx0, ZM + 90], e: [q.w + 60, MID], w: [-60, MID] })[k]);
  for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) {
    const X = i * 2 - RX, Y = j * 2 - RY, n = ns(X / 74, Y / 56), m = ns(X / 17 + 9, Y / 15 + 5), way = Math.min(...ways.map(v => seg(X, Y, cx0, MID, v[0], v[1]))), rim = Math.min(X + 6, q.w + 6 - X, Y + 6, ZM + 18 - Y) + (m - .5) * 26;
    let c = 0; if (way < 23 + (m - .5) * 20) c = 1; else if (rim < 0) c = 3; else if (n + (m - .5) * .24 > .66) c = 1; if (plaza && Math.abs(X - cx0) < 118 + (m > .72 ? -14 : 0) && Math.abs(Y - MID) < 62 + (m > .7 ? -10 : 0)) c = 2; { const d = Math.abs(X - rivX(q, Y)) - q.riv.w - (m - .5) * 9; if (d < 0) c = 4; else if (d < 7 && c !== 2) c = 1; } cls[i + j * nw] = c;
  }
  for (let j = 0; j < nh; j++) for (let i = 0; i < nw; i++) {
    const c = cls[i + j * nw]; const up = j ? cls[i + (j - 1) * nw] : c, dn = j < nh - 1 ? cls[i + (j + 1) * nw] : c, lf = i ? cls[i - 1 + j * nw] : c, X = i * 2, Y = j * 2, v = r(), tone = ns(X / 40, Y / 30); let k;
    if (c === 4) k = up !== 4 || lf !== 4 ? bl[3] : dn !== 4 || i < nw - 1 && cls[i + 1 + j * nw] !== 4 ? bl[4] : bl[tone > .58 && (i + j & 1) ? 1 : v < .04 ? 1 : tone < .36 && (i + j & 1) || cls[i - 2 + j * nw] !== 4 ? 2 : 0]; else if (c === 0) k = up === 3 || lf === 3 ? eF : dn && dn !== 3 ? eG : P0.g[tone > .6 && (i + j & 1) ? 1 : v < .05 ? 1 : v < .11 || tone < .3 && (i + j & 1) ? 2 : 0]; else if (c === 1) k = up !== 1 || lf !== 1 ? eD : P0.d[v < .06 ? 1 : v < .14 || tone < .35 && (i + j & 1) ? 2 : 0];
    else if (c === 2) { const row = j >> 3, sx = (i + (row & 1) * 6) % 12; k = up !== 2 || lf !== 2 || dn !== 2 ? eS : (j & 7) === 0 || sx === 0 ? eS : (j & 7) === 1 || sx === 1 ? P0.s[1] : P0.s[v < .1 || lat[(row * 7 + ((i + (row & 1) * 6) / 12 | 0) * 3) & 4095] < .3 ? 2 : 0]; } else k = P0.f[v < .12 ? 1 : v < .2 ? 2 : 0];
    const o = X + Y * w; px[o] = px[o + 1] = px[o + w] = px[o + w + 1] = k;
  }
  x.putImageData(im, 0, 0); g = x; const at = (X, Y) => cls[(X >> 1) + (Y >> 1) * nw], tf = [S(G[0], .25), S(G[1], .15), S(mix(G[0], G[1], .5), .2)], fl = [CIRCLES[ci].acc, '#c02840', '#e8dcc8'];
  for (let i = 0; i < w * h / 900; i++) { const X = r() * w | 0, Y = r() * h | 0, c = at(X, Y), k = tf[i % 3]; if (c === 0) { if (r() < .72) for (let u = -1; u < 2; u++) limb(X + u, Y, X + u * 2.4, Y - 3 - r() * 4, 1, k); else if (r() < .5) { R(X, Y - 3, 1, 4, tf[1]); R(X - 1, Y - 5, 3, 3, fl[i % 3]); R(X, Y - 4, 1, 1, '#fff8d0'); } else { R(X, Y, 4, 2, sb0); R(X, Y, 3, 1, mix(sb0, '#ffffff', .25)); } } else if (c === 1 && r() < .4) { R(X, Y, 4, 3, S(db, .45)); R(X, Y, 3, 2, mix(db, '#ffffff', .2)); } else if (c === 2 && r() < .2) { limb(X, Y, X + 6, Y + 5, 1, S(sb0, .6)); limb(X + 6, Y + 5, X + 4, Y + 10, 1, S(sb0, .6)); } }
  // ponte de tábuas sobre o rio de sangue
  { const bw = q.riv.w + 16, bx0 = Math.round(rivX(q, MID) + RX - bw), by = MID + RY, wd = [mix('#7a5038', K, .2), mix('#7a5038', K, .32), mix('#8c6040', K, .18)]; x.globalAlpha = .5; R(bx0 + 4, by + BRID - 2, bw * 2 - 8, 8, K); x.globalAlpha = 1;
    for (let X = 0; X < bw * 2; X += 9) { const u = r() * 3 | 0, t = r() * 4 | 0; R(bx0 + X, by - BRID + t, 9, BRID * 2 - t, '#1c0c10'); R(bx0 + X, by - BRID + t, 8, BRID * 2 - 3 - t, wd[u]); R(bx0 + X, by - BRID + t, 8, 1, mix(wd[u], '#ffffff', .25)); R(bx0 + X + 3, by - BRID + 8 + r() * 30, 1, 9, mix(wd[u], K, .4)); R(bx0 + X + 3, by - BRID + 5, 2, 2, '#1c0c10'); R(bx0 + X + 3, by + BRID - 9, 2, 2, '#1c0c10'); if (r() < .22) R(bx0 + X, by - 14 + r() * 26, 7, 4, '#5c0a1c'); }
    for (const s of [0, bw * 2 - 5]) for (const y of [-BRID - 9, BRID - 12]) { R(bx0 + s, by + y, 6, 14, '#1c0c10'); R(bx0 + s + 1, by + y + 1, 4, 11, wd[2]); } }
  // mata fechada em volta da sala, com vãos nos portões
  const ob = [], gate = (X, Y) => Math.abs(X - cx0) < 58 && (q.d.n && Y < 20 || q.d.s && Y > ZM) || Math.abs(Y - MID - 8) < 64 && (q.d.w && X < 20 || q.d.e && X > q.w - 20) || q.type === 'boss' && Math.abs(X - q.w * .22) < 50 && Y < 20;
  for (let X = -50; X < q.w + 60; X += 34) { ob.push([X + r() * 16, -42 + r() * 12], [X + 15 + r() * 14, -12 + r() * 8]); ob.push([X + r() * 20, ZM + 88 + r() * 14, 1]); } for (let Y = 8; Y < ZM + 60; Y += 32) for (const s of [0, 1]) ob.push([s ? q.w + 24 + r() * 26 : -24 - r() * 26, Y + r() * 14]);
  ob.sort((a, b) => a[1] - b[1]); for (const [X, Y] of ob) if (!gate(X, Y)) { x.globalAlpha = .45; ell(X + RX, Y + RY, 19, 6, K); x.globalAlpha = 1; x.drawImage(BG.ob[r() * 6 | 0], Math.round(X + RX - 48), Math.round(Y + RY - 111)); }
  g = old; return cv;
}
