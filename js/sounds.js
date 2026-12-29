"use strict";
/* ---------------- Sounds (generated, no files needed) ---------------- */
let actx = null, noise = null;
function ac() {
  try {
    if (!actx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; actx = new A(); }
    if (actx.state === "suspended") actx.resume();
  } catch (e) { return null; }
  return actx;
}
function popSound() {
  const a = ac(); if (!a) return; const t = a.currentTime;
  if (!noise) { const len = a.sampleRate * .2 | 0; noise = a.createBuffer(1, len, a.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
  const n = a.createBufferSource(); n.buffer = noise;
  const f = a.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = rand(900, 1900); f.Q.value = .7;
  const g = a.createGain(); g.gain.setValueAtTime(.55, t); g.gain.exponentialRampToValueAtTime(.001, t + .18);
  n.connect(f).connect(g).connect(a.destination); n.start(t);
  const o = a.createOscillator(), og = a.createGain(); o.type = "sine";
  o.frequency.setValueAtTime(rand(200, 260), t); o.frequency.exponentialRampToValueAtTime(60, t + .12);
  og.gain.setValueAtTime(.3, t); og.gain.exponentialRampToValueAtTime(.001, t + .14);
  o.connect(og).connect(a.destination); o.start(t); o.stop(t + .16);
  [1568, 2093, 2637].forEach((fr, i) => {
    const s = a.createOscillator(), sg = a.createGain(), st = t + .05 + i * .05; s.type = "sine"; s.frequency.value = fr * rand(.98, 1.02);
    sg.gain.setValueAtTime(0, st); sg.gain.linearRampToValueAtTime(.045, st + .01); sg.gain.exponentialRampToValueAtTime(.001, st + .3);
    s.connect(sg).connect(a.destination); s.start(st); s.stop(st + .32);
  });
}
function chime() {
  const a = ac(); if (!a) return; const t = a.currentTime;
  [1046.5, 1318.5, 1568, 2093].forEach((fr, i) => {
    const o = a.createOscillator(), g = a.createGain(); o.type = "triangle"; o.frequency.value = fr;
    g.gain.setValueAtTime(0, t + i * .08); g.gain.linearRampToValueAtTime(.08, t + i * .08 + .02); g.gain.exponentialRampToValueAtTime(.001, t + i * .08 + .5);
    o.connect(g).connect(a.destination); o.start(t + i * .08); o.stop(t + i * .08 + .55);
  });
}
function tickSound() {
  const a = ac(); if (!a) return; const t = a.currentTime;
  const o = a.createOscillator(), g = a.createGain(); o.type = "square"; o.frequency.value = 1800;
  g.gain.setValueAtTime(.04, t); g.gain.exponentialRampToValueAtTime(.001, t + .03);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + .04);
}
function toast(msg) { const box = $("toasts"); if (!box) return; const t = el("div", "toast", msg, box); setTimeout(() => t.remove(), 3000); }

