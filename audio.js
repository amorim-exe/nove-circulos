'use strict';
// Som e música sintetizados com WebAudio, sem arquivos. As trilhas de rock são composições originais deste jogo.
const Snd = (() => {
  let ac, out, mus, nb, gtL, gtR, lead, bassB, next = 0, step = 0, root = 45, heat = 0, muted = false;
  const f = n => 440 * 2 ** ((n - 69) / 12);
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume(); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    ac = new A(); const cp = ac.createDynamicsCompressor(); cp.connect(ac.destination);
    out = ac.createGain(); out.gain.value = muted ? 0 : .5; out.connect(cp);
    mus = ac.createGain(); mus.gain.value = .5; mus.connect(out);
    // guitarras: osciladores entram num barramento distorcido e passam por um "gabinete" de filtros
    const amp = (drive, pan, vol, cut) => { const i = ac.createGain(), s = ac.createWaveShaper(), h = ac.createBiquadFilter(), l = ac.createBiquadFilter(), l2 = ac.createBiquadFilter(), m = ac.createBiquadFilter(), v = ac.createGain(), p = ac.createStereoPanner(), c = new Float32Array(2049); for (let q = 0; q < 2049; q++) { const x = q / 1024 - 1; c[q] = Math.tanh(x * drive) * .9 + Math.tanh(x * drive * .4 + .2) * .1 - .02; } s.curve = c; s.oversample = '2x'; h.type = 'highpass'; h.frequency.value = 85; l.type = l2.type = 'lowpass'; l.frequency.value = cut; l2.frequency.value = cut * 1.25; m.type = 'peaking'; m.frequency.value = 750; m.gain.value = -4; v.gain.value = vol; p.pan.value = pan; i.connect(s); s.connect(h); h.connect(m); m.connect(l); l.connect(l2); l2.connect(v); v.connect(p); p.connect(mus); return i; };
    gtL = amp(16, -.75, .3, 3300); gtR = amp(16, .75, .3, 3000); bassB = amp(5, 0, .4, 900); lead = amp(12, .12, .2, 3800);
    const dl = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain(); dl.delayTime.value = .33; fb.gain.value = .35; wet.gain.value = .07; lead.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(mus);
    nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // chuva: ruído contínuo e baixo, um grave de fundo e um chiado agudo
    const rb = ac.createBuffer(2, ac.sampleRate * 5, ac.sampleRate); for (let c = 0; c < 2; c++) { const w = rb.getChannelData(c), F = ac.sampleRate / 4 | 0, N = w.length; const x = new Float32Array(N + F); for (let i = 0; i < N + F; i++) x[i] = (Math.random() * 2 - 1) * (Math.random() < .002 ? 2.2 : .6); for (let i = 0; i < N; i++) { const k = i < F ? i / F : 1; w[i] = x[i] * Math.sqrt(k) + (i < F ? x[N + i] * Math.sqrt(1 - k) : 0); } }
    const rs = ac.createBufferSource(); rs.buffer = rb; rs.loop = true; for (const [ty, fr, v] of [['lowpass', 700, .5], ['bandpass', 5200, .16]]) { const fl = ac.createBiquadFilter(), q = ac.createGain(); fl.type = ty; fl.frequency.value = fr; q.gain.value = v; rs.connect(fl); fl.connect(q); q.connect(out); } rs.start();
    next = ac.currentTime + .1;
  }
  function tone(a, b, d, v, type = 'square', when = 0, dst = out, atk = .004) {
    const t = ac.currentTime + when, o = ac.createOscillator(), q = ac.createGain(); o.type = type;
    o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, b), t + d);
    q.gain.setValueAtTime(.0001, t); q.gain.linearRampToValueAtTime(v, t + atk); q.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(q); q.connect(dst); o.start(t); o.stop(t + d + .02);
  }
  function noise(d, v, fr, fr2, type = 'bandpass', when = 0, dst = out) {
    const t = ac.currentTime + when, s = ac.createBufferSource(), fl = ac.createBiquadFilter(), q = ac.createGain(); s.buffer = nb;
    fl.type = type; fl.Q.value = 1; fl.frequency.setValueAtTime(fr, t); fl.frequency.exponentialRampToValueAtTime(Math.max(30, fr2), t + d);
    q.gain.setValueAtTime(v, t); q.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(fl); fl.connect(q); q.connect(dst); s.start(t, Math.random() * .5); s.stop(t + d + .02);
  }
  const FX = {
    swing() { noise(.13, .35, 900, 3200); }, heavy() { noise(.26, .5, 400, 2200); tone(130, 60, .2, .2, 'sawtooth'); },
    hit() { noise(.09, .7, 1800, 300, 'lowpass'); tone(220, 70, .1, .35); }, crunch() { noise(.2, .9, 1400, 120, 'lowpass'); tone(150, 38, .24, .5); },
    block() { tone(1500, 1100, .12, .2); tone(2300, 1900, .09, .12, 'triangle'); }, jump() { tone(220, 480, .11, .14); }, dash() { noise(.18, .4, 3000, 500); },
    hurt() { tone(300, 80, .25, .35, 'sawtooth'); noise(.15, .5, 700, 200, 'lowpass'); }, cross() { [72, 76, 79, 84].forEach((n, i) => tone(f(n), f(n), .3, .13, 'triangle', i * .03)); },
    soul() { tone(900, 1500, .07, .06, 'triangle'); }, slam() { noise(.4, 1, 500, 40, 'lowpass'); tone(100, 28, .4, .7, 'sine'); }, fire() { noise(.3, .4, 500, 1600); },
    absolve() { [60, 64, 67, 72, 76, 79].forEach((n, i) => tone(f(n), f(n), .9, .1, 'triangle', i * .07)); }, punish() { noise(.4, .9, 900, 60, 'lowpass'); [48, 47, 42].forEach((n, i) => tone(f(n), f(n - 5), .4, .25, 'sawtooth', i * .06)); },
    fury() { tone(70, 420, .6, .4, 'sawtooth'); noise(.7, .6, 200, 3000); }, perfect() { tone(1200, 2400, .25, .16, 'triangle'); }, roar() { tone(95, 45, .9, .5, 'sawtooth'); tone(101, 40, .9, .4, 'square'); noise(.9, .5, 400, 90, 'lowpass'); },
    buy() { [67, 71, 74, 79].forEach((n, i) => tone(f(n), f(n), .2, .12, 'square', i * .05)); }, ui() { tone(520, 660, .06, .08); }, die() { [57, 56, 53, 45].forEach((n, i) => tone(f(n), f(n - 1), .6, .25, 'sawtooth', i * .22)); }, gate() { [45, 52, 57, 60, 64].forEach((n, i) => tone(f(n), f(n), 1.2, .1, 'sawtooth', i * .08)); },
  };
  // Riffs em semicolcheias: número = nota abafada, letra = acorde aberto (A = 0 semitons, B = 1...), ponto = segura.
  const SONG = {
    45: { bpm: 104, a: ['A...0.0.D...C...', 'A...0.0.G...F...'], b: [0, -4, 3, -2], m: [12, 15, 14, 7] },   // Limbo
    47: { bpm: 126, a: ['0.0.D.0.0.F.0.D.', '0.0.D.0.0.C.B...'], b: [0, 3, -4, 1], m: [19, 15, 13, 12] },    // Luxúria
    43: { bpm: 92, a: ['A..0..A..0..D.C.', 'A..0..A..0..B...'], b: [0, 1, -2, 1], m: [12, 13, 7, 6] },         // Gula
    48: { bpm: 134, a: ['00.00.D.00.00.F.', '00.00.D.00.00.B.'], b: [0, -4, -2, 3], m: [15, 12, 19, 17] },   // Ganância
    41: { bpm: 166, a: ['0000B.000000D.C.', '0000B.000000G.F.'], b: [0, 1, 3, 1], m: [12, 13, 15, 18] },     // Ira
    46: { bpm: 146, a: ['0.000.00D.00B.00', '0.000.00G.00H.00'], b: [0, -4, 1, 3], m: [20, 19, 15, 13] },   // Heresia
    42: { bpm: 156, a: ['0.000.000.00D.B.', '0.000.000.00G.F.'], b: [0, 3, 1, -2], m: [12, 18, 17, 13] },   // Violência
    44: { bpm: 138, a: ['0..0..0..0..G.F.', '0..0..0..0..B.D.'], b: [0, 6, 1, 5], m: [18, 13, 19, 12] },     // Fraude
    40: { bpm: 84, a: ['A.......0.0.0.B.', 'A.......0.0.G.F.'], b: [0, -4, 1, -5], m: [12, 8, 13, 7] },        // Traição
  };
  function str(dst, n, cents, t, dur, v, mute) { const o = ac.createOscillator(), q = ac.createGain(); o.type = 'sawtooth'; o.frequency.value = f(n); o.detune.value = cents; q.gain.setValueAtTime(.0001, t); q.gain.linearRampToValueAtTime(v, t + .004); if (mute) q.gain.exponentialRampToValueAtTime(.0008, t + dur); else { q.gain.setTargetAtTime(v * .5, t + .02, dur * .7); q.gain.setTargetAtTime(.0001, t + dur * .94, .012); } let e = o; if (mute) { const l = ac.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(1500, t); l.frequency.exponentialRampToValueAtTime(260, t + dur); o.connect(l); e = l; } e.connect(q); q.connect(dst); o.start(t); o.stop(t + dur + .08); }
  function chord(n, t, dur, mute, v = 1) { for (const [b, c] of [[gtL, -7], [gtR, 6]]) { str(b, n, c, t, dur, .3 * v, mute); str(b, n + 7, c * -.6, t, dur, .22 * v, mute); if (!mute) str(b, n + 12, c * .5, t, dur, .15 * v, mute); } }
  const kick = (w, v = 1) => { tone(165, 42, .16, .95 * v, 'sine', w, mus, .001); noise(.018, .5 * v, 3500, 1500, 'highpass', w, mus); };
  const snare = (w, v = 1) => { noise(.19, .75 * v, 1900, 1100, 'bandpass', w, mus); noise(.09, .35 * v, 5000, 3500, 'highpass', w, mus); tone(230, 150, .1, .42 * v, 'triangle', w, mus, .001); };
  const hat = (w, open) => noise(open ? .16 : .035, open ? .17 : .13, 8500, 7500, 'highpass', w, mus), crash = w => noise(1.3, .3, 6500, 4200, 'highpass', w, mus), tom = (w, p) => tone(p, p * .5, .22, .7, 'sine', w, mus, .001);
  // heat: 0 explorando, 1 combate, 2 chefe
  function tick() {
    if (!ac || ac.state !== 'running') return; if (next < ac.currentTime - .3) next = ac.currentTime + .05;
    while (next < ac.currentTime + .18) {
      const g = SONG[root] || SONG[45], t = next, w = t - ac.currentTime, S = 15 / (g.bpm * (heat === 2 ? 1.07 : 1)), s = step & 15, bar = step >> 4, sec = (bar >> 2) % 4, inB = sec === 2 || (heat === 2 && sec === 3), lo = root - 5, fast = g.bpm > 130;
      if (!heat) { // clima: guitarra limpa em arpejo, acorde longo distorcido e bateria arrastada
        const c = g.b[bar & 3]; if (s === 0) { chord(lo + c, t, S * 15, false, .13); str(bassB, lo - 12 + c + (lo + c < 38 ? 12 : 0), 0, t, S * 14, .4); }
        if (s % 2 === 0) { const n = root + 12 + c + [0, 7, 12, 15, 14, 12, 7, 3][s >> 1]; tone(f(n), f(n), S * 5, .11, 'triangle', w, mus); tone(f(n) * 2, f(n) * 2, S * 2, .025, 'sine', w, mus); }
        if (s === 0 || s === 10) kick(w, .7); if (s === 8) snare(w, .55); if (s % 4 === 0) hat(w); if (sec === 3 && (bar & 3) === 3 && s > 11) tom(w, 190 - (s - 12) * 28);
      } else {
        if (inB) { const c = g.b[bar & 3]; if (s === 0 || s === 6 || s === 12) { chord(lo + c, t, S * (s === 12 ? 3.6 : 5.6), false); } if (s % 2 === 0) str(bassB, lo - 12 + c + (lo + c < 38 ? 12 : 0), 0, t, S * 1.8, .5); }
        else { const p = g.a[bar & 1], ch = p[s]; if (ch !== '.') { let len = 1; while (s + len < 16 && p[s + len] === '.') len++; const open = ch >= 'A', n = open ? ch.charCodeAt(0) - 65 : +ch; chord(lo + n, t, open ? S * len * .96 : Math.min(.13, S * 1.4), !open); str(bassB, lo - 12 + n + (lo + n < 38 ? 12 : 0), 0, t, open ? S * len * .9 : S * 1.1, .5); } }
        if (heat === 2 ? inB : inB && (bar & 3) > 1) { if (s % 4 === 0) { const n = root + 12 + g.m[((bar & 3) + (s >> 2)) & 3] + ((bar & 1) && s === 12 ? 5 : 0); str(lead, n, 0, t, S * 3.8, .5); str(lead, n, 9, t, S * 3.8, .3); } }
        const fill = (bar & 3) === 3 && s > 11; if (s === 0 && (bar & 3) === 0) crash(w);
        if (fill) { if (sec & 1) tom(w, 210 - (s - 12) * 30); else snare(w, .5 + (s - 12) * .16); if (!(s & 1)) kick(w); }
        else { if (heat === 2 && !inB ? s % 2 === 0 : fast ? s % 4 === 0 || s === 6 || s === 14 : s === 0 || s === 6 || s === 8 || s === 11) kick(w, .9); if (fast && inB ? s % 4 === 2 && s % 8 === 2 || s === 4 || s === 12 : s === 4 || s === 12) snare(w); if (s % 2 === 0) hat(w, inB && s % 4 === 0); }
      }
      next += S; step++;
    }
  }
  return { init, tick, fx(n) { if (ac && ac.state === 'running' && !muted) FX[n](); }, set(r, h) { if (r !== root || (h === 2) !== (heat === 2)) step = 0; else if (h !== heat) step = (step + 15) & ~15; root = r; heat = h; }, mute() { muted = !muted; if (out) out.gain.value = muted ? 0 : .5; return muted; }, get muted() { return muted; }, sleep() { if (ac) ac.suspend(); } };
})();
