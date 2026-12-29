"use strict";
/* ---------------- Balloons + flower & love particles ---------------- */
const cv = $("fx"), cx = cv && cv.getContext ? cv.getContext("2d") : null;
let W = innerWidth, H = innerHeight, DPR = 1;
function resize() {
  W = innerWidth; H = innerHeight; if (!cx) return;
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = W * DPR | 0; cv.height = H * DPR | 0; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
addEventListener("resize", resize); resize();

const PALETTE = [["#ff5c93", "#ffc6dc", "#b8124f"], ["#a46bff", "#e3d1ff", "#5f2fc0"], ["#ff9a5c", "#ffd9c2", "#cc5a1f"],
  ["#ffcc33", "#fff2b8", "#c99000"], ["#3cc9b5", "#c6f6ee", "#17857a"], ["#ff7eb3", "#ffe3ef", "#cf3f7c"], ["#6f9dff", "#d8e5ff", "#2f56c9"]];
const LOVE = ["#ff2e63", "#ff3d7f", "#ff5c93", "#e0367a", "#ff7eb3", "#ff9ac2"];
const FLOWERS = [["#ff7eb3", "#ffd1e3"], ["#c7a6ff", "#efe4ff"], ["#ffb18a", "#ffe3d4"], ["#ff5c93", "#ffc2d9"], ["#ffffff", "#ffe9f2"], ["#ffd36b", "#fff3c4"]];
const PETALS = ["#ffb3cf", "#ff8fb8", "#ffd1e3", "#e3d1ff", "#ffc9b0", "#ffffff"];
const CONF = ["#ff5c93", "#a46bff", "#ffcc33", "#3cc9b5", "#ff9a5c", "#6f9dff", "#ffffff", "#ff9ac2"];
const small = () => W < 600;
const MAX_PARTS = () => small() ? 650 : 1100;
let balloons = [], parts = [], heroRect = null;
const maxBalloons = () => { const n = C.balloons || {}; const b = W < 600 ? n.phone || 11 : W < 1040 ? n.tablet || 17 : n.desktop || 24; return reduce ? Math.ceil(b / 2) : b; };

function spawnX() {
  const content = Math.min(980, W), gutter = (W - content) / 2;
  if (gutter > 90 && Math.random() < .8) return Math.random() < .5 ? rand(40, gutter - 10) : rand(W - gutter + 10, W - 40);
  return rand(30, W - 30);
}
function makeBalloon(y) {
  const s = small() ? rand(.7, 1) : rand(.85, 1.25);
  return { x0: spawnX(), x: 0, y: y != null ? y : H + rand(60, 320), rx: 30 * s, ry: 37 * s, c: pick(PALETTE),
    speed: rand(30, 58) * s * (reduce ? .5 : 1), sw: rand(10, 26), f: rand(.6, 1.3), ph: rand(0, 6.28), rot: 0, t: 0, pop: -1, len: rand(70, 110) * s };
}
function releaseWave(n) { for (let i = 0; i < n && balloons.length < 60; i++) balloons.push(makeBalloon(H + rand(20, 420))); }

function burstAll() {
  const btn = $("release"); if (!cx || btn.disabled) return; btn.disabled = true;
  balloons = balloons.filter(b => b.y < H);
  for (let i = small() ? 14 : 24; i > 0; i--) balloons.push(makeBalloon(rand(H * .12, H * .92)));
  shuffle(balloons.slice()).forEach((b, i) => setTimeout(() => { if (b.pop < 0 && !b.dead) { b.pop = 0; if (i % 2 === 0) popSound(); } }, 450 + i * 55));
  vibrate([30, 40, 30]); toast("Pop pop pop! 🌸💖");
  setTimeout(() => { btn.disabled = false; party(.7); }, 2800);
}

function drawBalloon(b) {
  const { rx, ry, c } = b;
  cx.save(); cx.translate(b.x, b.y); cx.rotate(b.rot);
  // balloons turn faint over the home photo so it stays clear
  if (heroRect && b.pop < 0 && b.x > heroRect.left - b.rx && b.x < heroRect.right + b.rx && b.y > heroRect.top - b.ry && b.y < heroRect.bottom + b.ry) cx.globalAlpha = .2;
  const w = Math.sin(b.t * 3 + b.ph) * 8;
  cx.strokeStyle = "rgba(120,60,90,.5)"; cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(0, ry + 6);
  cx.bezierCurveTo(w, ry + b.len * .35, -w, ry + b.len * .7, w * .6, ry + b.len); cx.stroke();
  if (b.pop >= 0) { const k = Math.min(b.pop / .09, 1); cx.scale(1 + .3 * k, 1 - .15 * k); }
  cx.fillStyle = c[2]; cx.beginPath(); cx.moveTo(0, ry - 2); cx.lineTo(-5, ry + 7); cx.lineTo(5, ry + 7); cx.closePath(); cx.fill();
  const g = cx.createRadialGradient(-rx * .35, -ry * .45, rx * .1, 0, 0, ry * 1.15);
  g.addColorStop(0, c[1]); g.addColorStop(.45, c[0]); g.addColorStop(1, c[2]);
  cx.fillStyle = g; cx.beginPath(); cx.moveTo(0, ry);
  cx.bezierCurveTo(-rx * 1.4, ry * .45, -rx * 1.1, -ry, 0, -ry);
  cx.bezierCurveTo(rx * 1.1, -ry, rx * 1.4, ry * .45, 0, ry); cx.fill();
  cx.fillStyle = "#fff"; cx.globalAlpha = .5;
  cx.beginPath(); cx.ellipse(-rx * .42, -ry * .42, rx * .15, ry * .3, -.5, 0, TAU); cx.fill();
  cx.globalAlpha = .85; cx.beginPath(); cx.arc(-rx * .2, -ry * .78, rx * .07, 0, TAU); cx.fill();
  if (b.pop >= 0) { cx.globalAlpha = Math.min(b.pop / .09, 1) * .55; cx.beginPath(); cx.ellipse(0, -ry * .15, rx, ry, 0, 0, TAU); cx.fill(); }
  cx.restore();
}

function heartPath(s) {
  cx.beginPath(); cx.moveTo(0, -s * .15);
  cx.bezierCurveTo(-s * .05, -s * .48, -s * .52, -s * .46, -s * .52, -s * .1);
  cx.bezierCurveTo(-s * .52, s * .2, -s * .2, s * .36, 0, s * .52);
  cx.bezierCurveTo(s * .2, s * .36, s * .52, s * .2, s * .52, -s * .1);
  cx.bezierCurveTo(s * .52, -s * .46, s * .05, -s * .48, 0, -s * .15); cx.closePath();
}
function drawHeart(s, col) {
  heartPath(s); cx.fillStyle = col; cx.fill();
  cx.fillStyle = "rgba(255,255,255,.55)"; cx.beginPath(); cx.ellipse(-s * .24, -s * .14, s * .09, s * .14, -.6, 0, TAU); cx.fill();
}
function drawFlower(r, petal, inner, n) {
  cx.fillStyle = petal;
  for (let i = 0; i < n; i++) { cx.rotate(TAU / n); cx.beginPath(); cx.ellipse(0, -r * .52, r * .34, r * .52, 0, 0, TAU); cx.fill(); }
  cx.fillStyle = inner; cx.beginPath(); cx.arc(0, 0, r * .34, 0, TAU); cx.fill();
  cx.fillStyle = "#ffcf5c"; cx.beginPath(); cx.arc(0, 0, r * .2, 0, TAU); cx.fill();
}
function star(r) { cx.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .35 : r; cx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } cx.closePath(); cx.fill(); }
const backOut = t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

