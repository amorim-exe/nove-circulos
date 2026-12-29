'use strict';
// Cada círculo é um mapa de salas ligadas em várias direções. Dois selos, em salas diferentes, abrem o portão do chefe.
const DIR = { n: [0, -1, 's'], s: [0, 1, 'n'], e: [1, 0, 'w'], w: [-1, 0, 'e'] };
const ROOMN = { seal: 'Sala do selo', trial: 'Provação', relic: 'Relicário', rest: 'Descanso' };

// rio de sangue: desce a sala inteira em curva e passa por baixo de uma ponte no caminho do meio
const rivX = (q, z) => q.riv.x + Math.sin(z / 74 + q.riv.p) * 30 + Math.sin(z / 29 + q.riv.p * 2) * 7, BRID = 27;
const inRiv = (x, z) => L && L.room.riv && Math.abs(z - MID) > BRID && Math.abs(x - rivX(L.room, z)) < L.room.riv.w - 2;
function genMap(r) {
  const rooms = [], at = (x, y) => rooms.find(q => q.x === x && q.y === y), add = (x, y) => { const q = { x, y, d: {}, type: 'fight', cleared: false, seen: false, off: r() * 3000 | 0 }; rooms.push(q); return q; };
  const link = (a, k, b) => { a.d[k] = b; b.d[DIR[k][2]] = a; }, N = 9 + Math.min(4, ci >> 1), ks = Object.keys(DIR); add(0, 0);
  while (rooms.length < N) { const a = rooms[r() * rooms.length | 0], k = ks[r() * 4 | 0], x = a.x + DIR[k][0], y = a.y + DIR[k][1]; if (Math.abs(x) > 3 || Math.abs(y) > 2 || at(x, y)) continue; const near = ks.filter(q => at(x + DIR[q][0], y + DIR[q][1])).length; if (near > 1 && r() < .8) continue; link(a, k, add(x, y)); }
  const flood = () => { for (const q of rooms) q.dist = 1e9; rooms[0].dist = 0; const qu = [rooms[0]]; while (qu.length) { const a = qu.shift(); for (const b of Object.values(a.d)) if (b.dist > a.dist + 1) { b.dist = a.dist + 1; qu.push(b); } } };
  const deg = q => Object.keys(q.d).length; flood(); const boss = rooms.reduce((a, b) => b.dist > a.dist ? b : a); boss.type = 'boss'; rooms[0].type = 'start';
  // atalhos: ligam salas vizinhas para o mapa ter voltas, nunca passando pelo chefe
  for (const a of rooms) for (const k of ['e', 's']) { const b = at(a.x + DIR[k][0], a.y + DIR[k][1]); if (b && !a.d[k] && a !== boss && b !== boss && r() < .4) link(a, k, b); }
  flood(); const free = rooms.filter(q => q.type === 'fight').sort((a, b) => deg(a) - deg(b) || b.dist - a.dist); ['seal', 'seal', 'relic', 'trial', 'rest'].forEach((t, i) => { if (free[i]) free[i].type = t; });
  for (const q of rooms) { q.w = q.type === 'boss' ? 1240 : 1240 + (r() * 4 | 0) * 110; q.waves = { start: 2, fight: 3, seal: 4 + (ci > 3), trial: 2 }[q.type] || 0; q.dec = []; q.alt = []; q.urn = []; q.vents = []; q.props = []; { const e = q.type === 'boss' || r() < .5; q.riv = { x: q.w * (e ? .74 + r() * .07 : .2 + r() * .07), w: 25 + r() * 12, p: r() * 6 }; } const put = (k, i) => { const R0 = { ob: 11, brazier: 9, spikes: 17, cross: 9, cage: 9, tomb: 22 }[k] || 0; for (let n = 0; n < 40; n++) { const x = 34 + r() * (q.w - 68), z = 26 + r() * (ZM - 46); if (Math.abs(x - rivX(q, z)) < q.riv.w + R0 + 10) continue; const cxd = Math.abs(x - q.w / 2), czd = Math.abs(z - MID); if (R0 && (cxd < 30 + R0 || czd < 24 + R0 || cxd < 64 && (z < 90 || z > ZM - 90) || czd < 46 && (x < 180 || x > q.w - 110) || cxd < 205 && czd < 78 || Math.abs(x - q.w * .22) < 50 && z < 70 || q.props.some(p => p.r && Math.hypot(p.x - x, (p.z - z) * 1.4) < 74))) continue; q.props.push({ k, x, z, r: R0, i, s: r() * 99 | 0 }); return; } };
    for (let i = 0; i < (q.type === 'boss' ? 5 : 4); i++) put('brazier'); if (q.type !== 'boss') { for (let i = 0; i < 6 + q.w / 160; i++) put('ob', r() * 6 | 0); for (let i = 0; i < 5; i++) put(['spikes', 'cross', 'cage', 'tomb'][r() * 4 | 0]); } for (let i = 0; i < 14; i++) put(['skull', 'bones', 'candles'][r() * 3 | 0]); const dry = o => { const d = o.x - rivX(q, o.z), m = q.riv.w + 18; if (Math.abs(d) < m) o.x += (d < 0 ? -m : m) - d; return o; }; if (q.type === 'boss') continue; for (let i = 0; i < 3 + r() * 3; i++) q.urn.push(dry({ x: 60 + r() * (q.w - 120), y: GY, z: 24 + r() * (ZM - 48), hp: 1 })); if (ci > 1 && q.type !== 'rest') for (let i = 0; i < 3 + r() * 3 + (ci > 5); i++) q.vents.push(dry({ x: 140 + r() * (q.w - 280), z: 40 + r() * (ZM - 80), o: r() * 260 | 0 })); if (q.type === 'relic') q.alt.push({ k: pick(Object.keys(RELICS)), x: q.w / 2, z: MID, t: 0 }); }
  return rooms;
}
function enterRoom(q, from) {
  const o = L.room; if (o) { o.dec = dec; o.alt = alt; o.urn = urn; } const first = !q.seen; q.seen = true; L.room = q; AW = L.w = q.w; dec = q.dec; alt = q.alt; urn = q.urn; L.vents = q.vents; E = []; pr = []; hz = []; fx = []; pt = []; orb = []; L.go = null; if (first) L.vis++;
  const nx = AW / 2; if (from) { P.x = from === 'w' ? 34 : from === 'e' ? AW - 34 : nx; P.z = from === 'n' ? 10 : from === 's' ? ZM - 8 : MID; P.f = from === 'e' ? -1 : from === 'w' ? 1 : P.f; } P.vx = P.vz = 0; if (P.st === 'atk' || P.st === 'dash') { P.st = 'idle'; P.at = null; } P.inv = Math.max(P.inv, 30); for (const c of P.cape) { c.x = P.x; c.y = P.y - 26; } zo = zoomTo(); [cam, camV] = camTo(); q.bg ??= makeRoom(q); bossE = null; L.lock = false;
  if (q.type === 'boss' && !q.cleared) { L.lock = true; spawnBoss(); saveRun(1); }
  else if (q.waves && !q.cleared) { L.lock = true; L.wave = 0; L.wait = first && q.type === 'start' ? 90 : 16; Snd.set(C().root, 1); if (q.type === 'trial') call('Provação', 0); if (q.type === 'seal') call('Quebre o selo', 0); }
  else { q.cleared = true; if (first && q.type === 'rest') { call('Descanso', 0); for (let i = 0; i < 4; i++) orb.push({ x: AW / 2 + (i - 1.5) * 30, y: GY - 40, z: MID, vx: 0, vy: -2, t: -60, k: 'hp' }); } if (first && q.type === 'relic') call('Relicário', 0); }
}
function clearRoom() {
  const q = L.room; q.cleared = true; L.lock = false; Snd.set(C().root, 0); heal(6); addScore(300); store();
  if (q.type === 'seal') { L.seals++; Snd.fx('gate'); shake = 10; call(L.seals < 2 ? 'Selo quebrado, falta um' : 'O portão do chefe abriu', 500); } else if (q.type === 'trial') { call('Provação vencida', 1000); offer(3); } else call('Sala limpa', 0);
}
function offer(n) { Object.keys(RELICS).sort(() => Math.random() - .5).slice(0, n).forEach((k, i) => alt.push({ k, x: AW / 2 + (i - (n - 1) / 2) * 140, z: MID, t: 0 })); }
const exitX = () => AW * .22;
function upLevel() {
  const q = L.room;
  // reforços chegam antes de a onda acabar; a sala só abre com todos mortos
  if (L.lock && q.type !== 'boss' && E.length <= (L.wave && L.wave < q.waves ? HORDE() * .3 : 0) && --L.wait <= 0) {
    if (L.wave >= q.waves) { clearRoom(); return; }
    let side = pick([-1, 1]); const cap = HORDE(); let b = 15 + ci * 2.2 + L.wave * 3 + loop * 2 + (q.type === 'trial' ? 1 : 0) - (q.type === 'start' ? 1 : 0); while (b >= 1 && E.length < cap) { const ty = pick(C().pool); if (ED[ty].c > b + .5) { b -= .5; continue; } b -= ED[ty].c * (q.type === 'trial' ? 1.7 : 1); side = -side; let x = P.x + side * rand(90, 380); if (x < 30 || x > AW - 30) x = clamp(P.x + (x < 30 ? 1 : -1) * rand(90, 380), 40, AW - 40); spawn(ty, x); const e = E[E.length - 1]; if (q.type === 'trial' && !e.el) { e.el = true; e.hp = e.mx = e.mx * 2; } } L.wave++; L.wait = 26;
  }
  if (L.lock || wipe || P.st === 'dead' || P.st === 'exec') return; const nx = AW / 2; let k = null;
  if (held.u && P.z < 7 && Math.abs(P.x - nx) < 30) k = 'n'; if (held.d && P.z > ZM - 4 && Math.abs(P.x - nx) < 34) k = 's'; if (Math.abs(P.z - MID) < 32) { if (held.r && P.x > AW - 18) k = 'e'; if (held.l && P.x < 20) k = 'w'; }
  if (q.type === 'boss' && L.done && L.relic && held.u && P.z < 7 && Math.abs(P.x - exitX()) < 32) { L.go = 'next'; wipe = -24; Snd.fx('gate'); return; }
  if (k && q.d[k]) { if (q.d[k].type === 'boss' && L.seals < 2) { if (T % 90 === 0) { call(`Faltam selos: ${L.seals} de 2`, 0); Snd.fx('block'); } } else { L.go = k; wipe = -24; Snd.fx('dash'); } }
}
function passDoor() { const k = L.go; L.go = null; if (k === 'next') { next(); return; } enterRoom(L.room.d[k], DIR[k][2]); wipe = 24; }

