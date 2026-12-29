'use strict';
// Tudo que aparece na tela durante o jogo: poses, cenas em profundidade e HUD.
function pose() {
  const p = P, br = Math.sin(T * .06), q = { hip: 0, lean: 0, f1: [5, 0], f2: [-5, 0], h1: [9, -18 + br], h2: [5, -13 + br], sa: -72 + br * 2, ss: 1, fury: p.fT > 0, cape: p.cape.map(c => [(c.x - p.x) * p.f, c.y - p.y]) };
  const gr = onG(p), arm = (A, r = 9) => { const c = Math.cos(A * D2R), s = Math.sin(A * D2R); q.sa = A; q.h1 = [q.lean + 5 + c * r, -24 + (q.hip || 0) + s * r]; q.h2 = [q.h1[0] - c * 9, q.h1[1] - s * 9]; };
  if (p.st === 'run' && gr) { const s = p.rt; /* o pé sobe só enquanto avança e fica no chão enquanto recua */ q.f1 = [Math.cos(s) * 10, -Math.max(0, -Math.sin(s)) * 7]; q.f2 = [-Math.cos(s) * 10, -Math.max(0, Math.sin(s)) * 7]; q.hip = -Math.abs(Math.sin(s)) * 1.6; q.lean = 5; q.h1 = [6 + Math.sin(s) * 3, -15]; q.h2 = [-2 + Math.sin(s) * 3, -13]; q.sa = -158; q.ss = -1; }
  else if (!gr && p.st !== 'atk') { q.f1 = [5, p.vy < 0 ? -8 : -3]; q.f2 = [-6, p.vy < 0 ? -2 : -6]; q.lean = 2; q.sa = -110; }
  if (p.st === 'atk' && p.at) { const a = p.at, m = a.m, [h0, h1] = m.h, A0 = m.a[0], A1 = m.a[1]; let k; if (a.t < h0) k = -.12 * (a.t / h0); else k = 1 - (1 - clamp((a.t - h0 + 1) / (h1 - h0 + 1), 0, 1)) ** 2; if (a.n === 'land') { q.hip = 5; k = 1; } q.lean = k < .1 ? -4 : 6; q.ss = m.s || 1; q.f1 = [9 + (k > .1 ? 3 : 0), 0]; q.f2 = [-9, 0]; q.hip = q.hip || 2; if (m.air) { q.f1 = [6, -7]; q.f2 = [-7, -3]; } arm(lerp(A0, A1, k)); }
  if (p.st === 'slam') { q.lean = 4; q.f1 = [2, -9]; q.f2 = [-6, -7]; arm(78, 11); }
  if (p.st === 'dash') { q.lean = 9; q.hip = 4; q.f1 = [11, -2]; q.f2 = [-13, 0]; q.h1 = [2, -14]; q.h2 = [-3, -12]; q.sa = -172; q.ss = -1; }
  if (p.st === 'hurt' || p.st === 'dead') { q.lean = -7; q.f1 = [8, -3]; q.f2 = [-3, 0]; q.h1 = [2, -28]; q.h2 = [-10, -26]; q.sa = -120; }
  if (p.cT > 0) { q.h2 = [15, -27]; q.cross = 1; q.lean = -2; }
  if (p.st === 'exec') { const x = p.ex, D = x.e.boss ? 70 : 34; if (x.k === 'abs') { q.h2 = [14, -30 - Math.min(8, x.t * .4)]; q.cross = 1; q.h1 = [2, -14]; q.sa = -110; } else { const k = clamp((x.t - D + 8) / 6, 0, 1); q.lean = k ? 7 : -5; q.f1 = [10, 0]; q.f2 = [-9, 0]; arm(lerp(-190, 60, k)); } }
  return q;
}
function weather(c, fr) {
  const k = C().wx, n = fr ? 26 : 34, top = mode === 'title', gl2 = top ? gl : H, v0 = top ? 0 : camV * (fr ? 1 : .8); g = cx; for (let i = 0; i < n; i++) { const s = (i * 97.13) % 1000, m = (v, w) => ((v % w) + w) % w; let x, y;
    if (k === 'ember') { x = m(s * 7 + Math.sin(T * .02 + i) * 20 - c * (fr ? 1 : .5), W); y = H - m(s * 3 + v0 + T * (.4 + i % 5 * .15), H); R(x, y, 1 + i % 2, 1 + i % 2, i % 3 ? '#ffb040' : '#ff5030'); }
    else if (k === 'snow') { x = m(s * 7 - T * .5 - c * (fr ? 1 : .5) + Math.sin(T * .02 + i) * 8, W); y = m(s * 3 - v0 + T * (.5 + i % 4 * .2), H); R(x, y, 1 + i % 2, 1 + i % 2, '#ffffff'); }
    else if (k === 'rain') return; // a Gula usa a chuva geral, na cor dela
    else if (k === 'wind') { x = m(s * 7 + T * (4 + i % 4) - c, W + 40) - 40; y = m(s * 3 - v0 + Math.sin(T * .03 + i) * 14, gl2); if (i % 3) R(x, y, 16 + i % 12, 1, '#ffc0e0'); else { R(x, y, 3, 2, '#ff5090'); R(x + 1, y - 1, 2, 1, '#ffb0d0'); } }
    else if (k === 'mist') { x = m(s * 7 + T * (.2 + i % 3 * .1) - c * .6, W + 160) - 160; y = top ? gl - 6 - (i * 13 % 60) : m(i * 47 - v0, H); if (i % 3 === 0) { cx.globalAlpha = .13; R(x, y, 90 + i * 3, 4, '#d0ffff'); R(x + 14, y - 3, 60, 3, '#d0ffff'); cx.globalAlpha = 1; } else if (i % 3 === 1) R(m(s * 5 - c * .5, W), m(s * 2 - v0 - T * .25, gl2), 1, 2, '#c0fff0'); }
    else { x = m(s * 7 - c * .5, W); y = m(s * 3 - v0 - T * .15, gl2); const q = (T + i * 23) % 90; if (q < 16) { const r = q < 8 ? 1 : 2; R(x - r, y, r * 2 + 1, 1, '#fff'); R(x, y - r, 1, r * 2 + 1, C().rim); } } }
}
function arc(f) {
  const m = f.m, k = clamp((f.t + 2) / (f.l - 5), 0, 1), fade = clamp((f.t - f.l + 7) / 7, 0, 1), A = lerp(m.a[0], m.a[1], 1 - (1 - k) ** 2), sp = clamp(Math.abs(A - m.a[0]), 0, m.m ? 300 : 210) * (1 - fade * .5) * Math.sign(m.a[1] - m.a[0]), B = A - sp, r = m.big ? 58 : 48, X = P.x + f.f * 6, Y = P.y - 23, o = [], i = [], i2 = [], n = 18; g = cx;
  for (let j = 0; j <= n; j++) { const q = j / n, a = lerp(B, A, q) * D2R, th = (m.big ? 26 : 18) * q * (1 - fade); const pt = u => [X + Math.cos(a) * u * f.f, Y + Math.sin(a) * u * .88]; o.push(pt(r)); i.push(pt(r - th)); i2.push(pt(r - th * .45)); }
  const c = P.fT > 0 ? ['#ff5020', '#ffe080'] : [C().acc, '#ffffff']; for (let j = 0; j < n; j++) { poly([o[j], o[j + 1], i[j + 1], i[j]], c[0]); poly([o[j], o[j + 1], i2[j + 1], i2[j]], c[1]); }
}
let shY = 0; const vy = () => Math.round(camV) + shY;
// correnteza: riscos claros e coágulos que descem o rio
function river(c) {
  const q = L.room, w = q.riv.w, sp = ZM + 60, y0 = GY - vy(); g = cx; if (rivX(q, MID) + 90 < c || rivX(q, MID) - 90 > c + W) return;
  for (let i = 0; i < 64; i++) { const u = (i * .618) % 1 * 2 - 1, z = (i * 83.7 + T * (.5 + (1 - u * u) * .55) * (calm ? .4 : 1)) % sp - 24, y = z + y0; if (Math.abs(z - MID) < BRID + 7 || y < -8 || y > H) continue; const x = rivX(q, z) - c + u * (w - 8);
    if (i % 7 === 0) { R(x - 2, y, 5, 3, '#3c0512'); R(x - 1, y, 3, 1, '#b41c34'); } else { R(x, y, i % 3 ? 1 : 2, 5 + i % 6, i % 3 ? '#d83450' : '#ff6a7c'); if (i % 4 === 0) R(rivX(q, z + 5) - c + u * (w - 8), y + 5, 1, 3, '#a81830'); } }
}
// chuva: riscos inclinados na frente de tudo e respingos no chão (vermelhos dentro do rio)
const RAIN = { rain: ['#e8ff80', '#90b030'], snow: ['#e8f4ff', '#a8c8f0'], ember: ['#d8c8e0', '#9088b0'] };
// ladrilhos de chuva: dois planos com velocidades diferentes, desenhados uma vez por cor
const rainT = {}, HITS = {};
function rainTile(a, b, s, seed) {
  const [c, k] = mkc(s, s), q = rng(seed), n = Math.round(s * s / 4200); for (let i = 0; i < n; i++) { const x = q() * s | 0, y = q() * s | 0, l = 5 + i % 4 * 2; k.fillStyle = i % 3 ? b : a; for (const u of [0, -s]) for (const v of [0, s, -s]) { k.fillRect(x + u, y + v, 1, l); k.fillRect(x + u + 1, y + v - l + 1, 1, l); } } return c;
}
function rainFall(c) {
  const [a, b] = RAIN[C().wx] || ['#d0dcff', '#8898d0'], ls = rainT[a] ||= [[rainTile(a, b, 320, 7), 320, 10], [rainTile(a, b, 368, 31), 368, 13]], m = (v, w) => ((v % w) + w) % w, v0 = mode === 'title' ? 0 : camV; cx.globalAlpha = .62;
  for (const [im, s, f] of calm ? ls.slice(0, 1) : ls) { const t = T * f, x0 = Math.round(m(-t * .28 - c, s)) - s, y0 = Math.round(m(t - v0, s)) - s; for (let y = y0; y < H; y += s) for (let x = x0; x < W; x += s) cx.drawImage(im, x, y); }
  cx.globalAlpha = 1;
}
function hitSheet(col) { // 14 quadros do respingo, já com a transparência
  const [c, k] = mkc(196, 5), o = g; g = k; for (let f = 0; f < 14; f++) { const X = f * 14 + 6, Y = 4, e = f / 3 | 0; k.globalAlpha = .6 * (1 - f / 14); if (f < 3) R(X, Y - 2, 1, 2, col); else { R(X - 1 - e, Y - (f < 8 ? 1 : 0), 2, 1, col); R(X + e, Y - (f < 8 ? 1 : 0), 2, 1, col); if (f < 7) R(X, Y - 3, 1, 1, col); } } g = o; return c;
}
function rainHit(c) {
  const [a] = RAIN[C().wx] || ['#d0dcff'], n = Math.round(W * H / (calm ? 9000 : 3600)), y0 = GY - vy(), s0 = HITS[a] ||= hitSheet(a), s1 = HITS.r ||= hitSheet('#ff6078');
  for (let i = 0; i < n; i++) { const t = T + i * 7, k = t / 14 | 0, h = Math.sin(k * 12.9898 + i * 78.233) * 43758.5453, u = h - Math.floor(h), h2 = u * 917.31, v = h2 - Math.floor(h2), x = c + u * W, z = camV - GY + v * H; if (z < 0 || z > ZM + 14 || x < 0 || x > AW) continue; cx.drawImage(inRiv(x, z) ? s1 : s0, t % 14 * 14, 0, 14, 5, Math.round(x - c) - 6, Math.round(z + y0) - 4, 14, 5); }
}
const vis = x => x > cam - 170 && x < cam + W + 170;
function bgDraw(c) {
  const off = mode !== 'title' && L ? L.room.off : 0;
  if (mode !== 'title' && L && L.room.bg) { const im = L.room.bg, x = c + RX, y = vy() - GY + RY; cx.fillStyle = '#05020a'; cx.fillRect(0, 0, W, H); cx.drawImage(im, -x, -y); if (thumbs()) for (const s of [0, 1]) { const e = s ? AW + RX - c : -RX - c; if (e < -60 || e > W + 60) continue; const q = cx.createLinearGradient(e, 0, e + (s ? -60 : 60), 0); q.addColorStop(0, '#05020a'); q.addColorStop(1, '#05020a00'); cx.fillStyle = q; cx.fillRect(s ? e - 60 : e, 0, 60, H); } river(c); storm(); rainHit(c); weather(c, 0); return; }
  cx.drawImage(BG.sky, 0, 0); const lay = (im, k) => { let x = Math.round(-(((c + off) * k) % TW)); if (x > 0) x -= TW; for (; x < W; x += TW) cx.drawImage(im, x, 0); }; lay(BG.far, .16); weather(c, 0); lay(BG.mid, .42);
  let x = -Math.round(c + off) % TW; if (x > 0) x -= TW; for (; x < W; x += TW) cx.drawImage(BG.ground, x, gl - 6);
}
const shadow = (x, z, w, a = .35) => { g = cx; cx.globalAlpha = a; ell(x, GY + z, w, Math.max(2, w * .28 | 0), '#080010'); cx.globalAlpha = 1; };
const POOL = []; const freeCv = e => { if (e.cv) { POOL.push(e.cv); e.cv = null; } };
function drawE(e, o = {}) {
  let a = 0; if (e.st === 'wind') a = -Math.min(1, (e.t + 1) / (e.boss ? (e.wn || 30) * .7 : e.d.wd * .7)); if (e.st === 'act') a = e.boss && ['leap', 'charge'].includes(e.atk) ? .6 : e.boss && ['fan', 'breath', 'skulls', 'coins', 'rain'].includes(e.atk) ? .5 : Math.min(1, Math.max(0, e.t + 1) / 5); if (e.st === 'rec') a = Math.max(0, 1 - e.t / (e.boss ? 22 : 14));
  const jit = e.fl > 0 ? (e.a % 2 ? 2 : -2) : (e.st === 'stun' || e.st === 'dazed') ? Math.round(Math.sin(e.a * 1.3)) : 0, warn = e.st === 'wind' && a < -.95 && e.a % 6 < 3;
  if (!e.boss && !o.flash && !o.a) { const key = (e.fl > 3 ? 1 : 0) + (warn ? 2 : 0) + (e.st === 'dazed' ? 4 : 0) + (e.f > 0 ? 8 : 0); if (!e.cv) { e.cv = POOL.pop() || mkc(140, 120, 1); e.ck = -1; e.od = POOL.n = (POOL.n || 0) + 1 & 1; } if (e.ck !== key || (T & 1) === e.od) { e.ck = key; const k = e.cv[1]; k.clearRect(0, 0, 140, 120); sprite(k, 70, 108, e.f, () => DRAW[e.ty](e.a, a, C().skin, e), { flash: e.fl > 3 ? '#ffffff' : null, out: e.el ? '#ffd040' : warn ? '#ff4040' : null, tint: e.st === 'dazed' || e.fl > 2 ? '#ffffff' : null, ta: e.fl > 2 ? .5 : .2 + .2 * Math.sin(e.a * .3) }); } cx.drawImage(e.cv[0], Math.round(e.x + jit) - 70, Math.round(e.y + e.z) - 108); return; }
  sprite(cx, e.x + jit, e.y + e.z, e.f, () => DRAW[e.ty](e.a, a, C().skin, e), { flash: e.fl > 3 && !e.boss ? '#ffffff' : null, out: e.el ? '#ffd040' : warn ? '#ff4040' : null, tint: e.st === 'dazed' || e.fl > 2 ? '#ffffff' : e.boss && e.ph2 ? '#ff2040' : null, ta: e.fl > 2 ? .5 : e.st === 'dazed' ? .2 + .2 * Math.sin(e.a * .3) : .12, big: !!e.boss, ...o });
}
function pillar(x, h, w, c, z = 0) { if (h < 2) return; g = cx; const Y = GY + z; glow(cx, x, Y - h / 2, 40, c, .5); for (let y = 0; y < h; y += 3) { const q = w * (1 - y / h * .45) + Math.sin(T * .6 + y * .3) * 2; R(x - q, Y - y - 3, q * 2, 3, c); R(x - q * .55, Y - y - 3, q * 1.1, 3, '#fff'); } }
const mark = (x, z, w, h, c) => { g = cx; cx.globalAlpha = T % 6 < 4 ? .75 : .35; ell(x, GY + z, w, h, '#ff3048'); cx.globalAlpha = .8; ell(x, GY + z, w * .6 | 0, h * .6 | 0, c); cx.globalAlpha = 1; };