const addPart = p => { if (!cx) return; if (parts.length < MAX_PARTS()) { p.life = 0; p.ph = rand(0, 6.28); parts.push(p); } };
const radial = (v1, v2) => { const a = rand(0, TAU), v = rand(v1, v2); return [Math.cos(a) * v, Math.sin(a) * v]; };

function loveBurst(x, y, c, k = 1, opt = {}) {
  if (!cx) return;
  const m = (small() ? .7 : 1) * k * (reduce ? .4 : 1), sp = Math.sqrt(k);
  addPart({ k: "flash", x, y, s: 70 * sp, max: .35 });
  if (opt.bloom !== false) addPart({ k: "bloom", x, y, s: (small() ? 48 : 62) * sp, c: c || [pick(LOVE), "#ffd1e3"], rot: rand(0, TAU), max: 1.1 });
  addPart({ k: "ring", x, y, s: 80 * sp, col: c ? c[0] : "#ff7eb3", max: .55 });
  const nh = Math.max(3, Math.round(14 * m));
  for (let i = 0; i < nh; i++) {
    const a = i / nh * TAU + rand(-.2, .2), v = rand(170, 430) * sp;
    addPart({ k: "heart", x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, g: -70, drag: 2.4, vr: rand(-1.5, 1.5), rot: rand(-.4, .4), s: rand(11, 21) * (small() ? .85 : 1), col: pick(LOVE), max: rand(1.4, 2.3) });
  }
  for (let i = 0; i < Math.round(9 * m); i++) {
    const [vx, vy] = radial(130, 380 * sp), f = pick(FLOWERS);
    addPart({ k: "flower", x, y, vx, vy: vy - 90, g: 170, drag: 1.7, vr: rand(-5, 5), rot: rand(0, TAU), s: rand(10, 18), col: f[0], col2: f[1], n: Math.random() < .5 ? 5 : 6, max: rand(1.9, 2.9) });
  }
  for (let i = 0; i < Math.round(16 * m); i++) {
    const [vx, vy] = radial(80, 320 * sp);
    addPart({ k: "petal", x, y, vx, vy: vy - 60, g: 90, drag: 1.9, sway: 40, vr: rand(-4, 4), rot: rand(0, TAU), fl: rand(0, 6), fs: rand(5, 9), s: rand(5, 9), col: pick(PETALS), max: rand(2.2, 3.4) });
  }
  for (let i = 0; i < Math.round(10 * m); i++) {
    const [vx, vy] = radial(60, 260 * sp);
    addPart({ k: "spark", x, y, vx, vy, drag: 3, s: rand(4, 9), col: pick(["#fff6c2", "#ffffff", "#ffd1e6", "#e3d1ff"]), max: rand(.45, .9) });
  }
}
const loveAt = (node, k = .6, opt) => { if (!node) return; const [x, y] = center(node); loveBurst(x, y, null, k, opt); };

