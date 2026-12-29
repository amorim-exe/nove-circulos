'use strict';
/* ========== base ========== */
const cv = document.getElementById('c'), cvH = document.getElementById('h'), cxW = cv.getContext('2d'), cxH = cvH.getContext('2d'), stage = document.getElementById('stage'), ov = document.getElementById('ov'), pad = document.getElementById('pad');
const GY = 230, ZM = 440, MID = ZM / 2, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let AW = 900; // largura da sala atual
// o mundo e o painel têm telas próprias: o mundo ganha resolução quando a câmera se afasta (zo), o painel fica do mesmo tamanho
let cx = cxW, zo = 1, W = 640, H = 360, gl = 194, mode = 'title', T = 0, hitstop = 0, slow = 0, shake = 0, cam = 0, camV = 0, wipe = 0, flashS = null;
let ci = 0, loop = 0, L = null, P, E = [], pr = [], hz = [], fx = [], pt = [], orb = [], urn = [], alt = [], msg = [], banner = null, bossE = null;
const SV = 'nove-circulos-1';
let save = { rec: 0, top: [], run: null, brutal: false }; try { Object.assign(save, JSON.parse(localStorage.getItem(SV) || '{}')); } catch (e) { }
for (const [k, v] of [['almas', 0], ['up', {}], ['heroes', { cav: 1 }], ['hero', 'cav']]) save[k] ??= v;
const store = () => { try { localStorage.setItem(SV, JSON.stringify(save)); } catch (e) { } };
const rand = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], sgn = v => v < 0 ? -1 : 1;
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
const C = () => CIRCLES[ci];
// Z guarda a profundidade de quem está agindo; efeitos, tiros e perigos criados nesse momento herdam esse valor.
let Z = 52, dec = [];
// a câmera segue o herói nas duas direções e mostra a mata em volta da sala
// analógico direito: look é o quanto a câmera se desloca (-1 a 1); solta, ela volta ao herói
const look = { x: 0, y: 0, tx: 0, ty: 0 };
// lt: celular deitado. A barra de baixo some e a câmera guarda margens (em unidades da tela) para os polegares
let lt = false, iL = 0, iR = 0, tj = null; const thumbs = () => lt && !pd, barH = () => thumbs() ? 0 : 34;
const camTo = () => { const w = W * zo, h = (H - barH()) * zo, b0 = GY + ZM + 56 - h; if (thumbs()) { const l = iL * zo, rr = iR * zo, mid = (w + l - rr) / 2, lo = -44 - l, hi = AW + 44 - w + rr; return [hi < lo ? AW / 2 - mid : clamp(P.x + P.f * 26 - mid, lo, hi), b0 < GY - 140 ? (b0 + GY - 140) / 2 : clamp(GY + P.z - 24 - h * .52, GY - 140, b0)]; } const a = AW + 44 - w, b = GY + ZM + 56 - h; return [a < -44 ? (AW - w) / 2 : clamp(P.x + P.f * 26 * (1 - Math.abs(look.x)) - w / 2 + look.x * w * .42, -44, a), b < GY - 96 ? (b + GY - 96) / 2 : clamp(GY + P.z - 24 - h * .52 + look.y * h * .38, GY - 96, b)]; };
// quanto mais inimigos vivos, mais longe a câmera
const zoomTo = () => { const n = E.reduce((s, e) => s + (e.boss ? 7 : 1), 0); return Math.min((W < 540 ? 1.1 : 1.4) + clamp((n - 3) * .034, 0, .6), (AW + 100) / W, (ZM + 200) / (H - barH())); };
const HORDE = () => Math.min(30, 18 + ci * 1.3 + loop * 3 | 0);
const aF = o => { o.z ??= Z; fx.push(o); }, aP = o => { o.z ??= Z; pt.push(o); }, aH = o => { o.z ??= Z; hz.push(o); }, aS = o => { o.z ??= Z; o.vz ??= 0; pr.push(o); }, aO = o => { o.z ??= Z; orb.push(o); };