function drawEnemyFull(e) {
  g = cx; const Y = e.y + e.z;
  if (e.st === 'spawn') { const k = e.t / 34, fy = GY + e.z; ell(e.x, fy, rnd(20 * k), 5, C().acc); ell(e.x, fy, rnd(14 * k), 3, '#fff'); glow(cx, e.x, Y - 14, 30 * k, C().acc, .7); if (e.t > 18) drawE(e, { flash: C().acc, a: (e.t - 18) / 18, noOut: 1 }); return; }
  shadow(e.x, e.z, e.w + 6); if (e.grit > 0) glow(cx, e.x, Y - e.h * .5, e.h * .8, '#ff4028', .5 + .3 * Math.sin(T * .5)); drawE(e); if (e.boss && e.st === 'wind' && e.atk === 'gaze') glow(cx, e.x, Y - 84, 30 + e.t, '#d0ffb0', .7);
  if (e.st === 'wind' && !e.boss) text(cx, '!', e.x, Y - e.h - 6, '#ff5050', { f: 'm', al: 'c' });
  if (e.st === 'dazed' && !e.ex && e !== tgt) { const y = Math.max(Y - e.h - 8, camV + 74); for (let i = 0; i < 3; i++) { const a = T * .1 + i * 2.1; R(e.x + Math.cos(a) * 11, y + Math.sin(a) * 3, 2, 2, '#ffe060'); } }
}
let tgt = null;
function drawPlayer() {
  const p = P, Y = p.y + p.z; if (p.fT > 0) glow(cx, p.x, Y - 20, 46 + Math.sin(T * .3) * 4, '#ff6020', .6); shadow(p.x, p.z, 13, .42);
  if (!(p.inv > 0 && p.inv < 57 && p.st !== 'exec' && T % 6 < 2 && p.st !== 'dead')) {
    const q = pose(); sprite(cx, p.x, Y, p.f, () => drawHero(q), { out: HERO[p.hero].out, rot: p.st === 'dead' ? -p.f * Math.min(1.5, p.t * .06) : 0, piv: 8, tint: p.stun > 0 ? '#b0c0b0' : null, ta: .8 });
    if (p.fT > 0 && T % 2) aP({ x: p.x + rand(-9, 9), y: p.y - rand(0, 40), z: p.z, vx: 0, vy: -1.6, l: 16, c: pick(['#ff7030', '#ffd050']), s: 2, g: 0 }); if (q.cross) glow(cx, p.x + p.f * 14, Y - 32, 34, '#ffe070', .8);
  }
  for (const f of fx) if (f.k === 'arc') { cx.save(); cx.translate(0, p.z); arc(f); cx.restore(); }
}
function drawShot(p) {
  shadow(p.x, p.z, Math.max(5, p.r * .8 | 0), .3); cx.save(); cx.translate(0, Math.round(p.z)); g = cx;
  if (p.k === 'cross') { glow(cx, p.x, p.y, 16, '#ffe070', .7); R(p.x - 2, p.y - 7, 4, 15, '#ffe070'); R(p.x - 6, p.y - 3, 12, 4, '#ffe070'); R(p.x - 1, p.y - 6, 2, 13, '#fff'); R(p.x - 5, p.y - 2, 10, 2, '#fff'); }
  else if (p.k === 'wave') { const s = sgn(p.vx); poly([[p.x - 8 * s, p.y - 22], [p.x + 10 * s, p.y - 8], [p.x + 10 * s, p.y + 8], [p.x - 8 * s, p.y + 22], [p.x + 2 * s, p.y]], '#c080ff'); poly([[p.x - 2 * s, p.y - 16], [p.x + 8 * s, p.y - 5], [p.x + 8 * s, p.y + 5], [p.x - 2 * s, p.y + 16], [p.x + 5 * s, p.y]], '#fff'); }
  else if (p.k === 'coin') { ell(p.x, p.y, 13, 13, '#120818'); ell(p.x, p.y, 12, 12, '#d88a20'); ell(p.x - 1, p.y - 1, 10, 10, '#ffe060'); const a = p.x * .08; limb(p.x - Math.cos(a) * 6, p.y - Math.sin(a) * 6, p.x + Math.cos(a) * 6, p.y + Math.sin(a) * 6, 3, '#c07018'); }
  else if (p.k === 'skull') { glow(cx, p.x, p.y, 16, C().acc, .7); ell(p.x, p.y, 7, 7, '#120818'); ell(p.x, p.y - 1, 6, 5, '#f0f8e8'); R(p.x - 3, p.y + 3, 7, 3, '#f0f8e8'); R(p.x - 4, p.y - 2, 3, 3, '#e02050'); R(p.x + 1, p.y - 2, 3, 3, '#e02050'); }
  else { const k = p.k === 'orb' ? C().acc : p.k === 'rock' ? '#a08098' : '#ff7030'; if (p.k !== 'rock') glow(cx, p.x, p.y, 18, k, .7); ell(p.x, p.y, 6, 6, '#120818'); ell(p.x, p.y, 5, 5, p.foe ? k : '#80f0ff'); ell(p.x - 1, p.y - 1, 2, 2, '#fff'); } cx.restore();
}
function drawHaz(h) {
  const z = h.z, y = GY + z; g = cx;
  if (h.k === 'col') { if (h.t < 0) { mark(h.x, z, h.w + 2, 7, h.c); cx.globalAlpha = .13; R(h.x - h.w, y - 80, h.w * 2, 80, h.c); cx.globalAlpha = 1; } else pillar(h.x, 100 * Math.min(1, h.t / 4, (29 - h.t) / 7), h.w, h.c, z); }
  if (h.k === 'wave') { const q = h.dir; for (const o of [-13, 13, 0]) { const Y = y + o, m = o ? .7 : 1; poly([[h.x - 12 * q, Y], [h.x - 2 * q, Y - 14 * m], [h.x + 10 * q, Y - 21 * m], [h.x + 6 * q, Y - 9 * m], [h.x + 12 * q, Y]], C().acc); poly([[h.x - 6 * q, Y], [h.x, Y - 9 * m], [h.x + 6 * q, Y - 14 * m], [h.x + 3 * q, Y - 5 * m], [h.x + 8 * q, Y]], '#fff'); } }
  if (h.k === 'drop') { mark(h.x, z, 9, 4, C().acc); if (h.t > 0) { const Y = h.y + z; poly([[h.x, Y - 30], [h.x + 6, Y], [h.x, Y + 8], [h.x - 6, Y]], C().acc); poly([[h.x, Y - 16], [h.x + 3, Y], [h.x, Y + 5], [h.x - 3, Y]], '#fff'); } }
}
function drawAltar(a) { const [, , k] = RELICS[a.k], Y = GY + a.z, y = Y - 44 + Math.sin(T * .05 + a.x) * 3, nr = nearAlt() === a; glow(cx, a.x, y, nr ? 40 : 28, k, .6); shadow(a.x, a.z, 17); sprite(cx, a.x, Y, 1, () => { R(-14, -6, 28, 6, '#58486c'); R(-10, -20, 20, 14, '#7c6c98'); R(-13, -24, 26, 5, '#b0a0d0'); R(-13, -24, 26, 1, '#fff'); }); g = cx; poly([[a.x, y - 11], [a.x + 9, y], [a.x, y + 11], [a.x - 9, y]], '#120818'); poly([[a.x, y - 9], [a.x + 7, y], [a.x, y + 9], [a.x - 7, y]], k); poly([[a.x, y - 9], [a.x + 1, y], [a.x - 7, y]], '#fff'); }
function render() {
  const S = calm ? 0 : shake, W0 = W, H0 = H, ww = mode === 'title' ? W : Math.round(W * zo / 4) * 4, wh = Math.round(ww * H / W); cxH.clearRect(0, 0, W, H); cx = cxW; if (cv.width !== ww || cv.height !== wh) { cv.width = ww; cv.height = wh; cx.imageSmoothingEnabled = false; } cx.setTransform(1, 0, 0, 1, 0, 0); if (mode === 'title') { titleDraw(); return; }
  W = ww; H = wh;
  const c = Math.round(cam + rand(-S, S)), oy = (shY = Math.round(rand(-S, S) * .6), -vy()); bgDraw(c); cx.save(); cx.translate(-c, oy); g = cx; tgt = P.st !== 'exec' && target();
  // chão: sangue, respiros, avisos
  for (const d of dec) if (vis(d.x)) { const y = GY + d.z, r = rnd(d.r); cx.globalAlpha = .85; ell(d.x, y, r, Math.max(1, r * .3 | 0), '#7c0c24'); ell(d.x + r * (d.s - .5), y + 1, r * .6 | 0, Math.max(1, r * .2 | 0), '#b81430'); R(d.x + r + 3, y - 2 + d.s * 4, 2, 1, '#b81430'); R(d.x - r - 5, y + d.s * 3, 3, 1, '#7c0c24'); cx.globalAlpha = 1; }
  for (const v of L.vents) if (vis(v.x)) { ell(v.x, GY + v.z, 13, 5, '#180818'); ell(v.x, GY + v.z, 9, 3, v.t > 170 ? '#ffb040' : '#602030'); if (v.t > 170 && v.t < 214 && T % 3 === 0) aP({ x: v.x + rand(-7, 7), y: GY, z: v.z, vx: 0, vy: -2, l: 16, c: '#ffb040', s: 2, g: 0 }); }
  drawDoors(false);
  const seen = z => GY + z > camV - 30 && GY + z < camV + H + 130;
  const wall = z => { if (L.lock) for (const x of [3, AW - 3]) { g = cx; for (let i = 0; i < 9; i++) R(x + Math.sin(T * .1 + i + z) * 3, GY + z - 8 - i * 14, 3, 10, i & 1 ? C().acc : '#fff'); } };
  // tudo que tem altura é desenhado do fundo para a frente
  const list = [[P.z + .5, drawPlayer]]; if (L.lock) for (let z = 0; z <= ZM; z += 44) if (seen(z)) list.push([z, () => wall(z)]);
  for (const p of L.room.props) if (seen(p.z)) list.push([p.r ? p.z : p.z - 12, () => drawProp(p)]);
  for (const u of urn) if (u.hp && vis(u.x) && seen(u.z)) list.push([u.z, () => { shadow(u.x, u.z, 9); sprite(cx, u.x, GY + u.z, 1, () => { ell(0, -8, 7, 7, '#a04838'); ell(-1, -9, 5, 5, '#e08850'); R(-4, -18, 8, 4, '#a04838'); R(-5, -19, 10, 2, '#ffd050'); R(-7, -9, 14, 2, '#ffd050'); }); }]);
  for (const v of L.vents) if (vis(v.x) && v.t > 214 && v.t < 246) list.push([v.z, () => pillar(v.x, 62 * Math.min(1, (v.t - 214) / 5, (246 - v.t) / 6), 9, C().acc, v.z)]);
  for (const a of alt) { a.t++; list.push([a.z, () => drawAltar(a)]); } for (const h of hz) if (vis(h.x) && seen(h.z)) list.push([h.k === 'col' && h.t < 0 ? -1 : h.z, () => drawHaz(h)]); for (const p of pr) list.push([p.z, () => drawShot(p)]); for (const e of E) if (vis(e.x) && seen(e.z)) list.push([e.z, () => drawEnemyFull(e)]);
  for (const f of fx) { if (f.k === 'ghost') list.push([f.z - .1, () => sprite(cx, f.x, f.y + f.z, f.f, () => drawHero(f.q), { flash: P.fT > 0 ? '#ff7030' : C().acc, a: .5 * (1 - f.t / f.l), noOut: 1 })]); if (f.k === 'bghost') list.push([f.z - .1, () => drawE(f.e, { flash: C().acc, a: .5 * (1 - f.t / f.l), noOut: 1 })]); if (f.k === 'corpse') list.push([f.z, () => { shadow(f.x, f.z, 12, .25); sprite(cx, f.x, f.y + f.z, f.e.f, () => DRAW[f.e.ty](f.e.a, 0, C().skin, f.e), { rot: f.t * f.rv, flash: f.t < 4 ? '#ffffff' : null, a: f.t > 20 ? 1 - (f.t - 20) / 14 : 1 }); }]); }
  list.sort((a, b) => a[0] - b[0]); for (const q of list) q[1]();
  drawDoors(true); g = cx; for (const o of orb) { const y = o.y + o.z; if (o.k === 'hp') { glow(cx, o.x, y, 14, '#60ff80', .7); R(o.x - 1, y - 4, 3, 9, '#a0ffb0'); R(o.x - 4, y - 1, 9, 3, '#a0ffb0'); } else { ell(o.x, y, 3, 3, C().acc); R(o.x - 1, y - 1, 2, 2, '#fff'); } } for (const p of pt) R(p.x, p.y + p.z, p.s, p.s, p.c);
  cx.restore(); mistLow(c); darkness(c, oy); cx.save(); cx.translate(-c, oy); for (const p of L.room.props) if (p.k === 'brazier' && vis(p.x)) glow(cx, p.x, GY + p.z - 42, 40, C().acc, .3);
  for (const f of fx) {
    const k = f.t / f.l, y = f.y + f.z; g = cx;
    if (f.k === 'ring') { const r = (f.sm ? 18 : f.fl ? 70 : 120) * (1 - (1 - k) ** 2); for (let i = 0; i < 40; i++) { const a = i * PI / 20, w = Math.max(1, rnd(5 * (1 - k))); R(f.x + Math.cos(a) * r, y + Math.sin(a) * r * (f.fl || f.sm ? .34 : 1), w, w, i & 1 ? '#fff' : f.c); } }
    if (f.k === 'star') { const r = 17 * (1 - k); glow(cx, f.x, y, 22, '#ffb040', .6 * (1 - k)); for (let i = 0; i < 8; i++) { const a = f.r + i * PI / 4; limb(f.x, y, f.x + Math.cos(a) * r * (i & 1 ? .8 : 1.7), y + Math.sin(a) * r * (i & 1 ? .8 : 1.7), 4 * (1 - k), i & 1 ? '#ffc040' : '#fff', 1); } }
    if (f.k === 'num') text(cx, f.s, f.x, y, f.c, { al: 'c', f: f.big ? 'n' : 'm', i: 1, g: f.c === '#ffe860' ? '#ff9820' : f.c === '#ff7a30' ? '#ff2840' : null }); if (f.k === 'txt') text(cx, f.s, f.x, y, f.c, { al: 'c' }); if (f.k === 'over') text(cx, 'Overkill!!', f.x + (f.t < 6 ? rand(-2, 2) : 0), y - f.t * .3, '#ffd840', { f: 'n', al: 'c', i: 1, g: '#ff5020' });
  }
  if (tgt) { const y = Math.max(tgt.y + tgt.z - tgt.h - 8, camV + 78), s = pd ? [lbl('abs') + ' absolver', lbl('pun') + ' punir'] : touch ? ['Absolver', 'Punir'] : ['E absolver', 'Q punir']; text(cx, s[0], tgt.x - 5, y, '#ffe880', { al: 'r' }); text(cx, s[1], tgt.x + 5, y, '#ff7080'); }
  for (const a of alt) { const [n, d, k] = RELICS[a.k], y = GY + a.z - 72, nr = nearAlt() === a; if (nr) { text(cx, n + (rel(a.k) ? ' ' + 'I'.repeat(Math.min(3, rel(a.k) + 1)) : ''), a.x, y - 30, k, { f: 'm', al: 'c' }); text(cx, d, a.x, y - 14, '#ffe8c0', { al: 'c' }); text(cx, pd ? lbl('abs') + ' pegar' : touch ? 'Absolver: pegar' : 'E pegar', a.x, y, '#80ffb0', { al: 'c' }); } else if (!nearAlt()) text(cx, n, a.x, y + 8, k, { al: 'c' }); }
  cx.restore(); weather(cam, 1); rainFall(cam); W = W0; H = H0; cx = cxH; hud(); if (flashS) { cx.globalAlpha = Math.min(.5, flashS.t / 16); cx.fillStyle = flashS.c; cx.fillRect(0, 0, W, H); cx.globalAlpha = 1; }
  if (wipe) { const k = wipe > 0 ? wipe / 24 : 1 + wipe / 24; cx.fillStyle = '#0a0412'; const n = 12, h = H / n; for (let i = 0; i < n; i++) cx.fillRect(i & 1 ? W * (1 - k) : 0, i * h | 0, W * k + 1, h + 1); }
}