function party(k = 1) {
  if (cx) {
    const n = Math.round((reduce ? 30 : 110) * k * (small() ? .7 : 1));
    for (let i = 0; i < n; i++) {
      const side = i % 2, x = side ? W - rand(-10, 30) : rand(-10, 30), vx = (side ? -1 : 1) * rand(.25, .7) * W, vy = -rand(.85, 1.4) * H, kind = (i >> 1) % 4;
      if (kind < 2) addPart({ k: "conf", x, y: H + 10, vx, vy, g: 520, drag: 1.4, vr: rand(-10, 10), rot: rand(0, 6), fl: rand(0, 6), fs: 9, w: rand(6, 10), h: rand(9, 15), col: pick(CONF), max: rand(2.4, 3.4) });
      else if (kind === 2) addPart({ k: "heart", x, y: H + 10, vx, vy, g: 480, drag: 1.4, vr: rand(-3, 3), rot: 0, s: rand(12, 20), col: pick(LOVE), max: rand(2.4, 3.4) });
      else { const f = pick(FLOWERS); addPart({ k: "flower", x, y: H + 10, vx, vy, g: 480, drag: 1.4, vr: rand(-6, 6), rot: 0, s: rand(12, 18), col: f[0], col2: f[1], n: 5, max: rand(2.4, 3.4) }); }
    }
    if (!reduce) releaseWave(Math.round(3 * k));
  }
  chime();
}
function rain(k = 1) {
  if (!cx || reduce) return;
  const n = Math.round(40 * k * (small() ? .6 : 1));
  for (let i = 0; i < n; i++) {
    const x = rand(0, W), y = rand(-H * .6, -20), vy = rand(70, 150), max = (H - y) / vy + 1;
    if (i % 3 === 0) addPart({ k: "heart", x, y, vx: rand(-20, 20), vy, sway: 30, vr: rand(-1, 1), rot: 0, s: rand(10, 18), col: pick(LOVE), max });
    else if (i % 3 === 1) { const f = pick(FLOWERS); addPart({ k: "flower", x, y, vx: rand(-20, 20), vy, sway: 30, vr: rand(-2, 2), rot: 0, s: rand(10, 16), col: f[0], col2: f[1], n: 5, max }); }
    else addPart({ k: "petal", x, y, vx: rand(-20, 30), vy, sway: 45, vr: rand(-3, 3), rot: 0, fl: 0, fs: rand(4, 8), s: rand(5, 9), col: pick(PETALS), max });
  }
}