/* ---------- desenho de portões e mapa ---------- */
function arch(x, on, A, boss) {
  const b = GY + 6; g = cx; poly([[x - 34, b], [x - 34, b - 74], [x, b - 106], [x + 34, b - 74], [x + 34, b]], '#120818'); poly([[x - 31, b], [x - 31, b - 72], [x, b - 101], [x + 31, b - 72], [x + 31, b]], boss ? '#7c1838' : C().gr[2]); poly([[x - 31, b], [x - 31, b - 72], [x, b - 101], [x, b - 95], [x - 25, b - 69], [x - 25, b]], boss ? '#e04058' : C().gr[1]); poly([[x - 21, b], [x - 21, b - 64], [x, b - 84], [x + 21, b - 64], [x + 21, b]], on ? mix(A, '#120818', .35) : '#180c28');
  if (on) { for (let i = 0; i < 6; i++) { const h = (T * .8 + i * 17) % 66; R(x - 17 + i * 6, b - h, 2, 6, '#fff'); } glow(cx, x, b - 40, 66, A, .45); } else for (let i = 0; i < 5; i++) { R(x - 18 + i * 8, b - 68, 3, 68, '#786890'); R(x - 18 + i * 8, b - 68, 1, 68, '#c0b0d8'); }
  if (boss) { ell(x, b - 92, 8, 7, '#120818'); ell(x, b - 93, 7, 5, '#f8f0e0'); R(x - 3, b - 89, 7, 3, '#f8f0e0'); R(x - 4, b - 94, 3, 3, '#e02040'); R(x + 2, b - 94, 3, 3, '#e02040'); }
}
const chev = (x, y, k, c) => { g = cx; const o = Math.sin(T * .12) * 3, [dx, dy] = DIR[k], X = x + dx * o, Y = y + dy * o, p = s => [[X + dx * s, Y + dy * s], [X - dx * s * .6 - dy * s, Y - dy * s * .6 - dx * s], [X - dx * s * .6 + dy * s, Y - dy * s * .6 + dx * s]]; poly(p(14), '#120818'); poly(p(10), c); };
// caixa vista de cima: frente e tampo
function box34(x, y, w, d, h, [t, f, s]) { R(x - 1, y - h - d - 1, w + 2, h + d + 2, '#0a0412'); R(x, y - h, w, h, f); R(x, y - h - d, w, d, t); R(x, y - h, w, 1, s); R(x, y - 2, w, 2, s); }
function drawDoors(front) {
  const q = L.room, nx = AW / 2; for (const k in q.d) {
    const t = q.d[k], bs = t.type === 'boss', open = !L.lock && !(bs && L.seals < 2), A = bs ? '#ff4060' : t.seen ? C().gr[0] : '#ffe060';
    if (k === 'n' && !front) { arch(nx, open, A, bs); if (open) chev(nx, GY - 118, 'n', A); if (bs && !open) text(cx, `Selos ${L.seals}/2`, nx, GY - 112, '#ffb0c0', { al: 'c' }); }
    if (k === 's' && front) { g = cx; const y = GY + ZM + 14; cx.globalAlpha = .5; ell(nx, y - 6, 44, 9, A); cx.globalAlpha = 1; for (const s of [-1, 1]) { R(nx + s * 48 - 6, y - 34, 12, 40, '#120818'); R(nx + s * 48 - 5, y - 33, 10, 38, bs ? '#7c1838' : C().gr[2]); R(nx + s * 48 - 5, y - 33, 3, 38, bs ? '#e04058' : C().gr[1]); R(nx + s * 48 - 7, y - 38, 14, 5, A); } if (open) chev(nx, y - 14, 's', A); else for (let i = 0; i < 12; i++) R(nx - 41 + i * 7, y - 16, 2, 20, '#a898c0'); if (bs && !open) text(cx, `Selos ${L.seals}/2`, nx, y - 24, '#ffb0c0', { al: 'c' }); }
    if (k === 'e' || k === 'w') { const x = k === 'e' ? AW - 8 : 8, z = MID + (front ? 38 : -38); g = cx; if (!front) { cx.globalAlpha = .45; ell(x, GY + MID, 20, 34, A); cx.globalAlpha = 1; if (!open) for (let i = 0; i < 6; i++) R(x - 1, GY + MID - 76 + i * 13, 3, 44, i & 1 ? '#a898c0' : '#786890'); } const y = GY + z; R(x - 11, y - 44, 22, 46, '#120818'); R(x - 9, y - 42, 18, 42, bs ? '#7c1838' : C().gr[2]); R(x - 9, y - 42, 5, 42, bs ? '#e04058' : C().gr[1]); for (let i = 0; i < 3; i++) R(x - 9, y - 32 + i * 12, 18, 1, C().gr[3]); R(x - 12, y - 52, 24, 10, '#120818'); R(x - 11, y - 51, 22, 8, A); if (front && open) chev(x + (k === 'e' ? -24 : 24), GY + MID - 8, k, A); if (front && bs && !open) text(cx, `Selos ${L.seals}/2`, x + (k === 'e' ? -16 : 16), GY + MID - 52, '#ffb0c0', { al: k === 'e' ? 'r' : 'l' }); }
  }
  if (q.type === 'boss' && L.done && !front) { const on = L.relic, A = CIRCLES[(ci + 1) % 9].acc; arch(exitX(), on, A); if (on) chev(exitX(), GY - 118, 'n', A); }
}
const RCOL = { boss: '#ff3858', seal: '#ffd050', trial: '#ff8a30', relic: '#c080ff', rest: '#70f090' };
function drawMap(mx, my, cw, ch, full) {
  const c = L.room, mid = k => (Math.min(...L.map.map(q => q[k])) + Math.max(...L.map.map(q => q[k]))) / 2, ox = full ? mid('x') : c.x, oy = full ? mid('y') : c.y, X = q => mx + (q.x - ox) * cw, Y = q => my + (q.y - oy) * ch, known = q => q.seen || q.type === 'boss' && L.seals > 1 || Object.values(q.d).some(o => o.seen), ok = q => full || Math.abs(X(q) - mx) < 20 && Math.abs(Y(q) - my) < 17; g = cx; const w = cw - (full ? 14 : 4), h = ch - (full ? 12 : 4);
  for (const q of L.map) if (known(q) && ok(q)) for (const k in q.d) { const o = q.d[k]; if (known(o) && (q.seen || o.seen)) { const a = X(q), b = Y(q), s = full ? 5 : 2; R(a + DIR[k][0] * cw / 4 - s / 2 - Math.abs(DIR[k][0]) * cw / 4, b + DIR[k][1] * ch / 4 - s / 2 - Math.abs(DIR[k][1]) * ch / 4, DIR[k][0] ? cw / 2 : s, DIR[k][1] ? ch / 2 : s, '#c8b8e0'); } }
  for (const q of L.map) if (known(q) && ok(q)) { const x = X(q) - w / 2, y = Y(q) - h / 2, col = RCOL[q.type]; R(x - 1, y - 1, w + 2, h + 2, '#120818'); R(x, y, w, h, q === c ? (T % 30 < 18 ? '#ffffff' : '#80ffb0') : !q.seen ? '#5a4878' : q.cleared ? C().gr[1] : C().gr[2]); if (col && q !== c) { const s = full ? 9 : 3; R(X(q) - s / 2, Y(q) - s / 2, s, s, q.cleared ? mix(col, '#120818', .5) : col); } if (full && ROOMN[q.type]) text(cx, ROOMN[q.type], X(q), Y(q) + h / 2 + 9, col, { al: 'c' }); if (full && q.type === 'boss') text(cx, 'Chefe', X(q), Y(q) + h / 2 + 9, col, { al: 'c' }); }
}
function bigMap() { g = cx; cx.globalAlpha = .82; R(0, 0, W, H - 62, '#120818'); cx.globalAlpha = 1; text(cx, C().n, W / 2, 34, '#fff', { f: 'b', al: 'c' }); text(cx, `Selos ${L.seals}/2   Salas ${L.map.filter(q => q.seen).length}/${L.map.length}`, W / 2, 50, '#ffe060', { al: 'c' }); drawMap(W / 2, 172, Math.min(84, W / 7.4), 46, true); }