/* ---------- HUD ---------- */
function bar(x, y, w, h, k, c, c1, bg = '#381828') { g = cx; R(x - 2, y - 2, w + 4, h + 4, '#120818'); R(x - 1, y - 1, w + 2, h + 2, '#c89850'); R(x, y, w, h, bg); R(x, y, w * clamp(k, 0, 1), h, c); R(x, y, w * clamp(k, 0, 1), Math.max(1, h / 3 | 0), c1); }
function orbHud(x, y, r, k, c, c1, c2) {
  g = cx; ell(x, y, r + 7, r + 7, '#120818'); ell(x, y, r + 6, r + 6, '#6c5a88'); ell(x - 1, y - 1, r + 4, r + 4, '#b4a4d0'); ell(x, y, r + 3, r + 3, '#4a3a68'); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + PI / 8; ell(x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5), 3, 3, '#120818'); ell(x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5), 2, 2, '#ffd070'); }
  ell(x, y, r, r, '#1c0c28'); cx.save(); const top = Math.round(y + r - 2 * r * clamp(k, 0, 1)); cx.beginPath(); cx.rect(x - r, top, r * 2, r * 2); cx.clip(); ell(x, y, r, r, c2); ell(x - 1, y - 2, r - 2, r - 2, c); for (let i = -r; i < r; i += 2) { const q = Math.sin(i * .3 + T * .1) * 1.5; if (Math.abs(i) < r - 1) R(x + i, top + q, 2, 2, c1); } cx.restore(); ell(x - r * .35, y - r * .45, r * .32 | 0, r * .2 | 0, '#ffffff');
}
const ICON = {
  atk(x, y) { limb(x - 6, y + 7, x + 3, y - 6, 2, '#a86a40'); poly([[x + 2, y - 8], [x + 8, y - 4], [x + 9, y + 4], [x + 5, y - 2], [x, y - 4]], '#f0e8ff'); },
  hvy(x, y) { for (let i = 0; i < 9; i++) { const a = -2.4 + i * .3; limb(x + Math.cos(a) * 5, y + 3 + Math.sin(a) * 5, x + Math.cos(a) * 9, y + 3 + Math.sin(a) * 9, 2, i % 2 ? '#ffb040' : '#fff0a0'); } R(x - 1, y - 1, 3, 9, '#ff5040'); },
  up(x, y) { poly([[x, y - 9], [x + 8, y], [x + 3, y], [x + 3, y + 8], [x - 3, y + 8], [x - 3, y], [x - 8, y]], '#80f0a0'); R(x - 1, y - 5, 2, 12, '#fff'); },
  dash(x, y) { for (let i = 0; i < 3; i++) poly([[x - 9 + i * 6, y - 7], [x - 3 + i * 6, y], [x - 9 + i * 6, y + 7], [x - 6 + i * 6, y]], ['#4080c0', '#60c0f0', '#fff'][i]); },
  cross(x, y) { R(x - 2, y - 9, 4, 18, '#ffd050'); R(x - 7, y - 5, 14, 4, '#ffd050'); R(x - 1, y - 8, 2, 16, '#fff'); },
  fury(x, y) { poly([[x - 7, y + 8], [x - 8, y - 1], [x - 3, y + 1], [x - 1, y - 9], [x + 4, y - 2], [x + 8, y - 4], [x + 6, y + 8]], '#ff5020'); poly([[x - 3, y + 8], [x - 2, y + 2], [x + 1, y - 2], [x + 4, y + 8]], '#ffe070'); },
};
const RK = ['F', 'E', 'D', 'C', 'B', 'A', 'S', 'SS'], RC = ['#c8c0d8', '#a0d0ff', '#80f0ff', '#80ffa0', '#ffe060', '#ffa840', '#ff5070', '#ff70f0'];
// botões do controle desenhados no painel
function glyph(x, y, k) {
  g = cx; if (!ps || !['atk', 'hvy', 'dash'].includes(k)) { text(cx, lbl(k), x - 4, y + 3, '#ffffff'); return; }
  ell(x, y, 6, 6, '#120818'); ell(x, y, 5, 5, '#2c2440'); if (k === 'atk') { R(x - 3, y - 3, 7, 7, '#ff90d0'); R(x - 2, y - 2, 5, 5, '#2c2440'); }
  if (k === 'hvy') { limb(x, y - 3, x - 3, y + 2, 1, '#60f0b0'); limb(x, y - 3, x + 3, y + 2, 1, '#60f0b0'); R(x - 3, y + 2, 7, 1, '#60f0b0'); } if (k === 'dash') { ell(x, y, 3, 3, '#ff7078'); ell(x, y, 2, 2, '#2c2440'); }
}
// celular deitado: vida, mana, fúria e relíquias no alto, longe dos polegares
function hudTop(slots) {
  const p = P, low = p.hp < p.mx * .3 && T % 20 < 10, row = (y, h, v, a, b, s) => { g = cx; R(8, y, 166, h + 4, '#120818'); R(9, y + 1, 164, h + 2, '#c89850'); R(10, y + 2, 162, h, '#24163c'); const w = rnd(162 * clamp(v, 0, 1)); R(10, y + 2, w, h, a); R(10, y + 2, w, 2, b); if (s != null) text(cx, s, 91, y + h, '#fff', { al: 'c' }); };
  row(8, 13, p.hp / p.mx, low ? '#ff8090' : '#e02444', '#ff90a0', Math.ceil(p.hp) + ' / ' + p.mx); row(27, 11, p.mana / 100, '#2c80e8', '#a0e0ff', Math.floor(p.mana)); row(44, 4, p.fT > 0 ? p.fT / 480 : p.fury / 100, '#ff8020', '#ffe070');
  Object.keys(p.rel).slice(0, 12).forEach((k, i) => { const x = 15 + i * 14, y = 63; g = cx; poly([[x, y - 8], [x + 6, y], [x, y + 8], [x - 6, y]], '#120818'); poly([[x, y - 6], [x + 4, y], [x, y + 6], [x - 4, y]], RELICS[k][2]); if (p.rel[k] > 1) text(cx, p.rel[k], x, y + 18, '#fff', { al: 'c' }); });
  padUI(slots);
}
function hud() {
  g = cx; const p = P, by = H - 34, slots = [['atk', 'J', 0], ['hvy', 'K', 0], ['up', 'O', 0], ['cross', 'I', p.mana < 25 ? 1 - p.mana / 25 : 0], ['dash', 'L', p.dcd / 32], ['fury', 'F', p.fT > 0 ? 1 - p.fT / 480 : 1 - p.fury / 100]], sw = 28, x0 = (W - slots.length * sw) / 2 | 0;
  if (thumbs()) hudTop(slots); else {
  // painel inferior
  R(0, by, W, 34, '#120818'); R(0, by + 1, W, 2, '#c89850'); R(0, by + 3, W, 31, '#34244c'); for (let i = 0; i < W; i += 16) { R(i, by + 5, 14, 12, '#3e2c5a'); R(i - 8, by + 19, 14, 12, '#3e2c5a'); }
  slots.forEach(([k, l, cd], i) => { const x = x0 + i * sw, y = by + 5; g = cx; R(x, y, 26, 26, '#120818'); R(x + 1, y + 1, 24, 24, k === 'fury' && cd <= 0 && T % 16 < 8 ? '#fff0a0' : '#b08ad0'); R(x + 2, y + 2, 22, 22, '#24163c'); R(x + 2, y + 2, 22, 7, '#38245c'); ICON[k](x + 13, y + 13); if (cd > 0) { cx.globalAlpha = .72; R(x + 2, y + 2, 22, 22 * clamp(cd, 0, 1), '#100618'); cx.globalAlpha = 1; } if (pd) glyph(x + 6, y + 22, k); else if (!touch) text(cx, l, x + 3, y + 25, '#ffffff'); });
  orbHud(34, H - 34, 25, p.hp / p.mx, p.hp < p.mx * .3 && T % 20 < 10 ? '#ff8090' : '#e02444', '#ff90a0', '#80102c'); orbHud(W - 34, H - 34, 25, p.mana / 100, '#2c80e8', '#a0e0ff', '#143c90'); text(cx, Math.ceil(p.hp), 34, H - 28, '#fff', { al: 'c' }); text(cx, Math.floor(p.mana), W - 34, H - 28, '#fff', { al: 'c' });
  const fw = x0 - 80; if (fw > 30) { bar(70, by + 10, fw, 5, p.fT > 0 ? p.fT / 480 : p.fury / 100, '#ff8020', '#ffe070'); if (fw > 90) text(cx, p.fT > 0 ? 'Fúria ativa' : 'Fúria', 70, by + 29, '#ffc070'); const rx = x0 + slots.length * sw + 10; Object.keys(p.rel).slice(0, fw / 13 | 0).forEach((k, i) => { const x = rx + 6 + i * 13, y = by + 18; g = cx; poly([[x, y - 8], [x + 6, y], [x, y + 8], [x - 6, y]], '#120818'); poly([[x, y - 6], [x + 4, y], [x, y + 6], [x - 4, y]], RELICS[k][2]); if (p.rel[k] > 1) text(cx, p.rel[k], x, y + 14, '#fff', { al: 'c' }); }); }
  }
  // alvo atual
  const e = bossE || (p.lastT > 0 && p.last && !p.last.boss ? p.last : null);
  if (e) { const bs = !!e.boss, tl = thumbs() ? 186 : 0, w = bs ? Math.min(tl ? 300 : 330, W - (tl ? 480 : 190)) : tl ? Math.min(130, W - 480) : 130, x = 42 + tl, nm = bs ? e.b.n : NAMES[e.ty] + (e.el ? ' de elite' : ''); g = cx; R(8 + tl, 8, 28, 28, '#120818'); R(9 + tl, 9, 26, 26, '#c89850'); R(10 + tl, 10, 24, 24, C().sky[1]); cx.save(); cx.beginPath(); cx.rect(10 + tl, 10, 24, 24); cx.clip(); const hs = HEAD[e.ty] || [4, 34]; sprite(cx, 22 + tl - hs[0], 22 + hs[1], 1, () => DRAW[e.ty](e.a, 0, C().skin, e), { box: [hs[0] - 14, -hs[1] - 14, 28, 28] }); cx.restore(); if (bs) e.sh2 = e.show; else e.sh2 = (e.sh2 ?? e.mx) + (Math.max(0, e.hp) - (e.sh2 ?? e.mx)) * .12; bar(x, bs ? 11 : 12, w, bs ? 10 : 7, e.sh2 / e.mx, '#fff0a0', '#fff0a0'); g = cx; const hw = w * clamp(e.hp / e.mx, 0, 1), h = bs ? 10 : 7, y = bs ? 11 : 12; R(x, y, hw, h, e.ph2 ? '#ff5020' : '#e02848'); R(x, y, hw, 2, '#ff98a8'); if (bs) { for (let i = 1; i < 5; i++) R(x + w * i / 5, y, 1, h, '#120818'); R(x, y + h + 3, w * clamp(e.poise / (e.mx * .2), 0, 1), 2, '#ffe060'); text(cx, nm, x, 45, '#fff', { f: 'b' }); if (w > 260) text(cx, e.b.t, x + w, 38, C().acc, { al: 'r' }); } else text(cx, nm, x, 33, '#fff'); }
  // minimapa e pontos
  const mx = W - 32, my = 32; g = cx; ell(mx, my, 27, 27, '#120818'); ell(mx, my, 26, 26, '#c89850'); ell(mx, my, 23, 23, '#120818'); ell(mx, my, 22, 22, mix(C().gr[3], '#080418', .4)); cx.save(); cx.beginPath(); cx.arc(mx, my, 22, 0, 7); cx.clip(); drawMap(mx, my, 14, 12); cx.restore(); text(cx, `${L.seals}/2 selos`, W - 32, 72, L.seals > 1 ? '#80ffb0' : '#ffd050', { al: 'c' });
  text(cx, fmt(p.show), W - 68, 25, '#ffffff', { f: 'm', al: 'r' }); text(cx, passed && save.rec ? 'novo recorde' : 'recorde ' + fmt(Math.max(save.rec, p.score)), W - 68, 39, passed && save.rec ? '#ffe060' : '#e0d0f0', { al: 'r' }); text(cx, fmt(save.almas) + ' almas', W - 68, 53, '#80ffd8', { al: 'r' }); if (fps) text(cx, fps + ' fps', W - 68, 67, fps >= 50 ? '#a0e0a0' : fps >= 30 ? '#ffd050' : '#ff7080', { al: 'r' });
  // combo e estilo
  if (p.combo > 1) { const i = Math.min(7, p.sty / 13 | 0), j = p.pop > 0 ? rand(-1, 1) * p.pop / 3 : 0, x = W - 10 + j, y = 104; text(cx, 'golpes!', x, y, '#90f0ff', { f: 'm', al: 'r', i: 1, g: '#58a8ff' }); text(cx, p.combo, x - 62, y + 2, '#c0f8ff', { f: 'N', al: 'r', i: 1, g: '#58a8ff' }); bar(W - 94, y + 9, 84, 3, p.cbT / cMax(), '#60d0ff', '#fff'); text(cx, 'x' + mult() + ' pontos', x, y + 28, '#ffe060', { al: 'r', i: 1 }); text(cx, Math.round(p.sty) + '% estilo', x - 44, y + 43, '#e8e0f8', { al: 'r', i: 1 }); text(cx, RK[i], x, y + 46, RC[i], { f: 'n', al: 'r', i: 1 }); }
  msg.forEach((m, i) => { const k = Math.min(1, m.t / 5); text(cx, m.s, W / 2, 84 + i * 24 - (1 - k) * 14, m.s.startsWith('Novo') ? '#ffe060' : m.t % 8 < 4 && m.t < 24 ? C().acc : '#ffffff', { f: 'b', al: 'c' }); });
  if (L.done && !L.relic && !banner) text(cx, 'Escolha uma relíquia', W / 2, 62, '#ffe8a0', { f: 'b', al: 'c' });
  if (ci === 0 && loop === 0 && L.vis < 3 && !banner && (!touch || pd) && !L.done && !bossE && !msg.length) { const s = !L.lock ? ['Portões amarelos levam a salas novas. ' + (pd ? lbl('map') : 'Tab') + ' abre o mapa.', 'Quebre 2 selos para abrir o portão do chefe.'] : L.vis === 1 ? pd ? [`Analógico andar   ${lbl('jump')} pular   ${lbl('atk')} foice   ${lbl('hvy')} pesado`, `${lbl('up')} lança   ${lbl('dash')} esquiva   ${lbl('cross')} cruz   ${lbl('abs')} absolve   ${lbl('pun')} pune`] : ['WASD andar   Espaço pular   J foice   K pesado', 'O lança   L esquiva   I cruz   E absolve   Q pune'] : [pd ? `${lbl('atk')} 2x e ${lbl('hvy')} gira a foice   ${lbl('hvy')} no ar mergulha` : 'J J K gira a foice   K no ar mergulha', 'A foice devolve projéteis. Esquiva no susto deixa tudo lento.']; s.forEach((q, i) => text(cx, q, W / 2, 64 + i * 15, '#fff0d8', { al: 'c' })); }
  if (held.map) bigMap();
  if (banner) { const b = banner, t = b.t, end = b.boss ? 110 : 190, k = Math.min(1, t / 14, (end - t) / 14), y = H * .34; g = cx; cx.globalAlpha = .62 * k; R(0, y - 48, W, b.c ? 92 : 68, '#120818'); cx.globalAlpha = 1; R(W / 2 - W / 2 * k, y - 49, W * k, 1, C().acc); R(W / 2 - W / 2 * k, y + (b.c ? 44 : 20), W * k, 1, C().acc); if (k > .5) { text(cx, b.a, W / 2, y - 31, C().acc, { al: 'c' }); text(cx, b.b, W / 2, y + 11, '#ffffff', { f: 'B', al: 'c' }); if (b.c) text(cx, b.c, W / 2, y + 33, '#ffe8d0', { al: 'c' }); } }
}
const NAMES = { damned: 'Condenado', imp: 'Diabrete', hound: 'Cão infernal', knight: 'Cruzado morto', seer: 'Herege', brute: 'Glutão' };
const HEAD = { damned: [8, 30], imp: [5, 26], hound: [15, 17], knight: [2, 35], seer: [2, 40], brute: [6, 42], charon: [5, 82], minos: [8, 78], cerberus: [42, 52], plutus: [14, 78], phlegyas: [6, 88], medusa: [5, 82], minotaur: [22, 77], geryon: [36, 76], lucifer: [4, 102] };
function titleDraw() {
  T++; const c = T * .25, gy = gl + 70; bgDraw(c); glow(cx, W * .76, gy - 200, 150, '#ff70b0', .45); sprite(cx, W * .76, gy + 46, -1, () => DRAW.lucifer(T, -.12 - .1 * Math.sin(T * .03), C().skin, { ph2: 1 }), { sc: 2, big: 1 });
  const ly = gy + 22; // o rochedo do herói: os chifres ficam abaixo do subtítulo
  g = cx; poly([[-5, H], [-5, ly - 8], [W * .1, ly - 14], [W * .42, ly - 10], [W * .47, ly], [W * .44, ly + 34], [W * .49, H]], '#241038'); poly([[-5, ly - 8], [W * .1, ly - 14], [W * .42, ly - 10], [W * .47, ly], [W * .1, ly - 6], [-5, ly]], C().gr[0]);
  const b = Math.sin(T * .06), q = { hip: 0, lean: 0, f1: [6, 0], f2: [-6, 0], h1: [9, -18 + b], h2: [5, -13 + b], sa: -72 + b * 2, cape: Array.from({ length: 7 }, (_, i) => [-3 - i * 4.4, -27 + i * 2.6 + Math.sin(T * .12 + i * .8) * i * .6]) }; sprite(cx, W * .36, ly - 9, 1, () => drawHero(q, save.hero), { sc: 2, out: HERO[save.hero].out }); weather(c, 1); rainFall(c);
}
