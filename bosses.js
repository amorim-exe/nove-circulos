'use strict';
// Chefes dos círculos 1, 4, 5, 6 e 8 (os outros estão em art.js) e a ficha de combate dos nove.
Object.assign(DRAW, {
  charon(t, a, s, e) {
    const up = a < 0 ? -a : 0, d = a > 0 ? a : 0, b = Math.sin(t * .05) * 3 - 6, c = '#2c4a8c', c1 = '#5c90d8', c2 = '#182858', L = d * 8 - up * 4;
    poly([[-46, -14 + b], [-38, b + 2], [34, b + 2], [48, -20 + b], [36, -12 + b], [-34, -10 + b]], '#7a4a34'); poly([[-44, -13 + b], [-34, -9 + b], [36, -11 + b], [46, -18 + b], [35, -7 + b], [-36, -5 + b]], '#c08050'); for (let i = 0; i < 6; i++) R(-32 + i * 11, -3 + b, 8, 1, '#4c2838'); ell(46, -23 + b, 4, 5, '#f0e8d0'); R(47, -24 + b, 2, 2, '#60ffe0');
    for (let i = 0; i < 7; i++) R(-40 + i * 13 + Math.sin(t * .1 + i) * 4, 1 + b, 9, 2, '#80ffe8');
    limb2(L - 13, -60 + b, L + 2, -42 + b - up * 24, 13, 13, 1, 7, c2);
    poly([[L - 16, -66 + b], [L + 13, -66 + b], [18, -10 + b], [-24, -10 + b]], c); poly([[L + 3, -64 + b], [L + 13, -64 + b], [17, -11 + b], [8, -11 + b]], c1); for (let i = 0; i < 4; i++) limb(L - 8 + i * 4, -56 + b, -16 + i * 8, -12 + b, 1, c2);
    poly([[L - 14, -64 + b], [L - 13, -82 + b], [L, -96 + b], [L + 15, -84 + b], [L + 14, -64 + b]], c); poly([[L - 9, -82 + b], [L, -94 + b], [L + 6, -89 + b]], c1); ell(L + 4, -76 + b, 8, 10, '#0c1030');
    ell(L + 6, -76 + b, 6, 8, '#d8e0d0'); R(L + 3, -79 + b, 4, 4, '#200820'); R(L + 9, -79 + b, 3, 4, '#200820'); R(L + 4, -78 + b, 2, 2, '#ff8030'); R(L + 9, -78 + b, 2, 2, '#ff8030'); poly([[L, -71 + b], [L + 12, -71 + b], [L + 8, -48 + b], [L + 3, -54 + b]], '#f0f8ff'); R(L + 4, -71 + b, 6, 1 + rnd(up * 3), '#301030');
    const r = lerp(-100 - up * 70, 25, d) * D2R, hx = L + 16 - up * 8 + d * 8, hy = -44 + b - up * 20, C = Math.cos(r), S = Math.sin(r); limb(hx - C * 34, hy - S * 34, hx + C * 48, hy + S * 48, 4, '#6c4030'); limb(hx - C * 34, hy - S * 34, hx + C * 48, hy + S * 48, 1, '#d09060'); poly([[hx + C * 42 - S * 6, hy + S * 42 + C * 6], [hx + C * 70 - S * 8, hy + S * 70 + C * 8], [hx + C * 74, hy + S * 74], [hx + C * 70 + S * 8, hy + S * 70 - C * 8], [hx + C * 42 + S * 6, hy + S * 42 - C * 6]], '#80ffe8');
    limb2(L + 11, -60 + b, hx, hy, 14, 14, -1, 8, c, c1); ell(hx, hy, 4, 4, '#d8e0d0');
  },
  plutus(t, a, s, e) {
    const up = a < 0 ? -a : 0, d = a > 0 ? a : 0, b = Math.sin(t * .06) * 1.5, c = '#c87820', c1 = '#ffc850', c2 = '#70341c', L = -up * 6 + d * 10, w = Math.sin(t * .08) * 4;
    ell(-26, -46, 18, 20, '#7a4838'); ell(-28, -50, 13, 13, '#a86848'); for (let i = 0; i < 9; i++) R(-38 + i * 3, -67 - (i * 7 % 5), 4, 3, i & 1 ? '#fff0a0' : '#ffc030');
    limb2(-12, -24, -14 - w, -3, 12, 12, -1, 14, c2); limb2(12, -24, 14 + w, -3, 12, 12, -1, 15, c); R(5 + w, -5, 18, 5, '#5a1c3c'); R(-24 - w, -5, 16, 5, '#401430');
    limb2(L - 20, -62, L - 20 + d * 36, -40 - up * 44, 18, 18, 1, 12, c2);
    ell(L * .5, -42 + b, 30, 26, '#a01850'); ell(L * .5 + 6, -44 + b, 22, 20, '#e03060'); ell(L * .5 + 10, -38 + b, 18, 16, c); ell(L * .5 + 13, -43 + b, 12, 8, c1); R(L * .5 - 24, -28 + b, 50, 5, '#ffd050'); for (let i = 0; i < 6; i++) ell(L * .5 - 18 + i * 8, -26 + b, 3, 3, i & 1 ? '#40e0c0' : '#ff4060');
    ell(L + 2, -66 + b, 20, 8, '#fff0d0'); for (let i = 0; i < 6; i++) R(L - 14 + i * 6, -67 + b + (i & 1) * 3, 2, 3, '#301030');
    const x = L + 8, y = -80 + b; ell(x, y, 12, 11, c); poly([[x + 4, y - 4], [x + 27, y + 1], [x + 26, y + 6], [x + 2, y + 8]], c1); R(x + 24, y, 4, 4, '#301028'); poly([[x + 3, y + 7], [x + 23, y + 8 + up * 6], [x + 4, y + 13 + up * 4]], c); for (let i = 0; i < 5; i++) R(x + 8 + i * 3, y + 6, 2, 3, i === 2 ? '#40e0ff' : '#fff'); R(x + 5, y - 5, 5, 3, '#ffff60'); R(x + 8, y - 5, 1, 3, '#300010'); poly([[x - 10, y - 5], [x - 13, y - 20], [x - 2, y - 9]], c); poly([[x - 1, y - 9], [x + 3, y - 21], [x + 7, y - 7]], c);
    R(x - 9, y - 15, 18, 5, '#ffd050'); for (let i = 0; i < 4; i++) { R(x - 9 + i * 5, y - 20, 3, 5, '#ffe880'); R(x - 8 + i * 5, y - 13, 2, 2, '#ff3060'); }
    const hx = L + 34 - up * 24 + d * 10, hy = -44 - up * 48 + d * 24; limb2(L + 20, -62, hx, hy, 18, 18, -1, 13, c, c1, 12); ell(hx, hy, 9, 8, c); for (let i = 0; i < 3; i++) R(hx - 5 + i * 4, hy + 2, 3, 3, ['#40e0c0', '#ff4060', '#80a0ff'][i]); R(hx - 10, hy - 9, 14, 4, '#ffe880');
  },
  phlegyas(t, a, s, e) {
    const up = a < 0 ? -a : 0, d = a > 0 ? a : 0, b = Math.sin(t * .07) * 2, L = -up * 7 + d * 14, w = Math.sin(t * .1) * 6, c = '#1c7078', c1 = '#50d0b0', c2 = '#103848', F = i => Math.sin(t * .3 + i * 1.9);
    limb2(-8, -32, -12 - w, -4, 16, 15, -1, 12, c2); limb2(8, -32, 12 + w, -4, 16, 15, -1, 13, c, c1); R(5 + w, -6, 17, 6, '#a04828'); R(-20 - w, -6, 15, 6, '#682c28');
    limb2(L - 18, -68, L - 24 + d * 20, -44 - up * 20, 16, 16, 1, 11, c2); poly([[L - 25, -76 + b], [L + 23, -76 + b], [14, -34], [-14, -34]], c); poly([[L, -73 + b], [L + 20, -73 + b], [12, -48], [1, -48]], c1); poly([[L + 2, -70 + b], [L + 17, -70 + b], [11, -51], [2, -51]], c);
    for (const [i, x, y] of [[0, -14, -64], [1, -8, -52], [2, 2, -60], [3, 6, -44], [4, -4, -42]]) limb(L * .6 + x, y + b, L * .6 + x + 6, y + b + 7, 2, i & 1 ? '#ffd050' : '#ff7030');
    poly([[-15, -38], [15, -38], [18, -18], [4, -24], [-6, -14], [-17, -20]], '#803828'); R(-15, -40, 31, 4, '#ffb040'); for (const q of [-1, 1]) { ell(L + q * 20, -76 + b, 9, 7, '#a04828'); for (let i = -1; i < 2; i++) poly([[L + q * 20 + i * 5 - 2, -80 + b], [L + q * 21 + i * 6, -92 + b], [L + q * 20 + i * 5 + 3, -80 + b]], '#ffe0a0'); }
    const x = L + 5, y = -88 + b; for (let i = 0; i < 7; i++) { const u = x - 11 + i * 3.5; poly([[u - 4, y - 4], [u - 3 + F(i) * 3, y - 24 - (i % 3) * 6 + F(i + 3) * 4], [u + 5, y - 4]], i & 1 ? '#ffb030' : '#ff5020'); } for (let i = 0; i < 4; i++) poly([[x - 7 + i * 4, y - 6], [x - 5 + i * 4 + F(i), y - 17], [x - 2 + i * 4, y - 6]], '#fff0a0');
    ell(x, y, 10, 11, c); R(x + 1, y - 4, 4, 3, '#ffff60'); R(x + 7, y - 4, 3, 3, '#ffff60'); limb(x - 1, y - 7, x + 5, y - 5, 2, c2); R(x + 1, y + 4, 8, 3 + rnd(up * 3), '#ff7030'); for (let i = 0; i < 3; i++) R(x + 2 + i * 3, y + 4, 1, 2, '#fff');
    const r = lerp(-70 - up * 110, 40, d) * D2R, hx = L + 26 - up * 24 + d * 10, hy = -52 - up * 36 + d * 16, C = Math.cos(r), S = Math.sin(r); for (let i = 0; i < 12; i++) { const u = 12 + i * 5; ell(hx + C * u - S * F(i) * 2, hy + S * u + C * F(i) * 2, 6 - (i >> 2), 6 - (i >> 2), i & 1 ? '#ff5020' : '#ff9030'); } limb(hx, hy, hx + C * 66, hy + S * 66, 5, '#ffd860', 1); limb(hx, hy, hx + C * 60, hy + S * 60, 2, '#fff', 1); limb(hx - S * 9, hy + C * 9, hx + S * 9, hy - C * 9, 4, '#a04828');
    limb2(L + 18, -68, hx, hy, 17, 17, -1, 12, c, c1, 10); ell(hx, hy, 6, 6, c1);
  },
  medusa(t, a, s, e) {
    const up = a < 0 ? -a : 0, d = a > 0 ? a : 0, c = '#38a868', c1 = '#a0f080', c2 = '#186050', L = -up * 5 + d * 10, b = Math.sin(t * .06) * 2, gz = e && e.atk === 'gaze';
    let px = 0, py = -34; for (let i = 0; i < 26; i++) { const k = i / 26, x = i < 6 ? -i * 1.5 : -8 - (i - 6) * 2.6 + Math.sin(i * .5 + t * .06) * 5, y = i < 6 ? -34 + i * 4.6 : -8 + Math.sin(i * .9) * 2; limb(px, py, x, y, 21 - k * 18, i & 1 ? c : '#48c078'); limb(x - 2, y + 4 - k * 4, x + 6 - k * 5, y + 5 - k * 5, 2, '#f0e890'); px = x; py = y; } R(px - 5, py - 4, 6, 4, '#ffd050');
    ell(8, -7, 18, 7, c); ell(10, -9, 14, 4, c1);
    limb2(L - 11, -62, L - 20, -46 - up * 26, 13, 13, 1, 6, c2); poly([[L - 14, -68 + b], [L + 13, -68 + b], [9, -36], [-9, -36]], c); poly([[L - 13, -66 + b], [L + 13, -66 + b], [10, -46], [-10, -46]], '#a82868'); poly([[L + 2, -65 + b], [L + 12, -65 + b], [9, -48], [3, -48]], '#f05090'); R(-11, -47, 22, 3, '#ffd050'); poly([[-10, -38], [11, -38], [15, -24], [3, -28], [-6, -20]], '#a82868'); R(L - 9, -70 + b, 18, 4, '#ffd050');
    const x = L + 4, y = -82 + b; for (let i = 0; i < 9; i++) { const q = -PI * .95 + i * .27; let u = x - 2 + Math.cos(q) * 7, v = y + Math.sin(q) * 7; for (let j = 1; j < 7; j++) { const X = x - 2 + Math.cos(q + Math.sin(t * .09 + i + j * .6) * .16) * (7 + j * 3.2), Y = y + Math.sin(q + Math.sin(t * .09 + i * 1.3 + j * .6) * .2) * (7 + j * 3.2); limb(u, v, X, Y, 3, i & 1 ? '#60d868' : '#289060'); u = X; v = Y; } ell(u, v, 3, 2, i & 1 ? '#a0f080' : '#50c070'); R(u, v - 1, 1, 1, '#ff3050'); }
    ell(x, y, 8, 10, '#c0e8a0'); ell(x + 1, y - 3, 6, 5, '#e8ffc8'); const ey = gz && a ? '#fff' : '#ff3060'; R(x, y - 3, 4, 3, ey); R(x + 5, y - 3, 3, 3, ey); R(x + 1, y + 4, 6, 1 + rnd(up * 3), '#902050'); R(x + 2, y + 5, 1, 3, '#fff'); R(x + 5, y + 5, 1, 3, '#fff');
    const hx = L + 22 - up * 12 + d * 12, hy = -48 - up * 28; limb2(L + 11, -62, hx, hy, 13, 13, -1, 7, c, c1, 5); for (let i = -1; i < 2; i++) limb(hx, hy, hx + 6, hy + i * 4, 1, '#fff0a0');
  },
  geryon(t, a, s, e) {
    const up = a < 0 ? -a : 0, d = a > 0 ? a : 0, b = Math.sin(t * .07) * 4 - 6, f = Math.sin(t * .14), c = '#6040d0', c1 = '#b088ff', c2 = '#301c80', L = d * 14 - up * 6;
    const wg = (k, C) => { poly([[k, -48 + b], [-18 + k, -86 + b - f * 14], [-58 + k, -92 + b - f * 20], [-44 + k, -70 + b - f * 8], [-50 + k, -56 + b - f * 5], [-30 + k, -54 + b], [-24 + k, -40 + b]], C); limb(k, -48 + b, -18 + k, -86 + b - f * 14, 4, c1); limb(-18 + k, -86 + b - f * 14, -58 + k, -92 + b - f * 20, 3, c1, 1); limb(-18 + k, -86 + b - f * 14, -44 + k, -70 + b - f * 8, 1, c1); limb(-18 + k, -86 + b - f * 14, -30 + k, -54 + b, 1, c1); }; wg(14, '#8c2890');
    let px = -20, py = -36 + b; for (let i = 0; i < 18; i++) { const k = i / 18, x = -22 - i * 2.4 + (i > 9 ? (i - 9) * 5 * (.4 + d) : 0), y = -34 + b - (i > 6 ? (i - 6) * 5 : 0) + Math.sin(t * .1 + i * .4) * 2; limb(px, py, x, y, 15 - k * 10, i & 1 ? c : '#30b8d8'); px = x; py = y; } poly([[px - 4, py + 2], [px + 4, py - 10], [px + 17, py - 5], [px + 6, py + 3]], '#ff50a0'); limb(px + 13, py - 6, px + 20, py + 2, 2, '#ffe080', 1);
    for (const [x, k, p] of [[-14, c2, 0], [18, c2, 2], [-8, c, 3], [24, c, 5]]) { const m = Math.sin(t * .15 + p) * 4 + d * 8 * (x > 0); limb2(x, -28 + b, x + m, -9 + b * .3, 11, 11, x < 0 ? 1 : -1, 8, k, null, 6); for (let i = 0; i < 3; i++) limb(x + m + i * 3 - 1, -8 + b * .3, x + m + 3 + i * 3, -2 + b * .3, 2, '#fff0c0'); }
    ell(0, -38 + b, 28, 14, c); ell(6, -34 + b, 22, 9, '#40d0e8'); for (let i = 0; i < 8; i++) { ell(-18 + i * 6, -44 + b + (i & 1) * 5, 3, 3, i % 3 ? '#ff70c0' : '#ffe070'); ell(-18 + i * 6, -44 + b + (i & 1) * 5, 1, 1, c2); } wg(4, '#d040b0');
    limb(18, -44 + b, 30 + L, -60 + b, 15, c, 12); const x = 34 + L, y = -70 + b; ell(x - 5, y, 13, 14, '#f0b040'); ell(x - 6, y - 3, 11, 10, '#ffe080'); ell(x + 1, y + 1, 9, 11, '#f8c8a0'); ell(x + 3, y - 3, 6, 6, '#ffe8c8'); R(x, y - 2, 4, 2, '#3050c0'); R(x + 6, y - 2, 3, 2, '#3050c0'); R(x - 1, y - 5, 5, 1, '#a06030'); R(x + 6, y - 5, 4, 1, '#a06030'); R(x + 5, y, 2, 4, '#d89070'); if (a) { R(x - 2, y + 5, 11, 4 + rnd(up * 5), '#500828'); for (let i = 0; i < 4; i++) R(x - 1 + i * 3, y + 5, 1, 3, '#fff'); } else R(x + 1, y + 6, 6, 1, '#c04050'); R(x - 10, y - 14, 18, 4, '#ffd050'); for (let i = 0; i < 3; i++) R(x - 9 + i * 7, y - 18, 3, 4, '#ffe880');
  },
});
// a: ataques da fase 1; b: ataques somados abaixo de metade da vida
const BOSS = [
  { id: 'charon', n: 'Caronte', t: 'O Barqueiro', hp: 520, w: 24, h: 90, spd: 1, fly: 1, a: ['sweep', 'skulls', 'waves'], b: ['rain'] },
  { id: 'minos', n: 'Minos', t: 'O Juiz dos Mortos', hp: 640, w: 24, h: 94, spd: .8, a: ['slam', 'sweep', 'fan'], b: ['columns', 'leap'] },
  { id: 'cerberus', n: 'Cérbero', t: 'Três Fomes', hp: 740, w: 36, h: 72, spd: 1.2, a: ['charge', 'breath', 'leap'], b: ['summon', 'rain'] },
  { id: 'plutus', n: 'Pluto', t: 'O Lobo de Ouro', hp: 860, w: 30, h: 92, spd: .8, a: ['slam', 'rain', 'coins'], b: ['summon', 'leap'] },
  { id: 'phlegyas', n: 'Flégias', t: 'A Ira do Estige', hp: 960, w: 24, h: 98, spd: 1.5, a: ['sweep', 'leap', 'waves'], b: ['charge', 'breath'] },
  { id: 'medusa', n: 'Medusa', t: 'Não Olhe Para Ela', hp: 1040, w: 22, h: 92, spd: 1.1, a: ['gaze', 'fan', 'sweep'], b: ['columns', 'skulls'] },
  { id: 'minotaur', n: 'Minotauro', t: 'O Rio de Sangue', hp: 1200, w: 26, h: 92, spd: 1.6, a: ['charge', 'slam', 'leap'], b: ['sweep', 'waves'] },
  { id: 'geryon', n: 'Gerião', t: 'O Rosto Honesto', hp: 1300, w: 32, h: 80, spd: 1.7, fly: 1, a: ['blink', 'fan', 'charge'], b: ['skulls', 'rain', 'breath'] },
  { id: 'lucifer', n: 'Lúcifer', t: 'O Primeiro Traidor', hp: 1700, w: 28, h: 116, spd: 1.3, a: ['waves', 'slam', 'skulls', 'leap'], b: ['blink', 'rain', 'breath', 'columns'] },
];