/* ========== entrada ========== */
const KEY = { KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', KeyS: 'd', ArrowDown: 'd', KeyW: 'u', ArrowUp: 'u', KeyO: 'up', KeyB: 'up', Space: 'jump', KeyJ: 'atk', KeyZ: 'atk', KeyK: 'hvy', KeyX: 'hvy', KeyL: 'dash', KeyC: 'dash', ShiftLeft: 'dash', ShiftRight: 'dash', KeyI: 'cross', KeyV: 'cross', KeyU: 'fury', KeyF: 'fury', Tab: 'map', KeyE: 'abs', KeyQ: 'pun' };
const held = {}, buf = {};
const press = a => { held[a] = 1; buf[a] = 9; }, take = a => { if (buf[a] > 0) { buf[a] = 0; return 1; } return 0; };
addEventListener('keydown', e => {
  usePad(false);
  if (e.code === 'KeyM' && !e.repeat) { toggleMute(); return; }
  if ((e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) { if (mode === 'play') pause(); else if (mode === 'pause') resume(); else ov.querySelector('[data-do=back]')?.click(); return; }
  if (mode !== 'play') {
    const bs = [...ov.querySelectorAll('button')]; if (!bs.length) return; const i = bs.indexOf(document.activeElement);
    if (/^Arrow|^Key[WASD]$/.test(e.code)) { const d = /Up|Left|KeyW|KeyA/.test(e.code) ? -1 : 1; bs[(i + d + bs.length) % bs.length].focus(); e.preventDefault(); }
    if ((e.code === 'KeyJ' || e.code === 'KeyZ') && !e.repeat && uiT <= 0) (document.activeElement.tagName === 'BUTTON' ? document.activeElement : bs[0]).click();
    return;
  }
  const a = KEY[e.code]; if (a) { e.preventDefault(); if (!e.repeat) press(a); }
});
addEventListener('keyup', e => { const a = KEY[e.code]; if (a) held[a] = 0; });
addEventListener('blur', () => { for (const k in held) held[k] = 0; if (mode === 'play') pause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') pause(); });
for (const b of pad.querySelectorAll('button')) { const a = b.dataset.a; b.addEventListener('pointerdown', e => { e.preventDefault(); Snd.init(); b.classList.add('on'); press(a); try { b.setPointerCapture(e.pointerId); } catch (x) { } }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, () => { held[a] = 0; b.classList.remove('on'); }); b.addEventListener('contextmenu', e => e.preventDefault()); }
// analógico de toque: nasce onde o polegar encosta e segue o dedo se ele passar da borda
const joy = document.getElementById('joy'), jb = document.getElementById('jb'), jk = document.getElementById('jk'); let jid = null, jx = 0, jy = 0;
const JR = 46, joyOff = () => { jid = null; tj = null; for (const k of ['l', 'r', 'u', 'd']) held[k] = 0; jb.classList.remove('on'); jb.style.translate = jk.style.translate = ''; };
const joyTo = e => { const q = joy.getBoundingClientRect(), x = e.clientX - q.left, y = e.clientY - q.top; let dx = x - jx, dy = y - jy; const d = Math.hypot(dx, dy); if (d > JR) { jx += dx * (1 - JR / d); jy += dy * (1 - JR / d); dx = x - jx; dy = y - jy; }
  jb.style.translate = `${rnd(jx - jb.offsetLeft - jb.offsetWidth / 2)}px ${rnd(jy - jb.offsetTop - jb.offsetHeight / 2)}px`; jk.style.translate = `${rnd(dx)}px ${rnd(dy)}px`; const m = Math.min(1, d / JR); if (m < .18) { tj = null; for (const k of ['l', 'r', 'u', 'd']) held[k] = 0; return; } const k = Math.min(1, (m - .1) / .75) / (Math.hypot(dx, dy) || 1), vx = dx * k, vy = dy * k; tj = { x: vx, y: vy }; held.l = vx < -.3 ? 1 : 0; held.r = vx > .3 ? 1 : 0; held.u = vy < -.3 ? 1 : 0; held.d = vy > .3 ? 1 : 0; };
joy.addEventListener('pointerdown', e => { if (jid !== null) return; e.preventDefault(); Snd.init(); usePad(false); jid = e.pointerId; const q = joy.getBoundingClientRect(); jx = e.clientX - q.left; jy = e.clientY - q.top; jb.classList.add('on'); try { joy.setPointerCapture(jid); } catch (x) { } joyTo(e); });
joy.addEventListener('pointermove', e => { if (e.pointerId === jid) joyTo(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) joy.addEventListener(n, e => { if (e.pointerId === jid) joyOff(); });
// recarga nos botões redondos; Absolver e Punir só aparecem quando servem
const padB = {}, padV = {}; for (const b of pad.querySelectorAll('[data-a]')) padB[b.dataset.a] = b;
function padUI(cds) {
  for (const [k, , v] of cds) { const q = Math.ceil(clamp(v, 0, 1) * 24); if (padV[k] !== q) { padV[k] = q; padB[k].style.setProperty('--cd', q * 15 + 'deg'); padB[k].classList.toggle('rdy', k === 'fury' && !q); } }
  const t = target(), a = !t && nearAlt(), m = t ? 'ex' : a ? 'rl' : ''; if (padV.m !== m) { padV.m = m; pad.dataset.m = m; padB.abs.lastChild.textContent = a ? 'Pegar' : 'Absolver'; }
}
let gpPrev = {}, uiT = 0, gpI = -1, gpRep = 0;
// pd: o último comando veio do controle; ps: é da Sony; ana: direção do analógico
let pd = false, ps = true, ana = null, gpSeen = false; const vb = { d: 0, s: 0, c: 0 };
const LBL = { ps: { atk: 'Quadrado', hvy: 'Triângulo', jump: 'X', dash: 'Bola', up: 'L1', cross: 'R1', pun: 'L2', abs: 'R2', fury: 'R3', map: 'Create', start: 'Options' }, xb: { atk: 'X', hvy: 'Y', jump: 'A', dash: 'B', up: 'LB', cross: 'RB', pun: 'LT', abs: 'RT', fury: 'RS', map: 'View', start: 'Menu' } };
const lbl = k => LBL[ps ? 'ps' : 'xb'][k];
function usePad(v) { if (pd === v) return; pd = v; document.body.classList.toggle('gp', v); }
// vibração: a mais forte não é cortada pela mais fraca
let rbEnd = 0, rbPow = 0;
function rumble(p, ms, strong, weak) {
  const t = performance.now(), pow = strong + weak; if (save.novib || (t < rbEnd && pow < rbPow)) return; rbEnd = t + ms; rbPow = pow; if (hid) { hidRumble(ms, strong, weak); return; }
  try { const a = p && p.vibrationActuator; if (a && a.playEffect) a.playEffect('dual-rumble', { startDelay: 0, duration: ms, strongMagnitude: strong, weakMagnitude: weak })?.catch?.(() => { }); else p?.hapticActuators?.[0]?.pulse?.(Math.max(strong, weak), ms); } catch (e) { }
}
/* DualSense direto por WebHID: no Bluetooth o navegador não repassa a vibração. Formato do driver hid-playstation do Linux */
let hid = null, hidBT = false, hidSeq = 0, hidOff = 0, hidAt = -1e9, hidMsg = '';
const hidOK = () => !!navigator.hid && (document.featurePolicy ? document.featurePolicy.allowsFeature('hid') : true), HIDF = [{ vendorId: 0x054c, productId: 0x0ce6 }, { vendorId: 0x054c, productId: 0x0df2 }];
const hidPad = { index: 90, id: 'DualSense 054c (HID)', connected: true, mapping: 'standard', axes: [0, 0, 0, 0], buttons: Array.from({ length: 18 }, () => ({ pressed: false, value: 0 })) };
function crc32(a) { let c = -1; for (const v of a) { c ^= v; for (let k = 0; k < 8; k++) c = c >>> 1 ^ (c & 1 ? 0xedb88320 : 0); } return ~c >>> 0; }
function hidReport(strong, weak) {
  const d = new Uint8Array(hidBT ? 77 : 62), o = hidBT ? 2 : 0; d[o] = 3; d[o + 2] = weak * 255; d[o + 3] = strong * 255;
  if (hidBT) { d[0] = hidSeq << 4; d[1] = 0x10; hidSeq = hidSeq + 1 & 15; new DataView(d.buffer).setUint32(73, crc32([0xa2, 0x31, ...d.subarray(0, 73)]), true); } return d;
}
const hidSend = (s, w) => hid.sendReport(hidBT ? 0x31 : 2, hidReport(s, w)).catch(() => { });
function hidRumble(ms, s, w) { clearTimeout(hidOff); hidSend(s, w); hidOff = setTimeout(() => hid && hidSend(0, 0), ms); }
// depois do primeiro comando o DualSense sem fio passa a mandar o relatório completo; lê os botões dele para o controle não parar
function hidInput(e) {
  if (e.reportId !== 0x31 || e.data.byteLength < 11) return; const v = k => e.data.getUint8(k + 1), h = v(7) & 15, b0 = v(7), b1 = v(8), b2 = v(9), b = hidPad.buttons, set = (k, on, val) => { b[k].pressed = !!on; b[k].value = val ?? +!!on; }; hidAt = performance.now();
  for (let k = 0; k < 4; k++) hidPad.axes[k] = v(k) / 127.5 - 1; set(0, b0 & 32); set(1, b0 & 64); set(2, b0 & 16); set(3, b0 & 128); set(4, b1 & 1); set(5, b1 & 2); set(6, b1 & 4, v(4) / 255); set(7, b1 & 8, v(5) / 255); set(8, b1 & 16); set(9, b1 & 32); set(10, b1 & 64); set(11, b1 & 128);
  set(12, h === 7 || h < 2); set(13, h > 2 && h < 6); set(14, h > 4 && h < 8); set(15, h > 0 && h < 4); set(16, b2 & 1); set(17, b2 & 2);
}
async function hidUse(d) { if (!d) return false; if (!d.opened) await d.open(); hidBT = d.collections.some(c => (c.outputReports || []).some(q => q.reportId === 0x31)); d.addEventListener('inputreport', hidInput); hid = d; return true; }
async function hidAsk() {
  if (navigator.userActivation && !navigator.userActivation.isActive) { hidMsg = 'Clique aqui com o mouse'; return; }
  try { const l = await navigator.hid.requestDevice({ filters: HIDF }); if (await hidUse(l[0])) { hidMsg = ''; save.novib = false; store(); hidRumble(500, 1, 1); } else hidMsg = 'Nenhum controle escolhido'; } catch (e) { hid = null; hidMsg = 'Não deu certo: use o cabo USB'; }
}
if (hidOK()) { navigator.hid.getDevices().then(l => hidUse(l.find(d => HIDF.some(f => f.vendorId === d.vendorId && f.productId === d.productId)))).catch(() => { hid = null; }); navigator.hid.addEventListener('disconnect', e => { if (e.device === hid) { hid = null; hidAt = -1e9; } }); }
const hidBtn = () => gpI >= 0 && ps && !hid && hidOK() ? `<button data-do="hid" class="q">${hidMsg || 'Ativar vibração sem fio'}</button>` : '';
function readPad(p) {
  const B = i => { const q = p.buttons[i]; return !!q && (q.pressed || q.value > .4); }; let hat = [0, 0, 0, 0], m = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 17];
  if (p.mapping === 'standard') hat = [B(12), B(13), B(14), B(15)];
  else { m = [1, 2, 0, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13]; const h = p.axes[9]; if (h != null && h <= 1.05) { const k = Math.round((h + 1) * 3.5); hat = [k === 7 || k < 2, k > 2 && k < 6, k > 4 && k < 8, k > 0 && k < 4]; } } // navegador sem mapa padrão para o DualSense
  let x = p.axes[0] || 0, y = p.axes[1] || 0; const d = Math.hypot(x, y), dead = .22; if (d < dead) x = y = 0; else { const k = Math.min(1, (d - dead) / (.9 - dead)) / d; x *= k; y *= k; }
  const s = Math.hypot(x, y), b = i => B(m[i]);
  let rx = p.axes[2] || 0, ry = p.axes[p.mapping === 'standard' ? 3 : 5] || 0; const rd = Math.hypot(rx, ry); if (rd < .2) rx = ry = 0; else { const k = Math.min(1, (rd - .2) / .7) / rd; rx *= k; ry *= k; }
  return { x, y, s, rx, ry, n: { l: x < -.38 * s && s > .1 || hat[2], r: x > .38 * s && s > .1 || hat[3], u: y < -.38 * s && s > .1 || hat[0], d: y > .38 * s && s > .1 || hat[1], jump: b(0), dash: b(1), atk: b(2), hvy: b(3), up: b(4), cross: b(5), pun: b(6), abs: b(7), map: b(8) || b(10) || b(12), start: b(9), fury: b(11) } };
}
const DIRK = ['l', 'r', 'u', 'd'];
function gamepad() {
  let ls = []; try { ls = [...navigator.getGamepads()].filter(q => q && q.connected !== false && q.buttons.length > 9); } catch (e) { }
  if (hid && performance.now() - hidAt < 1500) ls = [hidPad];
  // vale o controle que mexeu por último; o mesmo DualSense pode aparecer duas vezes
  for (const q of ls) if (q.index !== gpI && (gpI < 0 || !ls.some(z => z.index === gpI) || q.buttons.some(z => z.pressed))) { gpI = q.index; break; }
  const p = ls.find(q => q.index === gpI); if (!p) { if (gpI >= 0) { gpI = -1; gpPrev = {}; ana = null; for (const k in held) held[k] = 0; usePad(false); look.tx = look.ty = 0; if (mode === 'play') pause(); } return; }
  ps = !/xbox|xinput|045e/i.test(p.id); if (!gpSeen) { gpSeen = true; if (mode === 'title' && ov.querySelector('.title')) title(); }
  const { x, y, s, rx, ry, n } = readPad(p), any = Object.values(n).some(Boolean) || rx || ry; look.tx = rx; look.ty = ry; if (any) usePad(true); ana = s > .1 && !(n.l && x > 0) ? { x, y } : null;
  if (mode === 'play') {
    for (const k in n) { if (n[k] && !gpPrev[k]) { if (k === 'start') pause(); else press(k); } if (!n[k] && gpPrev[k]) held[k] = 0; } if (mode === 'play') for (const k of DIRK) if (n[k]) held[k] = 1;
    if (P.dmgT > vb.d + .5) rumble(p, 320, 1, 1); else if (shake > vb.s + 2.5) rumble(p, 190, .8, .6); else if (P.combo > vb.c) rumble(p, 100, .35, .6); vb.d = P.dmgT; vb.s = shake; vb.c = P.combo;
  } else {
    const bs = [...ov.querySelectorAll('button')], i = bs.indexOf(document.activeElement), go = n.d || n.r ? 1 : n.u || n.l ? -1 : 0, was = gpPrev.d || gpPrev.r || gpPrev.u || gpPrev.l;
    if (go && bs.length && (!was || --gpRep <= 0)) { gpRep = was ? 8 : 22; bs[i < 0 ? 0 : (i + go + bs.length) % bs.length].focus(); }
    if (n.start && !gpPrev.start && mode === 'pause') resume(); else if ((n.jump && !gpPrev.jump || n.start && !gpPrev.start) && uiT <= 0) { gpPrev = n; (i < 0 ? bs[0] : bs[i])?.click(); return; }
    else if (n.dash && !gpPrev.dash) { if (ov.querySelector('[data-do=res]')) resume(); else ov.querySelector('[data-do=back],[data-do=pau],.panel [data-do=title]:only-child')?.click(); }
  }
  gpPrev = n;
}

/* ========== relíquias ========== */
const RELICS = {
  foice: ['Lâmina afiada', '+18% de dano da foice', '#e0e8ff'], vida: ['Coração inteiro', '+25 de vida e cura total', '#ff5070'], sede: ['Sede', 'Cada golpe devolve vida', '#e02850'],
  cruz: ['Cruz dobrada', '+2 cruzes por disparo', '#ffe070'], passo: ['Passo cortante', 'A esquiva fere inimigos', '#80f0ff'], onda: ['Onda da ceifa', 'O 4º golpe lança uma onda', '#c080ff'],
  furia: ['Brasa', '+40% de ganho de fúria', '#ff8030'], tempo: ['Ampulheta', 'O combo dura mais tempo', '#f0c890'], crit: ['Presságio', '+14% de chance de crítico', '#ffb030'],
  pele: ['Pele de pedra', '-15% de dano recebido', '#a0b0c0'], fe: ['Fé acesa', 'Cruz recarrega bem mais rápido', '#fff0b0'],
};
const rel = k => P.rel[k] || 0;

/* ========== golpes ========== */
const MV = {
  l1: { d: 18, h: [4, 9], b: [-8, 48, -48, 4], dmg: 9, kx: 1.6, a: [-150, 50], go: 2.4 }, l2: { d: 18, h: [4, 9], b: [-8, 48, -50, 4], dmg: 9, kx: 1.6, a: [70, -130], s: -1, go: 2.4 },
  l3: { d: 20, h: [5, 11], b: [-36, 52, -46, 4], dmg: 13, kx: 2.2, a: [-230, 60], go: 3 }, l4: { d: 32, h: [9, 15], b: [-14, 60, -60, 6], dmg: 24, kx: 6, ky: -3, a: [-200, 80], go: 4, big: 1 },
  hv: { d: 38, h: [14, 20], b: [-12, 64, -64, 6], dmg: 32, kx: 6, ky: -2.5, a: [-200, 75], go: 3, big: 1, hv: 1 }, wh: { d: 48, h: [7, 38], m: 8, b: [-58, 58, -46, 4], dmg: 12, kx: 1.5, a: [-180, 1080], hv: 1, big: 1 },
  up: { d: 30, h: [6, 14], b: [-12, 50, -72, 4], dmg: 16, kx: .5, ky: -8.4, a: [110, -130], s: -1, hv: 1, big: 1 },
  a1: { d: 17, h: [3, 9], b: [-14, 48, -50, 16], dmg: 9, kx: .8, ky: -2.6, a: [-150, 70], air: 1 }, a2: { d: 17, h: [3, 9], b: [-14, 48, -50, 16], dmg: 9, kx: .8, ky: -2.6, a: [90, -130], s: -1, air: 1 }, a3: { d: 24, h: [4, 14], b: [-44, 50, -52, 20], dmg: 16, kx: 4, ky: -3, a: [-250, 110], air: 1, big: 1 },
};
const NEXT = { l1: 'l2', l2: 'l3', l3: 'l4', a1: 'a2', a2: 'a3' };

/* ========== início ========== */
/* ========== almas: heróis e melhorias que ficam entre as partidas ========== */
const HERO = {
  cav: { n: 'Cavaleiro Caído', d: '100 de vida. Equilibrado e firme.', hp: 100, s: 1, c: 0 },
  ceif: { n: 'Ceifador', d: '75 de vida. Cada morte cura 2.', hp: 75, s: 1, c: 1500, out: '#8070c0' },
  exil: { n: 'Exilada', d: '85 de vida. Mais rápida, com esquiva dupla.', hp: 85, s: 1.12, c: 2500 },
};
const UPS = {
  vida: ['Carne firme', '+10 de vida por nível', [300, 600, 1000, 1600, 2400]], foice: ['Fio antigo', '+6% de dano da foice por nível', [400, 800, 1300, 2000, 3000]],
  furia: ['Rancor', 'Começa cada descida com mais fúria e a ganha mais rápido', [300, 700, 1200]], prece: ['Misericórdia', 'Absolver cura +3 por nível', [300, 700, 1200]],
  heranca: ['Herança', 'Começa a descida com uma relíquia sorteada por nível', [1500, 3500]], folego: ['Segundo fôlego', 'Uma vez por descida, volta da morte com 40% da vida', [4000]],
};
const up = k => Math.min(save.up[k] || 0, UPS[k][2].length), soul = n => { P.alm += n; save.almas += n; };
const maxHp = () => HERO[P.hero].hp + 10 * up('vida') + 25 * rel('vida');
function newPlayer() { return { hero: save.heroes[save.hero] && HERO[save.hero] ? save.hero : 'cav', alm: 0, sw: 0, d2: 0, dT: -99, x: 60, y: GY, z: MID, vz: 0, sty: 0, rec: [], last: null, lastT: 0, vx: 0, vy: 0, f: 1, hp: 100, mx: 100, mana: 100, fury: 0, fT: 0, st: 'idle', at: null, t: 0, rt: 0, jumps: 0, inv: 0, dcd: 0, cT: 0, ex: null, cape: Array.from({ length: 7 }, () => ({ x: 60, y: GY - 28 })), rel: {}, score: 0, show: 0, combo: 0, cb: 0, cbT: 0, best: 0, kills: 0, abs: 0, pun: 0, stun: 0, chain: 0, chT: 0, mk: 0, mkT: 0, time: 0, dmgT: 0, cT0: 0, stats: {} }; }
function startRun(cont) {
  P = newPlayer(); ci = 0; loop = 0; passed = !save.rec;
  if (cont && save.run) { const r = save.run; ci = r.ci; loop = r.loop; P.score = P.show = r.score; P.rel = { ...r.rel }; P.best = r.best || 0; P.kills = r.kills || 0; P.abs = r.abs || 0; P.pun = r.pun || 0; P.time = r.time || 0; P.hero = HERO[r.hero] ? r.hero : 'cav'; P.alm = r.alm || 0; P.sw = r.sw ?? up('folego'); }
  else { save.run = null; P.sw = up('folego'); for (let i = up('heranca'); i > 0; i--) { const k = pick(Object.keys(RELICS)); P.rel[k] = rel(k) + 1; } }
  look.x = look.y = 0; P.hp = P.mx = maxHp(); P.fury = 20 * up('furia');
  const bs = cont && save.run && save.run.boss; load(ci, bs); mode = 'play'; ov.hidden = true; ov.innerHTML = ''; pad.hidden = false; cv.focus?.(); for (const k in buf) buf[k] = 0;
}
let passed = false;
function load(i, atBoss) {
  ci = i; const c = C(); dec = []; E = []; pr = []; hz = []; fx = []; orb = []; urn = []; alt = []; bossE = null; BG = makeBG(ci, W, H, gl);
  L = { n: 0, ar: 0, w: AW, lock: false, wave: 0, vents: [], done: false, relic: false, wait: 0, seals: atBoss ? 2 : 0, vis: 0, go: null, room: null, map: genMap(rng(Math.random() * 1e9 | 0)) };
  P.x = 150; P.z = MID; P.vz = 0; P.y = GY - 210; P.vy = 2; P.vx = 0; P.st = 'idle'; P.at = null; P.f = 1; P.inv = 60; P.dmgT = 0; P.cT0 = P.time; wipe = 24;
  banner = { t: 0, a: c.ord + (loop ? '  +' + loop : ''), b: c.n, c: c.line }; Snd.set(c.root, 0);
  if (atBoss) { banner = null; const b = L.map.find(q => q.type === 'boss'); b.w = 1240; enterRoom(b, Object.keys(b.d)[0]); } else { enterRoom(L.map[0]); saveRun(0); }
}
function saveRun(boss) { const o = P; save.run = { ci, loop, boss, score: o.score, rel: { ...o.rel }, best: o.best, kills: o.kills, abs: o.abs, pun: o.pun, time: o.time, hero: o.hero, alm: o.alm, sw: o.sw }; store(); }

/* ========== inimigos ========== */
const ED = {
  damned: { hp: 34, s: 1.05, rg: 30, w: 10, h: 34, wd: 26, ac: 10, rc: 34, dmg: 8, c: 1, pts: 100 }, imp: { hp: 26, s: 1.3, rg: 190, w: 11, h: 34, fly: 1, wd: 40, ac: 8, rc: 60, dmg: 8, c: 1, pts: 150 },
  hound: { hp: 32, s: 2.1, rg: 95, w: 15, h: 26, wd: 24, ac: 24, rc: 40, dmg: 10, c: 1.5, pts: 180 }, knight: { hp: 62, s: .8, rg: 42, w: 11, h: 42, wd: 30, ac: 12, rc: 44, dmg: 13, c: 2, pts: 250 },
  seer: { hp: 46, s: .7, rg: 230, w: 11, h: 48, fly: 1, wd: 50, ac: 8, rc: 70, dmg: 9, c: 2, pts: 300 }, brute: { hp: 130, s: .55, rg: 48, w: 20, h: 54, wd: 46, ac: 14, rc: 56, dmg: 20, c: 3, pts: 500, armor: 40 },
};
const BA = { slam: [46, 16, 48], sweep: [36, 16, 40], fan: [36, 50, 42], breath: [46, 80, 52], columns: [36, 20, 44], waves: [42, 20, 66], leap: [26, 300, 46], charge: [48, 170, 34], rain: [36, 30, 56], coins: [40, 44, 52], skulls: [40, 30, 54], summon: [40, 10, 50], gaze: [62, 16, 58], blink: [18, 10, 4] };
const hard = () => (save.brutal ? 1.95 : 1.4) * (1 + .4 * loop), scaleHp = () => 1.85 + ci * .08 + loop * .7;
function spawn(ty, x, y, z = clamp(P.z + rand(-170, 170), 10, ZM - 8)) { const d = ED[ty], el = Math.random() < .11 + ci * .025 + loop * .1, hp = d.hp * scaleHp() * (el ? 2 : 1); E.push({ ty, d, x, z, y: d.fly ? (y || GY - rand(20, 60)) : (y || GY), vx: 0, vy: 0, f: sgn(P.x - x), hp, mx: hp, st: 'spawn', t: 0, a: rand(0, 99), cd: rand(20, 80), w: d.w, h: d.h, shield: ty === 'knight', fl: 0, poise: 0, el, dz: 0 }); }
function spawnBoss() {
  const b = BOSS[ci], hp = b.hp * 4.4 * (1 + loop * .6), x = clamp(P.x + (P.x < AW / 2 ? 330 : -330), 120, AW - 120);
  bossE = { boss: 1, z: clamp(P.z, 70, ZM - 70), ty: b.id, d: { pts: 5000 + ci * 1500, dmg: 17 + ci * 1.4, s: b.spd, fly: b.fly }, b, x, y: GY - 340, vx: 0, vy: 0, f: -1, hp, mx: hp, st: 'intro', t: 0, a: 0, w: b.w, h: b.h, fl: 0, poise: 0, dz: 0, cd: 50, show: 0, hits0: P.dmgT }; E.push(bossE);
  banner = { t: 0, a: b.t, b: b.n, boss: 1 }; Snd.set(C().root, 2);
}
const freeAt = () => E.filter(e => e.st === 'wind' || e.st === 'act').length < 5 + (ci > 1) + (ci > 4) + (ci > 6) + (E.length > 14) + (save.brutal ? 1 : 0) + loop;

function hurtE(e, dmg, kx, ky, o = {}) { const oz = Z; Z = e.z; const v = hurtE0(e, dmg, kx, ky, o); Z = oz; return v; }
// só golpe pesado e crítico travam a tela, e uma vez por golpe, não importa quantos inimigos acerte; crítico de golpe leve, no máximo uma vez por segundo
let impT = -99, impA = null;
function impact(hv) { if (!hv && T - impT < 60 && T >= impT) return; if (P.at ? impA === P.at : T - impT < 20 && T >= impT) return; impA = P.at; impT = T; hitstop = Math.max(hitstop, 6); }
function hurtE0(e, dmg, kx, ky, o = {}) {
  if (e.st === 'spawn' || e.st === 'intro' || e.ex || e.dead) return 0;
  const front = sgn(P.x - e.x) === e.f;
  if (e.st === 'dazed' && e.boss) return 0;
  if (e.shield && front && !o.hv && !['stun', 'rec', 'act'].includes(e.st)) { Snd.fx('block'); burst(e.x + e.f * 10, e.y - 24, 7, ['#fff', '#ffd050'], 3); P.vx = -P.f * 2.5; e.vx = kx * .3; return 0; }
  let crit = Math.random() < rel('crit') * .14 || o.crit; if (o.sc) dmg *= (1 + .18 * rel('foice')) * (1 + .06 * up('foice')); if (P.fT > 0) dmg *= 1.6; if (crit) dmg *= 2; if (e.boss && (e.st === 'rec' || e.st === 'stun')) dmg *= 1.3; dmg *= rand(.92, 1.08);
  const left = e.hp; e.hp -= dmg; e.fl = 5; P.last = e; P.lastT = 200; style(o.mv || 'x'); if (e.hp <= 0 && !e.boss && dmg > left * 2.2) e.over = 1; if (Math.random() < .5 || o.hv) blood(e.x + kx * 5, e.z, o.hv ? 9 : 5); if (o.hv || crit) impact(o.hv); if (o.hv) shake = Math.max(shake, 5);
  Snd.fx(o.hv || crit ? 'crunch' : 'hit'); num(e.x + rand(-8, 8), e.y - e.h - 4, Math.round(dmg), crit ? '#ff7a30' : '#ffe860', crit || o.hv);
  burst(e.x, e.y - e.h * .55, o.hv ? 14 : 8, [C().acc, '#ff3858', '#ffd0e0'], o.hv ? 5 : 3.4, sgn(kx)); aF({ k: 'star', x: e.x + rand(-6, 6), y: e.y - e.h * .55 + rand(-8, 8), t: 0, l: 7, r: rand(0, 3) });
  addCombo(1); if (P.fT <= 0) P.fury = Math.min(100, P.fury + dmg * .11 * (1 + .4 * rel('furia') + .08 * up('furia'))); P.mana = Math.min(100, P.mana + 2); if (rel('sede')) heal(.7 * rel('sede'), 1);
  if (e.shield && o.hv) { e.shield = false; stun(e, 80); aF({ k: 'txt', x: e.x, y: e.y - 56, s: 'Guarda quebrada!', c: '#80e0ff', t: 0, l: 50 }); addScore(80, e.x, e.y - 40); }
  if (e.boss) { e.poise += dmg; if (e.poise > e.mx * .2 && e.st !== 'act') { e.poise = 0; stun(e, 100); aF({ k: 'txt', x: e.x, y: e.y - e.h - 14, s: 'Atordoado!', c: '#ffe060', t: 0, l: 70 }); shake = 10; } if (e.hp <= 0) { e.hp = 0; e.st = 'dazed'; e.dz = 1e9; e.vx = 0; pr = pr.filter(p => !p.foe); hz = []; slow = 50; Snd.fx('roar'); shake = 14; } return 1; }
  if (e.hp <= 0) { kill(e, kx); return 1; }
  if (e.d.armor) { e.poise += dmg; if (e.poise < e.d.armor * scaleHp()) return 1; e.poise = 0; }
  if (!e.roll && e.hp < e.mx * .3) { e.roll = 1; if (Math.random() < .38) { e.st = 'dazed'; e.dz = 200; e.vx = kx * .5; return 1; } }
  // golpe leve não para ataque já armado, e quem apanha demais se firma e revida: só o golpe pesado interrompe
  if (o.sc && !o.hv && (e.d.fly || e.y > GY - 3)) {
    if (e.grit > 0 || e.st === 'act' || (e.st === 'wind' && e.t > e.d.wd * .5)) { e.vx = kx * .25; return 1; }
    e.ch = T - (e.lh || 0) < 60 ? e.ch + 1 : 1; e.lh = T;
    if (e.ch > (e.el ? 2 : 4)) { e.ch = 0; e.grit = 75; e.vx = 0; e.st = 'wind'; e.t = Math.round(e.d.wd * .25); return 1; }
  }
  e.vx = kx; if (ky) e.vy = ky; else if (e.y < GY - 2 && !e.d.fly) e.vy = -2.4; stun(e, o.hv ? 34 : 22); return 1;
}
function blood(x, z, r) { dec.push({ x: x + rand(-12, 12), z: clamp(z + rand(-5, 5), 0, ZM + 4), r: rand(r * .5, r), s: Math.random() }); if (dec.length > 70) dec.shift(); }
function style(n) { P.sty = Math.min(100, P.sty + (P.rec.includes(n) ? 1.2 : 8)); P.rec.push(n); if (P.rec.length > 3) P.rec.shift(); }
function stun(e, t) { if (e.st === 'dazed') return; e.st = 'stun'; e.t = t; }
function kill(e, kx = 0) {
  if (e.dead) return; e.dead = 1; P.kills++; if (P.hero === 'ceif' && P.st !== 'dead') heal(2, 1); P.mk = P.mkT > 0 ? P.mk + 1 : 1; P.mkT = 55; Snd.fx('crunch');
  addScore(e.d.pts * (e.el ? 2.5 : 1) * (e.over ? 1.5 : 1), e.x, e.y - e.h); if (e.over) aF({ k: 'over', x: e.x, y: e.y - e.h - 20, t: 0, l: 46 }); for (let i = 0; i < 4; i++) blood(e.x + kx * 6, e.z, 13); if (P.mk > 1) call(['', '', 'Duplo', 'Triplo', 'Quádruplo'][P.mk] || 'Massacre', P.mk * 150);
  burst(e.x, e.y - e.h / 2, 26, [...C().skin, C().acc, '#ff3858'], 5.5, sgn(kx)); aF({ k: 'corpse', e, x: e.x, y: e.y, vx: kx * .8 + rand(-1, 1), vy: -5, t: 0, l: 34, rv: rand(.1, .25) * sgn(kx) });
  for (let i = 0; i < (e.el ? 7 : 3); i++) aO({ x: e.x, y: e.y - e.h / 2, vx: rand(-3, 3), vy: rand(-4, -1), t: 0, k: 'soul' }); if (Math.random() < .05) aO({ x: e.x, y: e.y - 20, vx: rand(-1, 1), vy: -4, t: 0, k: 'hp' });
}

/* ========== pontuação ========== */
const mult = () => Math.min(12, 1 + (P.combo / 8 | 0)) * (P.fT > 0 ? 2 : 1), cMax = () => 190 + 80 * rel('tempo');
function addCombo(n) { const a = mult(); P.combo += n; P.cbT = cMax(); P.best = Math.max(P.best, P.combo); P.pop = 6; if (mult() > a) { P.pop = 14; Snd.fx('perfect'); } }
function addScore(v, x, y) { const q = Math.round(v * mult() * (1 + P.sty / 200) * (save.brutal ? 1.5 : 1) * (1 + loop * .5) / 10) * 10; P.score += q; if (x != null) aF({ k: 'txt', x, y: y - 8, s: '+' + fmt(q), c: '#ffe060', t: 0, l: 48 }); if (!passed && P.score > save.rec) { passed = true; call('Novo recorde!', 0); Snd.fx('absolve'); } }
function call(s, b) { msg.push({ s, t: 0 }); if (msg.length > 3) msg.shift(); if (b) addScore(b); }
const num = (x, y, s, c, big) => aF({ k: 'num', x, y, s, c, big, t: 0, l: 34, vx: rand(-.5, .5) });
function burst(x, y, n, cs, v, d = 0) { if (pt.length > 420) n = n / 3 | 0; for (let i = 0; i < n; i++) { const a = rand(0, PI * 2), q = rand(.3, 1) * v; aP({ x, y, vx: Math.cos(a) * q + d * v * .4, vy: Math.sin(a) * q - 1, l: rand(14, 38), c: pick(cs), s: pick([1, 2, 2, 3]), g: .18 }); } }
function heal(v, quiet) { P.hp = Math.min(P.mx, P.hp + v); if (!quiet) num(P.x, P.y - 44, '+' + Math.round(v), '#70ff90'); }

function hurtP(dmg, dir, o = {}) { const oz = Z; Z = P.z; const v = hurtP0(dmg, dir, o); Z = oz; return v; }
function hurtP0(dmg, dir, o = {}) {
  if (P.st === 'dead' || P.st === 'exec' || P.inv > 0 && P.st !== 'dash' || mode !== 'play') return false;
  if (P.st === 'dash') { if (!P.pf) { P.pf = 1; slow = 34; P.fury = Math.min(100, P.fury + 14); P.mana = Math.min(100, P.mana + 15); Snd.fx('perfect'); aF({ k: 'txt', x: P.x, y: P.y - 50, s: 'Esquiva perfeita', c: '#80f0ff', t: 0, l: 50 }); addScore(120); addCombo(3); } return false; }
  dmg = dmg * hard() * (P.fT > 0 ? .5 : 1) * .85 ** rel('pele'); P.hp -= dmg; P.dmgT += dmg; P.combo = P.combo >> 1; Snd.fx('hurt'); num(P.x, P.y - 40, Math.round(dmg), '#ff5060', 1); shake = 8; hitstop = 5; if (!calm) flashS = { c: '#ff2040', t: 7 }; burst(P.x, P.y - 20, 12, ['#ff3050', '#ffb0a0'], 4, dir);
  if (P.fT <= 0) { P.st = 'hurt'; P.t = 18; P.at = null; P.vx = dir * 3.6; P.vy = -3; } P.inv = 56;
  if (P.hp <= 0 && P.sw > 0) { P.sw--; P.hp = P.mx * .4; P.inv = 130; slow = 40; Snd.fx('absolve'); call('Segundo fôlego', 0); aF({ k: 'ring', x: P.x, y: P.y - 20, t: 0, l: 26, c: '#80ffd8' }); burst(P.x, P.y - 24, 40, ['#fff', '#80ffd8'], 6); }
  if (P.hp <= 0) { P.hp = 0; P.st = 'dead'; P.t = 0; P.fT = 0; P.vy = -5; slow = 70; Snd.fx('die'); Snd.set(C().root, 0); } return true;
}
const inBox = (e, x0, x1, y0, y1, z, rz = 19) => Math.abs(e.z - z) < rz + (e.boss ? 12 : 0) && e.x + e.w > x0 && e.x - e.w < x1 && e.y > y0 && e.y - e.h < y1;
const pBox = (x0, x1, y0, y1, z, rz = 15) => Math.abs(P.z - z) < rz && P.x + 6 > x0 && P.x - 6 < x1 && P.y > y0 && P.y - 34 < y1;

/* ========== jogador ========== */
function startAt(n) { const m = MV[n]; P.at = { n, m, t: 0, hit: new Set(), s: 0 }; P.st = 'atk'; if (held.l && !held.r) P.f = -1; if (held.r && !held.l) P.f = 1; Snd.fx(m.big ? 'heavy' : 'swing'); }
function upPlayer() {
  const p = P; Z = p.z; if (p.sty > 0) p.sty = Math.max(0, p.sty - (p.combo ? .05 : .4)); if (p.lastT > 0) p.lastT--; p.time++; for (const k of ['inv', 'dcd', 'fT', 'mkT', 'chT', 'stun', 'pop']) if (p[k] > 0) p[k]--; if (p.cbT > 0) { if (L.lock || T % 3 === 0) p.cbT--; if (p.cbT <= 0) p.combo = 0; }
  p.mana = Math.min(100, p.mana + .07 + .12 * rel('fe')); p.show += (p.score - p.show) * .18; if (p.score - p.show < 1) p.show = p.score;
  const gr = onG(p), mv = (held.r ? 1 : 0) - (held.l ? 1 : 0), mz = (held.d ? 1 : 0) - (held.u ? 1 : 0); if (p.st !== 'dash') p.vz *= .72; if (gr) p.jumps = 0;
  if (p.st === 'dead') { p.t++; p.vx *= .95; phys(p); if (p.t === 110) dead(); return; }
  if (p.st === 'exec') { upExec(); return; }
  if (p.stun > 0) { p.vx *= .8; phys(p); return; }
  if (p.st === 'hurt') { if (--p.t <= 0) p.st = 'idle'; p.vx *= .93; phys(p); return; }
  // interações
  const near = target(); if (near) { const a = take('abs'), b = take('pun'); if (a || b) { startExec(near, a ? 'abs' : 'pun'); return; } }
  const al = nearAlt(); if (al && (take('abs') || take('pun'))) { takeRelic(al); }
  if (p.fury >= 100 && p.fT <= 0 && take('fury')) { p.fT = 480; p.fury = 0; Snd.fx('fury'); shake = 12; hitstop = 8; aF({ k: 'ring', x: p.x, y: p.y - 20, t: 0, l: 24, c: '#ff7030' }); for (const e of [...E]) if (Math.hypot(e.x - p.x, e.z - p.z) < 150) hurtE(e, 25, sgn(e.x - p.x) * 6, -4, { hv: 1 }); call('Fúria', 0); }
  if (p.st === 'dash') { p.t--; p.vx = p.f * p.dx; p.vy = 0; if (p.t % 2 === 0) aF({ k: 'ghost', q: pose(), x: p.x, y: p.y, f: p.f, t: 0, l: 12 }); if (rel('passo')) for (const e of E) if (!p.dh.has(e) && inBox(e, p.x - 14, p.x + 14, p.y - 36, p.y, p.z)) { p.dh.add(e); hurtE(e, 12 * rel('passo'), p.f, 0, { sc: 1 }); } if (p.t <= 0) { p.st = 'idle'; p.vx = p.f * 2.5; } phys(p); return; }
  const canC = !p.at || p.at.t > p.at.m.h[1]; if (p.dcd <= 0 && (canC || p.at.t < p.at.m.h[0]) && take('dash')) { if (mv) p.f = mv; p.vz = mz * (mv ? 4.6 : 6.4); p.dx = mz && !mv ? 0 : mz ? 5.6 : 7.2; p.st = 'dash'; p.t = 12; if (T - p.dT > 45) p.d2 = 0; p.dT = T; p.dcd = p.hero === 'exil' && !p.d2 ? 13 : 32; p.d2 = p.d2 ? 0 : 1; p.at = null; p.pf = 0; p.dh = new Set(); Snd.fx('dash'); burst(p.x, p.y - 3, 6, ['#fff', C().gr[0]], 2, -p.f); phys(p); return; }
  if (p.st === 'slam') { p.vy = 11; p.vx = 0; phys(p); if (onG(p)) { p.st = 'atk'; p.at = { n: 'land', m: { d: 20, h: [0, 0], a: [80, 80], b: [0, 0, 0, 0] }, t: 1, hit: new Set() }; shake = 9; Snd.fx('slam'); ring(p.x, p.y); for (const e of [...E]) if (Math.abs(e.x - p.x) < 78 && Math.abs(e.z - p.z) < 58 && e.y > p.y - 40) hurtE(e, 26, sgn(e.x - p.x) * 3, -6, { hv: 1, sc: 1, mv: 'slam' }); breakU(p.x - 60, p.x + 60, -999, 40); } return; }
  if (p.st === 'atk') {
    const a = p.at, m = a.m; a.t++; p.vx *= gr ? .82 : .95; if (a.t === m.h[0] && m.go && gr) p.vx = p.f * m.go * (mv === p.f ? 1.6 : 1); if (m.air && a.t < m.h[1]) p.vy = Math.min(p.vy, .4); if (a.n === 'wh') { p.vx = mv * 1.8; }
    if (a.t === m.h[0]) aF({ k: 'arc', f: p.f, m, t: 0, l: m.h[1] - m.h[0] + 6 }); if (a.t === m.h[0] && a.n === 'up' && held.up) p.vy = -7;
    if (m.m && (a.t - m.h[0]) % m.m === 0) { a.hit.clear(); if (a.t < m.h[1]) Snd.fx('swing'); }
    if (a.t >= m.h[0] && a.t <= m.h[1]) { const [x0, x1, y0, y1] = m.b, X0 = p.f > 0 ? p.x + x0 : p.x - x1, X1 = p.f > 0 ? p.x + x1 : p.x - x0; for (const e of [...E]) if (!a.hit.has(e) && inBox(e, X0, X1, p.y + y0, p.y + y1, p.z, m.big ? 36 : 28)) { a.hit.add(e); hurtE(e, m.dmg, (m.m ? sgn(p.x - e.x) * -.6 : p.f) * m.kx, m.ky || 0, { hv: m.hv, sc: 1, mv: a.n }); } breakU(X0, X1, p.y + y0); for (const q of pr) if (q.foe && !q.heavy && q.x > X0 && q.x < X1 && q.y > p.y + y0 && q.y < p.y + y1 && Math.abs(q.z - p.z) < 24) { q.vz = 0; q.foe = 0; q.vx = p.f * 7; q.vy = 0; q.hom = 0; q.dmg = 22; q.life = 90; Snd.fx('block'); addScore(60, q.x, q.y); burst(q.x, q.y, 6, ['#fff', '#80f0ff'], 3); } }
    if (a.t === m.h[1] && a.n === 'l4' && rel('onda')) aS({ k: 'wave', x: p.x + p.f * 30, y: p.y - 22, vx: p.f * 7, vy: 0, r: 16, dmg: 16 * rel('onda'), life: 45, pierce: new Set() });
    if (a.t > m.h[1] + 1) { if (NEXT[a.n] && take('atk')) { startAt(NEXT[a.n]); return; } if (a.n !== 'wh' && take('hvy')) { if (!gr) { p.st = 'slam'; p.at = null; } else startAt(a.n === 'l2' || a.n === 'l3' ? 'wh' : 'hv'); phys(p); return; } if (gr && a.n !== 'up' && take('up')) { startAt('up'); return; } if (take('jump') && p.jumps < 2) { jump(gr); p.at = null; p.st = 'idle'; } }
    if (a.t >= m.d) { p.st = 'idle'; p.at = null; } phys(p); return;
  }
  // livre
  const sp = (p.fT > 0 ? 3.7 : 3.1) * HERO[p.hero].s; const an = pd ? ana : tj; p.vx += ((an ? an.x : mv) * sp - p.vx) * (gr ? .32 : .2); p.vz += ((an ? an.y : mz) * sp * .85 - p.vz) * .45; if (mv) p.f = mv; if (mv || mz) { p.rt += an ? .27 * Math.max(.4, Math.hypot(an.x, an.y)) : .27; p.st = 'run'; } else p.st = 'idle';
  if (p.jumps < 2 && take('jump')) jump(gr);
  if (gr && take('up')) startAt('up'); else if (take('atk')) startAt(gr ? 'l1' : 'a1'); else if (take('hvy')) { if (!gr) { p.st = 'slam'; Snd.fx('heavy'); } else startAt('hv'); }
  else if (p.mana >= 25 && take('cross')) { p.mana -= 25; p.cT = 16; Snd.fx('cross'); const n = 3 + 2 * rel('cruz'); for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * .16; aS({ k: 'cross', x: p.x + p.f * 14, y: p.y - 26, vx: Math.cos(a) * 6.4 * p.f, vy: Math.sin(a) * 6.4, r: 7, dmg: 11, life: 55, pierce: new Set() }); } p.vx = -p.f * 1.5; }
  if (p.cT > 0) p.cT--; if (!held.jump && p.vy < -4) p.vy += .5; phys(p);
}
function jump(gr) { P.vy = -7.6; P.jumps = gr ? 1 : 2; Snd.fx('jump'); if (!gr) aF({ k: 'ring', x: P.x, y: P.y, t: 0, l: 12, c: C().acc, sm: 1 }); }
const floorY = () => GY;
const onG = p => p.vy >= 0 && p.y >= floorY(p) - .5;
// árvores, túmulos e tochas bloqueiam o caminho
function bump(o, w) { for (const s of L.room.props) if (s.r) { const dx = o.x - s.x, dz = (o.z - s.z) * 1.6, R0 = s.r + w, d = Math.hypot(dx, dz); if (d < R0) { const k = d || 1; o.x = s.x + (d ? dx : 1) / k * R0; o.z = clamp(s.z + dz / k * R0 / 1.6, 3, ZM); } } }
function phys(p) {
  p.vy = Math.min(p.vy + .38, 11); p.x += p.vx; p.z = clamp(p.z + (p.vz || 0), 3, ZM); const fy = GY; p.y += p.vy; if (p.y >= fy && p.vy >= 0) { if (p.vy > 5 && p === P) burst(p.x, fy, 5, [C().gr[0]], 1.6); p.y = fy; p.vy = 0; }
  let a = 12, b = L.w - 10; if (L.lock) { a = L.ar * AW + 14; b = (L.ar + 1) * AW - 14; } if (p === P && p.st !== 'exec') bump(p, 6); p.x = clamp(p.x, a, b);
  if (p === P) { const c = P.cape; c[0].x = P.x - P.f * 3; c[0].y = P.y - 27; for (let i = 1; i < c.length; i++) { const q = c[i], r = c[i - 1]; q.x += -P.f * .5 + Math.sin(T * .1 + i) * .3; q.y += 1.5; const dx = q.x - r.x, dy = q.y - r.y, d = Math.hypot(dx, dy) || 1; if (d > 4) { q.x = r.x + dx / d * 4; q.y = r.y + dy / d * 4; } q.y = Math.min(q.y, P.y - 1); } }
}
const ring = (x, y) => { aF({ k: 'ring', x, y, t: 0, l: 18, c: C().acc, sm: 0, fl: 1 }); burst(x, y - 2, 18, [C().gr[0], C().gr[1], '#fff'], 4.5); };
function breakU(a, b, y = -999, rz = 22) { for (const u of urn) if (u.hp && Math.abs(u.z - P.z) < rz && u.x > a - 8 && u.x < b + 8 && y < GY) { u.hp = 0; Snd.fx('block'); burst(u.x, u.y - 9, 16, ['#e08850', '#a04838', '#ffd050'], 3.5); addScore(50, u.x, u.y - 20); for (let i = 0; i < 3; i++) aO({ x: u.x, y: u.y - 10, vx: rand(-2, 2), vy: -4, t: 0, k: 'soul' }); if (Math.random() < .35) aO({ x: u.x, y: u.y - 10, vx: 0, vy: -4, t: 0, k: 'hp' }); } }

/* execuções: absolver ou punir */
function target() { let b = null, bd = 60; for (const e of E) if (e.st === 'dazed' && !e.ex) { const d = Math.abs(e.x - P.x) - (e.boss ? 40 : 0); if (d < bd && Math.abs(e.y - P.y) < 80 && Math.abs(e.z - P.z) < 34) { bd = d; b = e; } } return b; }
function startExec(e, k) { P.st = 'exec'; P.ex = { e, k, t: 0 }; e.ex = 1; P.at = null; P.f = sgn(e.x - P.x); P.vx = 0; P.vy = 0; P.y = floorY(P); if (e.boss) slow = 0; }
function upExec() {
  const x = P.ex, e = x.e, D = e.boss ? 70 : 34; Z = e.z; P.vz = 0; P.z += (Math.min(ZM, e.z + 2) - P.z) * .25; x.t++; P.inv = 40; P.x += (e.x - P.f * (e.w + 16) - P.x) * .25; e.vx = 0;
  if (x.k === 'abs' && x.t % 2 === 0) aP({ x: e.x + rand(-e.w, e.w), y: e.y - rand(0, e.h), vx: 0, vy: -rand(1, 3), l: 30, c: pick(['#fff', '#ffe070', '#80f0ff']), s: 2, g: 0 });
  if (x.k === 'pun' && x.t === D - 8) Snd.fx('heavy');
  if (x.t < D) return;
  P.st = 'idle'; P.ex = null; shake = e.boss ? 18 : 8; hitstop = 8; const v = x.k === 'abs'; Snd.fx(v ? 'absolve' : 'punish'); aF({ k: 'ring', x: e.x, y: e.y - e.h / 2, t: 0, l: 26, c: v ? '#ffe070' : '#ff3050' });
  if (v) { P.abs++; heal(e.boss ? 60 : 10 + 3 * up('prece')); P.mana = 100; burst(e.x, e.y - e.h / 2, 40, ['#fff', '#ffe070', '#80f0ff'], 5); } else { P.pun++; P.fury = Math.min(100, P.fury + (e.boss ? 60 : 24)); burst(e.x, e.y - e.h / 2, 50, ['#ff3050', '#ff8060', C().acc], 7); }
  addCombo(5); if (e.boss) { bossDown(e, v); return; } addScore(e.d.pts * (v ? .5 : 1), e.x, e.y - e.h - 12); kill(e, P.f * 4);
}
function bossDown(e, v) {
  e.dead = 1; P.kills++; const bA = 100 + ci * 25; soul(bA); store(); call(`+${bA} almas`, 0); addScore(e.d.pts, e.x, e.y - e.h); if (P.dmgT - e.hits0 < 1) call('Chefe sem um arranhão', 5000); for (let i = 0; i < 24; i++) aO({ x: e.x + rand(-20, 20), y: e.y - rand(10, e.h), vx: rand(-4, 4), vy: rand(-6, -1), t: 0, k: i < 3 ? 'hp' : 'soul' });
  for (let i = 0; i < 6; i++) burst(e.x + rand(-30, 30), e.y - rand(0, e.h), 16, v ? ['#fff', '#ffe070', '#a0f0ff'] : ['#ff3050', '#ffb050', C().acc], 6);
  L.lock = false; L.done = L.room.cleared = true; if (L.map.every(q => q.seen)) call('Círculo inteiro explorado', 3000); bossE = null; slow = 40; if (!calm) flashS = { c: '#ffffff', t: 12 }; Snd.set(C().root, 0); Snd.fx('gate');
  const s = (P.time - P.cT0) / 60, r = P.dmgT / P.mx, pts = (r < .3 ? 3 : r < .9 ? 2 : r < 1.8 ? 1 : 0) + (s < 260 + ci * 20 ? 2 : s < 420 + ci * 30 ? 1 : 0), rk = ['D', 'C', 'B', 'A', 'S', 'S'][pts]; addScore({ D: 0, C: 200, B: 500, A: 1000, S: 2000 }[rk]); L.rank = rk; banner = { t: 0, a: 'Círculo vencido', b: 'Nota ' + rk, c: `${Math.floor(s / 60)}min ${Math.floor(s % 60)}s  ·  maior combo ${P.best}` };
  offer(3);
}
const nearAlt = () => alt.find(a => Math.abs(a.x - P.x) < 34 && Math.abs(a.z - P.z) < 34 && P.y > GY - 50);
function takeRelic(a) { Z = a.z; P.rel[a.k] = rel(a.k) + 1; if (a.k === 'vida') { P.mx += 25; P.hp = P.mx; } Snd.fx('buy'); burst(a.x, GY - 40, 40, [RELICS[a.k][2], '#fff'], 5); call(RELICS[a.k][0], 0); alt = []; if (L.room.type === 'boss') L.relic = true; }

/* ========== atualização dos inimigos ========== */
function shot(k, x, y, vx, vy, dmg, o) { aS({ k, x, y, vx, vy, r: 6, dmg, foe: 1, life: 170, ...o }); }
const aim = (e, vx) => clamp((P.z - e.z) / Math.max(12, Math.abs((P.x - e.x) / (vx || 1))), -1.5, 1.5);
const col = (x, d, dmg, c, z = P.z) => aH({ k: 'col', x: clamp(x, L.ar * AW + 14, (L.ar + 1) * AW - 14), z: clamp(z, 4, ZM), t: -d, w: 13, dmg, c: c || C().acc });
const wave = (x, dir, dmg, v = 3.6) => aH({ k: 'wave', x, dir, v, t: 0, dmg });
function upEnemy(e) {
  Z = e.z; e.a++; if (e.fl > 0) e.fl--; if (e.ex) return; const d = e.d, dx = P.x - e.x, ad = Math.abs(dx), alive = P.st !== 'dead';
  if (e.boss) return upBoss(e);
  if (e.grit > 0) e.grit--;
  if (e.st === 'spawn') { if (++e.t > 34) { e.st = 'move'; e.t = 0; burst(e.x, e.y - 10, 12, [C().acc, '#fff'], 3); } return; }
  if (e.st === 'dazed') { e.vx *= .85; if (d.fly) e.y += (GY - 4 - e.y) * .1; else phys(e); e.x += d.fly ? e.vx : 0; if (--e.dz <= 0) { e.st = 'move'; e.hp = Math.max(e.hp, e.mx * .3); } return; }
  if (e.st === 'stun') { if (d.fly) { e.x += e.vx; e.y = Math.min(GY - 2, e.y + e.vy); e.vx *= .9; e.vy *= .9; } else { e.vx *= .94; phys(e); } if (--e.t <= 0 && (d.fly || onG(e))) { e.st = 'move'; e.cd = Math.min(e.cd, 24); } clampE(e); return; }
  const sp = d.s * (1.12 + ci * .035) * (e.el ? 1.2 : 1);
  if (e.st === 'move') {
    e.f = sgn(dx); e.cd--; let go = ad > d.rg * .8 ? sgn(dx) : ad < (d.fly ? d.rg * .5 : 14) ? -sgn(dx) * .7 : 0;
    // em horda, quem ainda não vai atacar cerca o herói em vez de fazer fila
    e.sa ??= rand(0, 6.28); e.sa += .004; const ring0 = E.length > 6 && (e.cd > 12 || !freeAt()), rr = 62 + e.a % 1 * 40 + E.length * 2.4, hx = P.x + Math.cos(e.sa) * rr * 1.3 - e.x, hz0 = clamp(P.z + Math.sin(e.sa) * rr, 8, ZM - 4) - e.z; if (ring0) go = Math.abs(hx) > 12 ? sgn(hx) : 0; for (const o of E) if (o !== e && !o.boss && Math.abs(o.x - e.x) < 16) go += sgn(e.x - o.x || Math.random() - .5) * .4;
    e.vx += (go * sp - e.vx) * .12; const dz = P.z - e.z, wz = ring0 ? hz0 : dz; let gz = Math.abs(wz) > 5 ? sgn(wz) * .85 * Math.min(sp, 1.8) : 0; for (const o of E) if (o !== e && !o.boss && Math.abs(o.x - e.x) < 24 && Math.abs(o.z - e.z) < 14) gz += (e.z > o.z || (e.z === o.z && e.a > o.a) ? 1 : -1) * .5; e.z = clamp(e.z + gz, 4, ZM); if (gz && !go) e.vx *= .9; if (d.fly) { e.x += e.vx; const ty = GY - (e.ty === 'imp' ? 26 : 6) + Math.sin(e.a * .05) * 8; e.y += clamp(Math.min(GY - 4, ty) - e.y, -1.2, 1.2); } else phys(e);
    if (e.ty === 'seer' && ad < 60 && Math.random() < .03) { burst(e.x, e.y - 20, 14, ['#9a58f0', '#60ffd0'], 3); e.x = clamp(P.x + pick([-1, 1]) * rand(130, 200), L.ar * AW + 30, (L.ar + 1) * AW - 30); e.z = clamp(P.z + rand(-60, 60), 8, ZM - 4); burst(e.x, e.y - 20, 14, ['#9a58f0', '#60ffd0'], 3); }
    if (alive && e.cd <= 0 && ad < d.rg * 1.15 && Math.abs(dz) < (d.fly ? 60 : 13) && freeAt()) { e.st = 'wind'; e.t = 0; e.vx = 0; }
  } else if (e.st === 'wind') { if (e.t < d.wd * .6) e.f = sgn(dx); if (!d.fly) { e.vx *= .8; phys(e); } if (++e.t >= d.wd * .9) { e.st = 'act'; e.t = 0; e.hd = 0; act(e); } }
  else if (e.st === 'act') {
    e.t++; if (!d.fly) phys(e); if (e.ty === 'hound') e.vx = e.f * 5.4; else e.vx *= .85;
    const rg = { damned: [0, 34, -36], hound: [-8, 24, -26], knight: [-4, 46, -48], brute: [0, 58, -56] }[e.ty]; if (rg && !e.hd && e.t > 2) { const a = e.f > 0 ? e.x + rg[0] : e.x - rg[1], b = e.f > 0 ? e.x + rg[1] : e.x - rg[0]; if (pBox(a, b, e.y + rg[2], e.y + 4, e.z, e.ty === 'brute' ? 22 : 15)) { e.hd = 1; hurtP(d.dmg * (1 + ci * .05), e.f); } }
    if (e.t >= d.ac) { e.st = 'rec'; e.t = 0; }
  } else if (e.st === 'rec') { e.vx *= .85; if (!d.fly) phys(e); if (++e.t > d.rc) { e.st = 'move'; e.cd = rand(8, 38) - ci * 1.5; } }
  clampE(e);
}
function clampE(e) { if (!e.boss && !e.d.fly) bump(e, 5); e.x = clamp(e.x, L.ar * AW + 16, (L.ar + 1) * AW - 16); }
function act(e) {
  const a = Math.atan2(P.y - 18 - (e.y - 24), P.x - e.x), D = e.d.dmg * (1 + ci * .05);
  if (e.ty === 'imp') { Snd.fx('fire'); shot('fire', e.x + e.f * 10, e.y - 22, Math.cos(a) * 3.2, Math.sin(a) * 3.2, D, { vz: aim(e, 3.2) }); } if (e.ty === 'seer') { Snd.fx('fire'); if (Math.random() < .5) for (let i = -1; i < 2; i++) shot('orb', e.x, GY - 26, Math.cos(i * .4) * 2.6 * e.f, 0, D, { vz: aim(e, 2.6) + i * .7 }); else for (let i = -1; i < 2; i++) col(P.x + i * 46, 44, D, '#b070ff', P.z + rand(-14, 14)); }
  if (e.ty === 'hound') { e.vy = -3.4; e.vx = e.f * 5.4; } if (e.ty === 'knight') e.vx = e.f * 4; if (e.ty === 'damned') e.vx = e.f * 3; if (e.ty === 'brute') { shake = 7; Snd.fx('slam'); ring(e.x + e.f * 36, GY); wave(e.x + e.f * 40, e.f, D * .7); }
}
function upBoss(e) {
  const b = e.b, dx = P.x - e.x, ad = Math.abs(dx), D = e.d.dmg, A0 = L.ar * AW, A1 = A0 + AW, sp = (e.ph2 ? .66 : .8) * (save.brutal ? .88 : 1), cy = e.y - e.h * .6; e.show += (e.hp - e.show) * .1;
  if (e.st === 'intro') { e.t++; if (e.y < GY) { e.vy += .5; e.y = Math.min(GY, e.y + e.vy); if (e.y >= GY) { shake = 16; Snd.fx('slam'); ring(e.x, GY); Snd.fx('roar'); } } if (e.t > 105) { e.st = 'move'; e.t = 0; } return; }
  if (e.st === 'dazed') { e.y += (GY - e.y) * .2; return; }
  if (e.st === 'stun') { e.y += (GY - e.y) * .2; e.vx = 0; if (--e.t <= 0) { e.st = 'move'; e.cd = 20; } return; }
  if (!e.ph2 && e.hp < e.mx * .5) { e.ph2 = 1; e.st = 'wind'; e.atk = 'roar'; e.t = 0; Snd.fx('roar'); shake = 16; call(b.n + ' enfureceu', 0); for (let i = 0; i < 5 + (ci >> 1); i++) spawn(pick(C().pool.filter(q => q !== 'brute')), clamp(P.x + (i & 1 ? 1 : -1) * rand(100, 220), A0 + 40, A1 - 40)); if (!calm) flashS = { c: C().acc, t: 10 }; aF({ k: 'ring', x: e.x, y: cy, t: 0, l: 30, c: C().acc }); if (ad < 110) { P.vx = sgn(dx) * 7; } }
  if (P.st === 'dead') return;
  if (e.st === 'move') { e.f = sgn(dx); const go = ad > 70 ? sgn(dx) : ad < 34 ? -sgn(dx) : 0; e.vx += (go * e.d.s * (e.ph2 ? 1.35 : 1) - e.vx) * .1; e.x += e.vx; e.z = clamp(e.z + clamp(P.z - e.z, -1, 1) * e.d.s * 1.1, 6, ZM - 2); if (--e.cd <= 0) { const pool = e.ph2 ? [...b.a, ...b.b] : b.a; let k = pick(pool); if (k === e.last) k = pick(pool); if (k === 'summon' && E.length > 9) k = b.a[0]; if ((k === 'sweep' || k === 'slam') && (ad > 170 || Math.abs(P.z - e.z) > 34)) k = pick(pool.filter(q => q !== 'sweep' && q !== 'slam')); e.last = e.atk = k; e.st = 'wind'; e.t = 0; e.vx = 0; } }
  else if (e.st === 'wind') { const n = (e.atk === 'roar' ? 50 : BA[e.atk][0]) * sp; e.wn = n; if (e.t < n * .7) { e.f = sgn(dx); if (['charge', 'slam', 'sweep', 'breath'].includes(e.atk)) e.z = clamp(e.z + clamp(P.z - e.z, -1.7, 1.7), 6, ZM - 2); } if (e.t === 0 && e.atk === 'gaze') call('Não olhe!', 0); if (++e.t >= n) { if (e.atk === 'roar') { e.st = 'move'; e.cd = 10; } else { e.st = 'act'; e.t = 0; e.hd = 0; } } }
  else if (e.st === 'act') {
    const t = e.t++, k = e.atk, box = (a, c, u) => { const x0 = e.f > 0 ? e.x + a : e.x - c, x1 = e.f > 0 ? e.x + c : e.x - a; if (!e.hd && pBox(x0, x1, e.y - u, e.y + 4, e.z, 27)) { if (hurtP(D, e.f)) e.hd = 1; } };
    if (k === 'slam') { if (t === 3) { shake = 12; Snd.fx('slam'); ring(e.x + e.f * 50, GY); wave(e.x + e.f * 50, 1, D * .7, 3.8); wave(e.x + e.f * 50, -1, D * .7, 3.8); if (e.ph2) for (let i = 1; i < 4; i++) col(e.x + e.f * (50 + i * 52), 20 + i * 9, D * .8, null, e.z); } if (t > 2 && t < 10) box(0, 92, 90); }
    if (k === 'sweep') { if (t === 0) { Snd.fx('heavy'); e.vx = e.f * 7; } e.x += e.vx; e.vx *= .86; if (t > 1 && t < 13) box(-30, 98, 52); if (t === 14 && e.ph2 && !e.re && Math.random() < .6) { e.re = 1; e.f = sgn(dx); e.t = -14; e.hd = 0; } if (t >= 15) e.re = 0; }
    if (k === 'fan' && t % (e.ph2 ? 14 : 22) === 2) { Snd.fx('fire'); const n = 5 + (ci > 5) * 2; for (let i = 0; i < n; i++) { const q = (i - (n - 1) / 2) * .3; shot('orb', e.x + e.f * 24, GY - 24, Math.cos(q) * 3.2 * e.f, 0, D * .7, { vz: aim(e, 3.2) + Math.sin(q) * 2.2 }); } }
    if (k === 'breath') { if (t % 4 === 0) { if (t % 12 === 0) Snd.fx('fire'); const q = Math.sin(t * .09) * .55 + .12; shot('fire', e.x + e.f * 44, e.y - 48, Math.cos(q) * 5 * e.f, Math.sin(q) * 3.4, D * .6, { life: 60, vz: Math.sin(t * .13) * 1.5 }); } }
    if (k === 'columns' && t === 0) { for (let i = 0; i < (e.ph2 ? 6 : 4); i++) col(P.x + (i ? rand(-130, 130) : 0), 40 + i * 9, D, null, P.z + (i ? rand(-90, 90) : 0)); }
    if (k === 'waves' && t === 0) { const s = Math.random() < .5; let safe = Math.random() * 3 | 0; for (let w = 0; w < (e.ph2 ? 2 : 1); w++) for (let i = 0; i < AW / 52; i++) { const x = A0 + 30 + i * 52, X = (s !== !!w) ? x : A1 - (x - A0); if (i % 3 === 2) safe = clamp(safe + pick([-1, 1]), 0, 2); for (let l = 0; l < 3; l++) if (l !== safe) for (const o of [-13, 13]) col(X, 28 + i * 8 + w * 110, D * .85, null, clamp(P.z, 78, ZM - 78) - 52 + l * 52 + o); } }
    if (k === 'leap') { if (t === 0) { e.vy = -10.5; e.vx = clamp(dx / 44, -7, 7); e.lz = clamp((P.z - e.z) / 44, -4, 4); Snd.fx('dash'); } e.vy += .48; e.x += e.vx; e.z = clamp(e.z + e.lz, 6, ZM - 2); e.y += e.vy; if (e.vy > 2) box(-34, 34, 50); if (e.y >= GY) { e.y = GY; e.vx = 0; shake = 12; Snd.fx('slam'); ring(e.x, GY); wave(e.x, 1, D * .7); wave(e.x, -1, D * .7); e.lp = (e.lp || 0) + 1; if (e.ph2 && e.lp < 3) { e.t = 0; e.hd = 0; } else { e.lp = 0; e.st = 'rec'; e.t = 0; } } }
    if (k === 'charge') { if (t === 0) { Snd.fx('roar'); } e.vx = e.f * (e.ph2 ? 7.4 : 6.2); e.x += e.vx; box(-20, 58, 60); if (t % 5 === 0) { burst(e.x, GY, 4, [C().gr[0]], 2, -e.f); if (ci === 4 || e.ph2) col(e.x, 24, D * .5); } if (e.x < A0 + 44 || e.x > A1 - 44) { shake = 14; Snd.fx('slam'); burst(e.x + e.f * 40, e.y - 40, 24, [C().gr[0], '#fff'], 5); stun(e, 80); for (let i = 0; i < 3; i++) shot('rock', e.x, GY - 210 - i * 20, -e.f * rand(.5, 3), 1, D * .6, { g: .1, z: clamp(P.z + rand(-70, 70), 8, ZM) }); } }
    if (k === 'rain' && t < 28 && t % 2 === 0) { const x = t % 6 === 0 ? P.x + rand(-20, 20) : clamp(P.x + rand(-300, 300), A0 + 20, A1 - 20); aH({ k: 'drop', x, z: t % 6 === 0 ? P.z : clamp(P.z + rand(-140, 140), 4, ZM), t: -36 - t, dmg: D * .65 }); }
    if (k === 'coins' && t % 14 === 2) { Snd.fx('block'); shot('coin', e.x + e.f * 30, GY - 14, e.f * (3.4 + t * .04), t % 28 === 2 ? 0 : -5, D * .75, { vz: aim(e, 4), r: 12, g: .26, bounce: 1, heavy: 1, life: 220 }); }
    if (k === 'skulls' && t % 10 === 0) { Snd.fx('fire'); shot('skull', e.x, cy - 20, rand(-3, 3), rand(-4, -2), D * .6, { hom: .07, life: 230, r: 7 }); }
    if (k === 'summon' && t === 0) for (let i = 0; i < 5; i++) spawn(pick(C().pool.filter(q => q !== 'brute')), clamp(e.x + pick([-1, 1]) * rand(60, 160), A0 + 40, A1 - 40));
    if (k === 'gaze' && t === 0) { Snd.fx('perfect'); if (!calm) flashS = { c: '#d0ffb0', t: 12 }; if (P.f === sgn(e.x - P.x) && P.st !== 'dash') { P.stun = 62; P.st = 'idle'; P.at = null; P.inv = 0; aF({ k: 'txt', x: P.x, y: P.y - 50, s: 'Petrificado', c: '#c0d0c0', t: 0, l: 60 }); e.st = 'wind'; e.atk = 'sweep'; e.t = 0; } else addScore(300, P.x, P.y - 40); }
    if (k === 'blink') { if (t === 0) { burst(e.x, cy, 30, [C().acc, '#fff'], 5); aF({ k: 'bghost', e: { ...e }, x: e.x, y: e.y, t: 0, l: 24 }); e.x = clamp(P.x - P.f * 74, A0 + 50, A1 - 50); e.z = clamp(P.z, 6, ZM - 2); e.f = sgn(P.x - e.x); burst(e.x, cy, 30, [C().acc, '#fff'], 5); Snd.fx('dash'); } if (t >= 8) { e.st = 'wind'; e.atk = 'sweep'; e.t = 10; } }
    if (e.st === 'act' && e.t >= BA[k][1]) { e.st = 'rec'; e.t = 0; }
  } else if (e.st === 'rec') { e.vx = 0; e.y += (GY - e.y) * .3; if (++e.t > BA[e.atk][2] * sp) { e.st = 'move'; e.cd = rand(8, 30) * sp; } }
  e.x = clamp(e.x, A0 + 40, A1 - 40);
}

/* ========== fluxo: salas em map.js ========== */
function next() { if (ci === 8) { ending(); return; } load(ci + 1); }

/* ========== passo da simulação ========== */
// passos dentro do rio levantam sangue
function wade(o, every) { if (T % every || Math.abs(o.vx || 0) + Math.abs(o.vz || 0) < .5 || o.y < GY - 3 || !inRiv(o.x, o.z)) return; const z = Z; Z = o.z; burst(o.x, GY - 1, o === P ? 4 : 2, ['#b41c34', '#8c1026', '#ff6078'], 1.5); Z = z; }
function step() {
  T++; if (uiT > 0) uiT--; if (shake > 0) shake *= .86; if (shake < .4) shake = 0; if (flashS && --flashS.t <= 0) flashS = null;
  if (wipe) { wipe += wipe < 0 ? 2 : -2; if (wipe === 0 && L.go) { passDoor(); return; } }
  if (banner && ++banner.t > (banner.boss ? 110 : 190)) banner = null; for (const m of msg) m.t++; Z = P ? P.z : MID; msg = msg.filter(m => m.t < 80);
  if (hitstop > 0) { hitstop--; return; } if (slow > 0) { slow--; if (slow % 3) return; }
  for (const k in buf) if (buf[k] > 0) buf[k]--;
  upPlayer(); if (mode !== 'play') return; for (const e of [...E]) if (!e.dead) upEnemy(e); E = E.filter(e => !e.dead || (freeCv(e), 0)); upLevel();
  for (const p of pr) {
    Z = p.z; p.life--; p.z = clamp(p.z + (p.vz || 0), 0, ZM + 6); if (p.k === 'cross' || p.k === 'wave') { let t = null, bd = 170; for (const e of E) { const d = (e.x - p.x) * sgn(p.vx); if (d > 0 && d < bd && !p.pierce.has(e)) { bd = d; t = e; } } if (t) p.z += clamp(t.z - p.z, -1.3, 1.3); } if (p.g) p.vy += p.g; if (p.hom) { p.z += clamp(P.z - p.z, -.9, .9); const a = Math.atan2(P.y - 18 - p.y, P.x - p.x), s = 3; p.vx += (Math.cos(a) * s - p.vx) * p.hom; p.vy += (Math.sin(a) * s - p.vy) * p.hom; } p.x += p.vx; p.y += p.vy; if (p.bounce && p.y > GY - p.r) { p.y = GY - p.r; p.vy = -Math.abs(p.vy) * .8; }
    if (T % 3 === 0) aP({ x: p.x, y: p.y, vx: -p.vx * .1, vy: rand(-.5, .5), l: 14, c: p.foe ? pick(['#ffb040', '#ff5060']) : pick(['#fff', '#ffe070']), s: 2, g: 0 });
    if (p.foe) { if (pBox(p.x - p.r, p.x + p.r, p.y - p.r, p.y + p.r, p.z, 13)) { const was = P.st; if (hurtP(p.dmg, sgn(p.vx)) || (was !== 'dash' && P.inv <= 0)) p.life = 0; } }
    else for (const e of [...E]) if (!(p.pierce && p.pierce.has(e)) && inBox(e, p.x - p.r, p.x + p.r, p.y - p.r, p.y + p.r, p.z, 24)) { hurtE(e, p.dmg, sgn(p.vx) * 1.5, 0, { hv: p.k === 'wave', mv: p.k }); if (p.pierce) p.pierce.add(e); else { p.life = 0; break; } }
    if (p.y > GY + 2 || p.x < cam - 150 || p.x > cam + W * zo + 150) p.life = 0; if (p.life <= 0) burst(p.x, p.y, 6, ['#fff', C().acc], 2);
  } pr = pr.filter(p => p.life > 0);
  for (const h of hz) { Z = h.z; h.t++; if (h.k === 'col') { if (h.t === 0) Snd.fx('fire'); if (h.t > 0 && h.t < 22) { if (h.t % 3 === 0) burst(h.x, GY, 2, [h.c, '#fff'], 4); if (pBox(h.x - h.w, h.x + h.w, GY - 105, GY + 2, h.z, 15)) hurtP(h.dmg, sgn(P.x - h.x)); } h.end = h.t > 28; } if (h.k === 'wave') { h.x += h.dir * h.v; if (T % 2) aP({ x: h.x, y: GY - 2, vx: -h.dir, vy: rand(-3, -1), l: 12, c: C().gr[0], s: 2, g: .2 }); if (pBox(h.x - 9, h.x + 9, GY - 19, GY + 2, h.z, 24)) hurtP(h.dmg, h.dir); h.end = h.t > 130 || h.x < L.ar * AW || h.x > (L.ar + 1) * AW; } if (h.k === 'drop') { if (h.t > 0) { h.y = GY - 340 + h.t * 11; if (pBox(h.x - 7, h.x + 7, h.y - 10, h.y + 8, h.z, 12)) hurtP(h.dmg, 1); if (h.y > GY) { h.end = 1; burst(h.x, GY, 9, [C().acc, '#fff'], 3); } } } } hz = hz.filter(h => !h.end);
  for (const v of L.vents) { const t = (T + v.o) % 260; v.t = t; if (t > 214 && t < 246 && pBox(v.x - 9, v.x + 9, GY - 62, GY + 2, v.z, 13)) hurtP(9, sgn(P.x - v.x)); }
  for (const o of orb) { o.t++; if (o.t > 24) o.z += (P.z - o.z) * .12; if (o.t < 24) { o.vy += .3; o.x += o.vx; o.y = Math.min(GY - 4, o.y + o.vy); } else { const a = Math.atan2(P.y - 20 - o.y, P.x - o.x), s = Math.min(9, (o.t - 20) * .3); o.x += Math.cos(a) * s; o.y += Math.sin(a) * s; if (Math.hypot(P.x - o.x, P.y - 20 - o.y) < 12 && P.st !== 'dead') { o.end = 1; if (o.k === 'hp') { heal(12); Snd.fx('absolve'); } else { P.score += 10 * mult(); soul(1); Snd.fx('soul'); } } } } orb = orb.filter(o => !o.end);
  wade(P, 5); for (const e of E) wade(e, 9);
  for (const p of pt) { p.x += p.vx; p.y += p.vy; p.vy += p.g; p.l--; if (p.y > GY && p.g) { p.y = GY; p.vy *= -.4; p.vx *= .7; } } pt = pt.filter(p => p.l > 0);
  for (const f of fx) { f.t++; if (f.k === 'corpse') { f.x += f.vx; f.y += f.vy; f.vy += .35; } if (f.k === 'num') { f.x += f.vx; f.y -= 1.1 - f.t * .025; } if (f.k === 'txt') f.y -= .5; } fx = fx.filter(f => f.t < f.l);
  Z = P.z; const z0 = zo; zo += clamp((zoomTo() - zo) * .03, -.004, .008); cam -= (thumbs() ? (W + iL - iR) : W) * (zo - z0) / 2; camV -= (H - barH()) * (zo - z0) * .52; look.x += (look.tx - look.x) * .16; look.y += (look.ty - look.y) * .16; const c = camTo(), ck = Math.hypot(look.tx, look.ty) > .05 ? .16 : .1; cam += (c[0] - cam) * ck; camV += (c[1] - camV) * (ck + .02);
}

/* ========== menus ========== */
const show = h => { ov.innerHTML = h; ov.hidden = false; pad.hidden = true; if (jid !== null) joyOff(); for (const k in held) held[k] = 0; uiT = 24; ov.scrollTop = 0; ov.querySelector('button')?.focus({ preventScroll: true }); };
const top5 = () => save.top.length ? `<ol class="top">${save.top.map(t => `<li><b>${fmt(t.s)}</b><span>${CIRCLES[t.c].n}${t.l ? ' +' + t.l : ''}</span></li>`).join('')}</ol>` : '';
function title() {
  mode = 'title'; ci = 1; BG = makeBG(1, W, H, gl); Snd.set(47, 1); const r = save.run;
  show(`<div class="title"><h1>Nove Círculos</h1><p class="sub">Desça o inferno com uma foice. Cada círculo tem dono.</p><div class="menu">${r && (r.ci || r.loop) ? `<button data-do="cont">Continuar: ${CIRCLES[r.ci].n}</button>` : ''}<button data-do="new">Nova descida</button><button data-do="shop" class="q al">Altar das almas: ${fmt(save.almas)}</button><button data-do="diff" class="q">Dificuldade: ${save.brutal ? 'Brutal, pontos x1,5' : 'Normal'}</button><button data-do="help" class="q">Controles</button>${hidBtn()}<button data-do="mute" class="q">Som: ${Snd.muted ? 'desligado' : 'ligado'}</button></div>${gpI >= 0 ? '<p class="rec">Controle conectado</p>' : ''}${save.rec ? `<p class="rec">Recorde <b>${fmt(save.rec)}</b></p>` : ''}</div>`);
}
/* loja: abre na tela inicial e depois da morte */
let shopBack = null;
function portrait(cv, h) {
  const k = cv.getContext('2d'); k.imageSmoothingEnabled = false; const q = { hip: 0, lean: 0, f1: [6, 0], f2: [-6, 0], h1: [9, -18], h2: [5, -13], sa: -72, cape: Array.from({ length: 7 }, (_, i) => [-3 - i * 2.2, -27 + i * 3.1]) };
  sprite(k, 34, 64, 1, () => drawHero(q, h), save.heroes[h] ? { out: HERO[h].out } : { flash: '#3c2a5c', out: '#8068b0' });
}
function shop(focus) {
  if (!focus) { shopBack = mode === 'dead' ? ov.innerHTML : null; } store(); const y = focus ? ov.scrollTop : 0;
  show(`<div class="panel shop"><div class="top0"><h2>Altar das almas</h2><p class="alm"><b>${fmt(save.almas)}</b> almas</p><button data-do="back">Voltar</button></div><div class="hr">${Object.entries(HERO).map(([k, h]) => { const own = save.heroes[k], on = own && save.hero === k; return `<button data-do="hero" data-k="${k}" class="q${on ? ' on' : ''}" aria-pressed="${on}"><canvas width="76" height="68"></canvas><b>${h.n}</b><span>${h.d}</span><i class="${own || save.almas >= h.c ? '' : 'no'}">${on ? 'Escolhido' : own ? 'Escolher' : fmt(h.c) + ' almas'}</i></button>`; }).join('')}</div><div class="ups">${Object.entries(UPS).map(([k, u]) => { const n = up(k), c = u[2][n]; return `<button data-do="up" data-k="${k}" class="q"><b>${u[0]}</b><em aria-label="Nível ${n} de ${u[2].length}">${u[2].map((_, i) => `<s class="${i < n ? 'f' : ''}"></s>`).join('')}</em><span>${u[1]}</span><i class="${c && save.almas < c ? 'no' : ''}">${c ? fmt(c) + ' almas' : 'Completo'}</i></button>`; }).join('')}</div><p class="nt">${shopBack && save.run ? 'O herói novo entra na próxima descida. As melhorias já valem ao tentar de novo.' : save.run ? 'O herói novo entra na próxima descida. As melhorias valem também ao continuar.' : 'Inimigos e chefes soltam almas. Elas ficam com você mesmo quando você cai.'}</p></div>`);
  ov.querySelectorAll('[data-do=hero]').forEach(b => portrait(b.querySelector('canvas'), b.dataset.k)); if (!focus) ov.querySelector('.hr .on')?.focus({ preventScroll: true }); else { ov.scrollTop = y; ov.querySelector(focus)?.focus({ preventScroll: true }); uiT = 6; }
}
function buy(b, isHero) {
  const k = b.dataset.k, sel = `[data-do=${b.dataset.do}][data-k=${k}]`; if (isHero && save.heroes[k]) { save.hero = k; Snd.fx('ui'); shop(sel); return; }
  const c = isHero ? HERO[k].c : UPS[k][2][up(k)]; if (!c || save.almas < c) { Snd.fx('block'); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return; }
  save.almas -= c; if (isHero) { save.heroes[k] = 1; save.hero = k; } else save.up[k] = up(k) + 1; Snd.fx('buy'); shop(sel);
}
const goBack = () => { if (shopBack) { const h = shopBack; shopBack = null; show(h); ov.querySelector('[data-do=shop]')?.replaceChildren('Gastar almas: ' + fmt(save.almas)); } else title(); };
const CTRL = [['Andar nas 4 direções', 'WASD ou setas'], ['Pular, pulo duplo', 'Espaço'], ['Foice, 4 golpes', 'J ou Z'], ['Golpe pesado, quebra escudo', 'K ou X'], ['Lançar para o ar', 'O ou B'], ['Girar a foice', 'J J K'], ['Mergulho', 'K no ar'], ['Esquiva', 'L, C ou Shift'], ['Cruz', 'I ou V'], ['Fúria, pontos em dobro', 'U ou F'], ['Absolver: cura', 'E'], ['Punir: pontos e fúria', 'Q'], ['Ver o mapa', 'Tab'], ['Pausa, som', 'Esc, M']];
const CTRLP = () => [['Andar em qualquer direção', 'Analógico ou direcional'], ['Olhar em volta', 'Analógico direito'], ['Pular, pulo duplo', lbl('jump')], ['Foice, 4 golpes', lbl('atk')], ['Golpe pesado, quebra escudo', lbl('hvy')], ['Lançar para o ar', lbl('up')], ['Girar a foice', `${lbl('atk')} 2x, ${lbl('hvy')}`], ['Mergulho', `${lbl('hvy')} no ar`], ['Esquiva', lbl('dash')], ['Cruz', lbl('cross')], ['Fúria, pontos em dobro', ps ? 'R3 (apertar o direito)' : 'RS (apertar o direito)'], ['Absolver: cura', lbl('abs')], ['Punir: pontos e fúria', lbl('pun')], ['Ver o mapa', ps ? 'Create, L3 ou touchpad' : 'View ou LS'], ['Pausa', lbl('start')]];
function help(back) { const CL = pd || gpI >= 0 ? CTRLP() : CTRL; show(`<div class="panel"><h2>Controles</h2><dl>${CL.map(c => `<div><dt>${c[0]}</dt><dd>${c[1]}</dd></div>`).join('')}</dl><p>Ache os dois selos para abrir o portão do chefe. Alinhe com o inimigo na profundidade para acertar. Quem brilha em vermelho se firmou e vai revidar: esquive ou use o golpe pesado. Golpes seguidos e variados sobem o multiplicador e o estilo. Levar dano corta o combo pela metade. ${gpI >= 0 ? 'Controle conectado.' : 'Para jogar no controle, ligue o cabo ou o Bluetooth e aperte qualquer botão.'}</p><div class="menu"><button data-do="${back}">Voltar</button></div></div>`); }
function pause() { if (mode !== 'play' || P.st === 'dead') return; mode = 'pause'; pauseUI(); }
function pauseUI() { const rs = Object.keys(P.rel); show(`<div class="panel"><h2>Pausa</h2><p>${C().n}. ${fmt(P.score)} pontos.</p>${rs.length ? `<p class="rel">${rs.map(k => `<span style="--c:${RELICS[k][2]}">${RELICS[k][0]}${P.rel[k] > 1 ? ' x' + P.rel[k] : ''}</span>`).join('')}</p>` : ''}<div class="menu"><button data-do="res">Voltar ao jogo</button><button data-do="helpP" class="q">Controles</button><button data-do="muteP" class="q">Som: ${Snd.muted ? 'desligado' : 'ligado'}</button>${gpI >= 0 ? `<button data-do="vib" class="q">Vibração: ${save.novib ? 'desligada' : 'ligada'}</button>` : ''}${hidBtn()}<button data-do="title" class="q">Sair para o início</button></div></div>`); }
function resume() { ov.hidden = true; ov.innerHTML = ''; pad.hidden = false; mode = 'play'; }
function record() { const old = save.rec, s = Math.round(P.score), nw = s > old; save.rec = Math.max(old, s); save.top.push({ s, c: ci, l: loop }); save.top.sort((a, b) => b.s - a.s); save.top = save.top.slice(0, 5); store(); return [old, nw]; }
function dead() {
  mode = 'dead'; const s = P.score, [old, nw] = record();
  show(`<div class="panel"><h2>Você caiu ${bossE ? 'para ' + bossE.b.n : 'em ' + C().n}</h2><p class="score">${fmt(s)}</p><p>${nw ? (old ? 'Novo recorde. O antigo era ' + fmt(old) + '.' : 'Seu primeiro recorde.') : 'Faltaram ' + fmt(old - s) + ' pontos para o recorde.'}${bossE ? ` ${bossE.b.n} ainda tinha ${Math.max(1, Math.ceil(bossE.hp / bossE.mx * 100))}% de vida.` : ''}</p><p>${P.kills} derrotados, combo de ${P.best}, ${P.abs} absolvidos, ${P.pun} punidos. ${fmt(P.alm)} almas colhidas nesta descida.</p><div class="menu"><button data-do="cont">${bossE ? 'Enfrentar ' + bossE.b.n : 'Tentar ' + C().n} de novo</button><button data-do="shop" class="q al">Gastar almas: ${fmt(save.almas)}</button><button data-do="new" class="q">Nova descida</button><button data-do="title" class="q">Início</button></div>${top5()}</div>`);
}
function ending() {
  mode = 'end'; const [old, nw] = record(), a = P.abs >= P.pun; loop++; save.run = { ci: 0, loop, score: P.score, rel: { ...P.rel }, best: P.best, kills: P.kills, abs: P.abs, pun: P.pun, time: P.time, hero: P.hero, alm: P.alm, sw: up('folego') }; store();
  show(`<div class="panel"><h2>${a ? 'E então, as estrelas' : 'O trono estava vazio'}</h2><p>${a ? 'Você soltou mais almas do que quebrou. A saída era para cima, o tempo todo.' : 'Você puniu mais do que perdoou. O inferno notou, e precisa de um dono.'}</p><p class="score">${fmt(P.score)}</p><p>${nw ? 'Novo recorde.' : 'Recorde: ' + fmt(save.rec) + '.'} Descida em ${Math.floor(P.time / 3600)} min, combo de ${P.best}, ${P.kills} derrotados.</p><div class="menu"><button data-do="cont">Descer de novo, mais fundo</button><button data-do="title" class="q">Início</button></div>${top5()}</div>`);
}
const toggleMute = () => { Snd.mute(); if (mode === 'title' && ov.querySelector('.title')) title(); if (mode === 'pause') pauseUI(); };
ov.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; Snd.init(); Snd.fx('ui'); const d = b.dataset.do;
  ({ shop: () => shop(), back: goBack, hero: () => buy(b, 1), up: () => buy(b), new: () => startRun(false), cont: () => startRun(true), diff: () => { save.brutal = !save.brutal; store(); title(); ov.querySelector('[data-do=diff]').focus(); }, vib: () => { save.novib = !save.novib; store(); pauseUI(); ov.querySelector('[data-do=vib]').focus(); rbEnd = 0; rumble([...navigator.getGamepads()].find(q => q && q.index === gpI), 400, 1, 1); }, hid: async () => { await hidAsk(); if (mode === 'title') title(); else if (mode === 'pause') pauseUI(); ov.querySelector(hidMsg ? '[data-do=hid]' : 'button')?.focus(); }, help: () => help('title'), helpP: () => help('pau'), pau: pauseUI, title, res: resume, mute: () => { toggleMute(); ov.querySelector('[data-do=mute]').focus(); }, muteP: () => { toggleMute(); ov.querySelector('[data-do=muteP]').focus(); } })[d]();
});
document.getElementById('pb').addEventListener('click', () => pause());
// tocar ou clicar no minimapa abre e fecha o mapa
cv.addEventListener('pointerdown', e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H; if (mode === 'play') held.map = !held.map && x > W - 66 && y < 78 ? 1 : 0; });

/* ========== tela e laço ========== */
let touch = matchMedia('(pointer:coarse)').matches; document.body.classList.toggle('touch', touch);
addEventListener('touchstart', () => { if (!touch) { touch = true; document.body.classList.add('touch'); fit(); } }, { passive: true });
function fit() {
  const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; const a = w / h; let nw, nh; lt = touch && a > 1; document.body.classList.toggle('lt', lt); if (lt) { nw = clamp(rnd(360 * a), 600, 860); nh = a < 600 / 360 ? rnd(600 / a) : 360; } else if (a >= 1.5) { nh = 360; nw = clamp(rnd(360 * a), 540, 676); } else { nw = clamp(rnd(360 * a), 430, 540); nh = clamp(rnd(nw / a), 360, 420); }
  if (nw !== W || nh !== H || cvH.width !== nw) { W = nw; H = nh; gl = H - 166; cv.width = cvH.width = W; cv.height = cvH.height = H; cxW.imageSmoothingEnabled = cxH.imageSmoothingEnabled = false; BG = makeBG(ci, W, H, gl); if (L && L.room) [cam, camV] = camTo(); }
  const s = Math.min(w / W, h / H); iL = rnd(100 / s); iR = rnd(200 / s); cv.style.width = cvH.style.width = Math.floor(W * s) + 'px'; cv.style.height = cvH.style.height = Math.floor(H * s) + 'px';
}
const ro = new ResizeObserver(fit); ro.observe(stage);
let last = 0, acc = 0, fps = 0, fpsN = 0, fpsT = 0; // fps: quadros desenhados de verdade, medidos a cada meio segundo
function frame(t) { requestAnimationFrame(frame); const d = Math.min(60, t - last); last = t; acc += d; gamepad(); Snd.tick(); let n = 0; while (acc >= 16.6 && n < 4) { acc -= 16.6; n++; if (mode === 'play') step(); else if (uiT > 0) uiT--; } if (n > 3) acc = 0; if (n && (mode === 'play' || mode === 'title')) { render(); fpsN++; } if (t - fpsT >= 500) { fps = Math.min(60, rnd(fpsN * 1000 / (t - fpsT))); fpsN = 0; fpsT = t; } }
for (const c of pad.querySelectorAll('canvas')) { g = c.getContext('2d'); ICON[c.parentNode.dataset.a](13, 13); }
P = newPlayer(); fit(); title(); requestAnimationFrame(frame);
if (document.fonts) Promise.all(['16px VT323', '20px "Jersey 10"', '24px "Jacquard 24"'].map(f => document.fonts.load(f, 'Áção'))).then(() => tcache.clear()).catch(() => { });