let last = 0, raf = 0, ambT = 0;
function frame(t) {
  raf = requestAnimationFrame(frame);
  const dt = Math.min((t - last) / 1000 || 0, .05); last = t;
  cx.clearRect(0, 0, W, H);
  const hero = $("home").classList.contains("on") && $("heroBtn");
  heroRect = hero ? hero.getBoundingClientRect() : null;
  if (!reduce) { ambT += dt; const every = small() ? 2.6 : 1.6; if (ambT > every) { ambT = 0; const vy = rand(35, 60); addPart({ k: "petal", amb: 1, x: rand(0, W), y: -20, vx: rand(10, 35), vy, sway: 35, vr: rand(-2, 2), rot: 0, fl: 0, fs: rand(2, 4), s: rand(5, 8), col: pick(PETALS), max: (H + 40) / vy }); } }
  if (balloons.length < maxBalloons() && Math.random() < dt * 3) balloons.push(makeBalloon());
  for (const b of balloons) {
    b.t += dt;
    if (b.pop >= 0) { b.pop += dt; if (b.pop > .09) { loveBurst(b.x, b.y - b.ry * .15, b.c, b.rx / 30); b.dead = 1; continue; } }
    else b.y -= b.speed * dt;
    b.x = b.x0 + Math.sin(b.t * b.f + b.ph) * b.sw;
    b.rot = Math.cos(b.t * b.f + b.ph) * .12;
    if (b.y < -b.ry - b.len - 30) b.dead = 1; else drawBalloon(b);
  }
  balloons = balloons.filter(b => !b.dead);
  for (const p of parts) {
    p.life += dt; if (p.life > p.max) { p.dead = 1; continue; }
    if (p.g) p.vy += p.g * dt;
    if (p.drag) { const d = Math.max(0, 1 - p.drag * dt); p.vx *= d; p.vy *= d; }
    if (p.vx) p.x += p.vx * dt;
    if (p.vy) p.y += p.vy * dt;
    if (p.sway) p.x += Math.sin(p.life * 2.4 + p.ph) * p.sway * dt;
    if (p.vr) p.rot += p.vr * dt;
    if (p.fl != null) p.fl += dt * (p.fs || 7);
    const k = p.life / p.max, left = p.max - p.life;
    let a = left < .6 ? left / .6 : 1;
    if (p.amb) a *= Math.min(1, p.life * 2) * .6;
    cx.save(); cx.globalAlpha = Math.max(0, a); cx.translate(p.x, p.y);
    switch (p.k) {
      case "conf": cx.rotate(p.rot); cx.fillStyle = p.col; cx.fillRect(-p.w / 2 * Math.cos(p.fl), -p.h / 2, p.w * Math.cos(p.fl), p.h); break;
      case "heart": { const pop = Math.min(1, p.life / .18); cx.rotate(p.rot + Math.sin(p.life * 4 + p.ph) * .25); drawHeart(p.s * backOut(pop), p.col); break; }
      case "flower": { const pop = Math.min(1, p.life / .2); cx.rotate(p.rot); drawFlower(p.s * backOut(pop), p.col, p.col2, p.n); break; }
      case "petal": cx.rotate(p.rot); cx.scale(Math.cos(p.fl), 1); cx.fillStyle = p.col; cx.beginPath(); cx.ellipse(0, 0, p.s * .55, p.s, 0, 0, TAU); cx.fill();
        cx.fillStyle = "rgba(255,255,255,.45)"; cx.beginPath(); cx.ellipse(0, -p.s * .3, p.s * .18, p.s * .4, 0, 0, TAU); cx.fill(); break;
      case "spark": cx.globalAlpha = 1 - k; cx.fillStyle = p.col; star(p.s * (1 - k * .5)); break;
      case "ring": cx.globalAlpha = 1 - k; cx.strokeStyle = p.col; cx.lineWidth = 6 * (1 - k) + .5; cx.beginPath(); cx.arc(0, 0, 10 + backOut(Math.min(1, k * 1.3)) * p.s, 0, TAU); cx.stroke(); break;
      case "flash": { cx.globalAlpha = 1 - k; const g = cx.createRadialGradient(0, 0, 0, 0, 0, p.s); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(.4, "rgba(255,214,231,.6)"); g.addColorStop(1, "rgba(255,214,231,0)"); cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, p.s, 0, TAU); cx.fill(); break; }
      case "bloom": {
        const e = backOut(Math.min(1, p.life / .42)), R = p.s * e * (1 + k * .2);
        cx.globalAlpha = k > .5 ? Math.max(0, 1 - (k - .5) / .5) : 1;
        cx.save(); cx.rotate(p.rot + p.life * 1.6);
        cx.fillStyle = p.c[0]; for (let i = 0; i < 8; i++) { cx.rotate(TAU / 8); cx.beginPath(); cx.ellipse(0, -R * .56, R * .25, R * .56, 0, 0, TAU); cx.fill(); }
        cx.rotate(TAU / 16); cx.fillStyle = p.c[1]; for (let i = 0; i < 8; i++) { cx.rotate(TAU / 8); cx.beginPath(); cx.ellipse(0, -R * .38, R * .17, R * .38, 0, 0, TAU); cx.fill(); }
        cx.restore();
        const hs = R * .62 * (1 + Math.sin(p.life * 14) * .08 * (1 - k));
        heartPath(hs); cx.fillStyle = "#ff2e63"; cx.fill(); cx.lineWidth = 2.5; cx.strokeStyle = "#fff"; cx.stroke();
        cx.fillStyle = "rgba(255,255,255,.6)"; cx.beginPath(); cx.ellipse(-hs * .24, -hs * .14, hs * .09, hs * .14, -.6, 0, TAU); cx.fill();
        break;
      }
    }
    cx.restore();
  }
  parts = parts.filter(p => !p.dead);
}
if (cx) {
  for (let i = 0; i < maxBalloons(); i++) balloons.push(makeBalloon(rand(H * .25, H + 260)));
  raf = requestAnimationFrame(frame);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else { last = performance.now(); raf = requestAnimationFrame(frame); }
  });
}