/* ---------- objetos de cena e luz ---------- */
const flame = (x, y, s, c) => { for (let i = -2; i < 3; i++) { const h = (s - Math.abs(i) * s * .3) * (.8 + .3 * Math.sin(T * .25 + i * 2 + x)); poly([[x + i * 3 - 3, y], [x + i * 3 + Math.sin(T * .2 + i) * 2, y - h], [x + i * 3 + 3, y]], i & 1 ? '#ff7a28' : c); } poly([[x - 3, y], [x, y - s * .5], [x + 3, y]], '#fff0b0'); };
// a parte parada de cada objeto é desenhada uma vez e guardada
const STILL = { brazier: 1, tomb: 1, spikes: 1, cross: 1, skull: 1, bones: 1 };
function propStill(p, x, y) {
  const D = '#120818';
  if (p.k === 'brazier') { R(x - 3, y - 30, 6, 30, D); R(x - 2, y - 30, 4, 30, '#4a4058'); R(x - 2, y - 30, 1, 30, '#8a7ca0'); poly([[x - 11, y - 38], [x + 11, y - 38], [x + 6, y - 29], [x - 6, y - 29]], D); poly([[x - 10, y - 37], [x + 10, y - 37], [x + 5, y - 30], [x - 5, y - 30]], '#5c5070'); R(x - 8, y - 2, 16, 3, D); }
  if (p.k === 'tomb') { box34(x - 22, y + 2, 44, 16, 13, BG.stone); box34(x - 25, y - 10, 50, 17, 4, BG.stone); R(x - 2, y - 28, 4, 11, BG.stone[1]); R(x - 6, y - 25, 12, 3, BG.stone[1]); }
  if (p.k === 'spikes') for (let i = 0; i < 3; i++) { const X = x + i * 13 - 13, h = 40 + (p.s * (i + 3)) % 18; R(X - 2, y - h, 4, h, D); R(X - 1, y - h, 2, h, '#5a4438'); poly([[X - 3, y - h], [X, y - h - 9], [X + 3, y - h]], '#a89cb8'); if (i !== p.s % 3) { ell(X, y - h + 7, 6, 6, D); ell(X, y - h + 6, 5, 5, '#c8bca8'); R(X - 3, y - h + 5, 2, 3, D); R(X + 1, y - h + 5, 2, 3, D); R(X - 1, y - h + 12, 1, 7, '#8c1428'); } }
  if (p.k === 'cross') { const t = (p.s % 5 - 2) * 2; limb(x, y, x + t, y - 44, 9, D); limb(x - 14 + t, y - 31, x + 14 + t, y - 33, 9, D); limb(x, y, x + t, y - 43, 6, '#4c465c'); limb(x - 13 + t, y - 31, x + 13 + t, y - 33, 6, '#4c465c'); limb(x - 2, y, x - 2 + t, y - 43, 1, '#8a809c'); }
  if (p.k === 'skull') { ell(x, y - 3, 5, 5, D); ell(x, y - 4, 4, 4, '#b8ac98'); R(x - 2, y - 4, 2, 2, D); R(x + 2, y - 4, 2, 2, D); R(x - 1, y - 1, 4, 2, '#8c8070'); }
  if (p.k === 'bones') { for (let i = 0; i < 4; i++) { const a = p.s + i * 1.3, u = Math.cos(a) * 8, v = Math.sin(a) * 2.5; limb(x - u, y - v, x + u, y + v, 3, D); limb(x - u, y - v - 1, x + u, y + v - 1, 1, '#a89c88'); } }
}
function drawProp(p) {
  const x = Math.round(p.x), y = GY + p.z, D = '#120818'; if (!vis(x)) return; g = cx;
  if (STILL[p.k] && !p.im) { const [c, k] = mkc(64, 84); g = k; propStill(p, 32, 76); p.im = c; g = cx; }
  if (p.k === 'brazier') { cx.drawImage(p.im, x - 32, Math.round(y) - 76); flame(x, y - 37, 17, C().acc); }
  if (p.r) shadow(x, p.z, p.k === 'tomb' ? 27 : p.r + 7, .4); g = cx;
  if (p.im && p.k !== 'brazier') cx.drawImage(p.im, x - 32, Math.round(y) - 76);
  if (p.k === 'ob') { const hid = P.z < p.z && P.z > p.z - 92 && Math.abs(P.x - x) < 28; if (hid) cx.globalAlpha = .45; cx.drawImage(BG.ob[p.i], x - 48, Math.round(y) - 111); cx.globalAlpha = 1; }
  if (p.k === 'cage') { const s = Math.sin(T * .02 + p.s) * 3; R(x + 17, y - 92, 6, 93, D); R(x + 18, y - 91, 4, 91, '#54404c'); R(x + 18, y - 91, 1, 91, '#8a6c74'); R(x - 6, y - 93, 30, 6, D); R(x - 5, y - 92, 28, 4, '#6a5058'); R(x + s * .5, y - 88, 1, 16, '#8c80a0'); poly([[x - 13 + s, y - 60], [x + s, y - 74], [x + 13 + s, y - 60]], D); R(x - 13 + s, y - 60, 27, 36, 'rgba(8,2,14,.6)'); ell(x + s, y - 46, 5, 5, '#b8ac98'); R(x + s - 2, y - 47, 2, 2, D); R(x + s + 2, y - 47, 2, 2, D); R(x + s - 1, y - 41, 3, 12, '#a09484'); R(x + s - 5, y - 38, 11, 2, '#a09484'); R(x + s - 4, y - 34, 9, 2, '#a09484'); for (let i = 0; i < 5; i++) R(x - 13 + s + i * 6, y - 60, 2, 36, '#5c5070'); R(x - 15 + s, y - 25, 31, 4, '#40364e'); R(x - 14 + s, y - 61, 29, 2, '#7c7090'); }
  if (p.k === 'candles') for (let i = 0; i < 3; i++) { const X = x + i * 6 - 6, h = 5 + (p.s + i * 5) % 7; R(X - 2, y - h, 4, h, D); R(X - 1, y - h, 2, h, '#d8c8a8'); R(X - 1, y - h - 3 - (T + i * 7 >> 3 & 1), 2, 3, '#ffb040'); R(X, y - h - 2, 1, 1, '#fff8d0'); }
}
// escuridão com furos de luz: herói, fogo, tiros e portões iluminam o que está em volta
// calculada em meia resolução: um quarto do custo, e os degraus combinam com o pixel art
let dkC = null, dk = null; const holes = {};
function hole(x, y, r, a) { r = Math.round(r / 16) * 8; if (r < 4) r = 8; let h = holes[r]; if (!h) { const [c, k] = mkc(r * 2, Math.round(r * 1.5)), o = g; g = k; for (let i = 7; i > 0; i--) { k.globalAlpha = .24; ell(r, r * .75, r * i / 7 | 0, r * .74 * i / 7 | 0, '#000'); } g = o; h = holes[r] = c; } dk.globalAlpha = a; dk.drawImage(h, Math.round(x / 2) - r, Math.round(y / 2 - r * .75)); }
function darkness(c, oy) {
  const w = Math.ceil(W / 2), h2 = Math.ceil(H / 2); if (!dkC || dkC.width !== w || dkC.height !== h2) [dkC, dk] = mkc(w, h2);
  dk.globalCompositeOperation = 'source-over'; dk.globalAlpha = 1; dk.clearRect(0, 0, w, h2); dk.fillStyle = 'rgba(4,1,10,.5)'; dk.fillRect(0, 0, w, h2); dk.fillStyle = 'rgba(4,1,10,.28)'; for (let i = 0; i < 5; i++) { const v = 16 - i * 3; dk.fillRect(0, 0, w, v); dk.fillRect(0, 0, v * 1.5 | 0, h2); dk.fillRect(w - (v * 1.5 | 0), 0, v * 1.5 | 0, h2); }
  dk.globalCompositeOperation = 'destination-out'; const X = x => x - c, Y = (y, z) => y + z + oy, fl = Math.sin(T * .3) * 4;
  hole(X(P.x), Y(P.y - 18, P.z), (P.fT > 0 ? 220 : 176) + fl, 1); for (const p of L.room.props) if (vis(p.x)) { if (p.k === 'brazier') hole(X(p.x), Y(GY - 34, p.z), 104 + Math.sin(T * .21 + p.s) * 8, .95); if (p.k === 'candles') hole(X(p.x), Y(GY - 8, p.z), 40, .8); }
  for (const e of E) if (vis(e.x)) hole(X(e.x), Y(e.y - e.h * .5, e.z), e.boss ? 150 : 56, e.boss ? .9 : .75); for (const p of pr) hole(X(p.x), Y(p.y, p.z), 48, .9); for (const h of hz) hole(X(h.x), Y(GY - (h.t > 0 ? 40 : 0), h.z), h.t > 0 ? 80 : 32, .85); for (const a of alt) hole(X(a.x), Y(GY - 40, a.z), 88, 1); for (const o of orb) hole(X(o.x), Y(o.y, o.z), 24, .7);
  if (!L.lock) for (const k in L.room.d) { const q = { n: [AW / 2, GY - 46], s: [AW / 2, GY + ZM], e: [AW - 10, GY + MID - 10], w: [10, GY + MID - 10] }[k]; hole(X(q[0]), q[1] + oy, 88, .9); } if (L.done) hole(X(exitX()), GY - 46 + oy, 96, 1);
  cx.drawImage(dkC, 0, 0, w * 2, h2 * 2);
}
// relâmpagos raros e névoa rente ao chão
function storm() { if (calm || mode !== 'play') return; const t = (T + ci * 131) % 760, f = t < 4 ? .3 : t > 8 && t < 12 ? .16 : 0; if (f) { cx.globalAlpha = f; cx.fillStyle = C().acc; cx.fillRect(0, 0, W, H); cx.globalAlpha = 1; } }
function mistLow(c) { g = cx; for (let i = 0; i < 12; i++) { const w = 90 + i * 11 % 70, x = (((i * 173 + T * (.15 + i % 3 * .12) - c * 1.05) % (W + 200)) + W + 200) % (W + 200) - 160, y = i * 67 % (H - 50); cx.globalAlpha = .07; R(x, y, w, 5, C().acc); R(x + 16, y - 3, w * .6, 3, C().acc); R(x + 24, y + 5, w * .5, 2, C().acc); } cx.globalAlpha = 1; }