const NO_POP = "button,a,input,textarea,select,label,#scratch,#nav,.lightbox,.fab";
document.addEventListener("pointerdown", e => {
  ac();
  if (e.target.closest && e.target.closest(NO_POP)) return;
  const x = e.clientX, y = e.clientY;
  for (let i = balloons.length - 1; i >= 0; i--) {
    const b = balloons[i]; if (b.pop >= 0) continue;
    const dx = (x - b.x) / (b.rx * 1.05), dy = (y - (b.y - b.ry * .15)) / (b.ry * 1.05);
    if (dx * dx + dy * dy <= 1.25) { b.pop = 0; popSound(); vibrate(14); break; }
  }
}, { passive: true });

if (!reduce && cx) {
  let lastTrail = 0, flip = 0;
  document.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse" && !e.buttons && e.pressure === 0) return;
    const now = performance.now(); if (now - lastTrail < 40) return; lastTrail = now;
    if (flip++ % 2) addPart({ k: "heart", x: e.clientX, y: e.clientY, vx: rand(-20, 20), vy: rand(-60, -20), drag: 1, vr: rand(-1, 1), rot: 0, s: rand(7, 11), col: pick(LOVE), max: rand(.6, .9) });
    else addPart({ k: "spark", x: e.clientX, y: e.clientY, vx: rand(-30, 30), vy: rand(10, 60), s: rand(3, 6), col: pick(["#ffcc33", "#ff9ac2", "#c7a6ff", "#ffffff"]), max: rand(.4, .7) });
  }, { passive: true });
}

document.addEventListener("pointerdown", e => {
  const b = e.target.closest && e.target.closest(".btn"); if (!b || reduce) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height);
  const sp = el("span", "ripple", null, b);
  sp.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  setTimeout(() => sp.remove(), 650);
});

function tilt(node) {
  if (!node || !fine || reduce) return;
  node.classList.add("tilt");
  node.addEventListener("pointermove", e => {
    const r = node.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    node.style.transform = `perspective(900px) rotateX(${(.5 - py) * 10}deg) rotateY(${(px - .5) * 12}deg) translateY(-4px)`;
    node.style.setProperty("--mx", px * 100 + "%"); node.style.setProperty("--my", py * 100 + "%"); node.classList.add("hov");
  });
  node.addEventListener("pointerleave", () => { node.style.transform = ""; node.classList.remove("hov"); });
}

const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  let n = 0;
  entries.forEach(en => { if (!en.isIntersecting) return; const t = en.target; t.style.animationDelay = Math.min(n++, 8) * 85 + "ms"; t.classList.add("vis"); io.unobserve(t); });
}, { threshold: .08, rootMargin: "0px 0px -4% 0px" }) : null;
function arm(root) {
  if (!root) return;
  root.querySelectorAll(".rv,.draw").forEach(e => { e.classList.remove("vis"); e.style.animationDelay = ""; if (io) io.observe(e); else e.classList.add("vis"); });
}
const stagger = box => [...box.children].forEach(c => c.classList.add("rv"));

