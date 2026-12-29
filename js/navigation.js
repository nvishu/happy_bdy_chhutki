"use strict";
/* ---------------- Pages, navigation & music ---------------- */
const PAGES = [["home", "Home", "🏠"], ["wishes", "Wishes", "🌟"], ["photos", "Photos", "📸"], ["memories", "Memories", "💭"], ["reasons", "Reasons", "💗"],
  ["games", "Games", "🎮"], ["wheel", "Spin", "🎡"], ["quiz", "Quiz", "❓"], ["gifts", "Gifts", "🎁"], ["cake", "Cake", "🎂"], ["letter", "Letter", "💌"]];
const ids = PAGES.map(p => p[0]);
const nav = $("nav");
const navBtns = PAGES.map(([id, label, ic]) => {
  const b = el("button", "", null, nav); b.type = "button"; b.dataset.go = id;
  el("span", "ic", ic, b).setAttribute("aria-hidden", "true"); el("span", "lb", label, b); return b;
});
PAGES.forEach(([id], i) => {
  const sec = $(id); if (!sec) return;
  const p = el("div", "pager", null, sec);
  if (i > 0) { const b = el("button", "btn ghost", `← ${PAGES[i - 1][1]}`, p); b.type = "button"; b.dataset.go = PAGES[i - 1][0]; } else el("span", "sp", null, p);
  const nx = i < PAGES.length - 1 ? PAGES[i + 1] : ["home", "Back home"];
  const b = el("button", "btn", i < PAGES.length - 1 ? `${nx[1]} →` : "Back home 🏠", p); b.type = "button"; b.dataset.go = nx[0];
});

const audio = new Audio(); audio.loop = true; audio.preload = "auto";
let wantMusic = true;
audio.onerror = () => { if (audio.src && !audio.src.endsWith("song1.mp3")) { audio.src = "songs/song1.mp3"; if (wantMusic) audio.play().catch(() => {}); } };
const musicUI = () => { const m = $("music"); if (!m) return; m.classList.toggle("paused", audio.paused); const l = audio.paused ? "Play music" : "Pause music"; m.setAttribute("aria-label", l); m.title = l; };
audio.onplay = audio.onpause = musicUI;
$("music").onclick = () => { if (audio.paused) { wantMusic = true; audio.play().catch(musicUI); } else { wantMusic = false; audio.pause(); } };
function playFor(id) {
  try {
    const src = `songs/song${ids.indexOf(id) + 1}.mp3`;
    if (!audio.src.endsWith(src)) audio.src = src;
    if (wantMusic) { const p = audio.play(); if (p && p.catch) p.catch(musicUI); }
  } catch (e) {}
}

const hooks = {}, seen = {};
let current = null, unlocked = false;
function revealSite() {
  const lock = $("lock"); if (lock) lock.remove();
  $("nav").hidden = false; $("music").hidden = false;
}
function show(id) {
  if (!ids.includes(id)) return;
  current = id;
  if (unlocked && $("lock")) revealSite();
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("on", p.id === id));
  navBtns.forEach(b => {
    const on = b.dataset.go === id; b.classList.toggle("on", on);
    if (on) { b.setAttribute("aria-current", "page"); try { b.scrollIntoView({ inline: "center", block: "nearest", behavior: reduce ? "auto" : "smooth" }); } catch (e) {} } else b.removeAttribute("aria-current");
  });
  playFor(id);
  window.scrollTo(0, 0);
  arm($(id));
  releaseWave(small() ? 5 : 9);
  const h = document.querySelector(`#${id} h1, #${id} h2`); if (h) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (e) {} }
  const first = !seen[id]; seen[id] = true;
  if (hooks[id]) safe("hook " + id, () => hooks[id](first));
}

let moving = false;
function go(id, x, y) {
  if (!ids.includes(id) || moving) return;
  const v = $("veil");
  if (reduce || !v || !v.animate) { show(id); return; }
  moving = true;
  x = x == null ? W / 2 : x; y = y == null ? H / 2 : y;
  const R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 30;
  const pg = PAGES[ids.indexOf(id)];
  $("veilT").textContent = `${pg[1]} ${pg[2]}`;
  v.classList.add("on");
  let done = false;
  const end = () => { if (done) return; done = true; v.classList.remove("on"); v.getAnimations && v.getAnimations().forEach(a => a.cancel()); moving = false; if (current !== id) show(id); };
  const guard = setTimeout(end, 2600);
  try {
    const a = v.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)` }], { duration: 480, easing: "cubic-bezier(.7,0,.3,1)", fill: "forwards" });
    a.onfinish = () => {
      show(id);
      setTimeout(() => {
        const b = v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: "ease-in", fill: "forwards" });
        b.onfinish = () => { clearTimeout(guard); end(); };
      }, 260);
    };
  } catch (e) { clearTimeout(guard); end(); }
}
document.addEventListener("click", e => { const g = e.target.closest && e.target.closest("[data-go]"); if (g) go(g.dataset.go, e.clientX || null, e.clientY || null); });

/* ---------------- Lock screen (password) ---------------- */
function norm(s) {
  s = String(s == null ? "" : s);
  try { s = s.normalize("NFKD"); } catch (e) {}
  return s.toLowerCase().replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\u0900-\u097f]/g, "");
}
const PASSWORDS = [C.password].concat(C.alsoAccept || []).map(norm).filter(Boolean);
if (!PASSWORDS.length) PASSWORDS.push("chhutki");
let fails = 0;
function enterSite() {
  try { go("home"); }
  catch (e) { const home = $("home"); if (home) home.classList.add("on"); revealSite(); }
}
function tryUnlock() {
  if (unlocked) return;
  const input = $("pw"), card = $("lockCard");
  if (!PASSWORDS.includes(norm(input.value))) {
    fails++;
    $("err").textContent = input.value.trim() ? "Not that one. Try your pet name 💗" : "Type your nickname first 💗";
    if (fails >= 2) $("hint").textContent = fails >= 4 ? `Hint: it starts with “${(C.password || "chhutki").slice(0, 2)}”…` : (C.hint || "Hint: the name I always call you 😉");
    restartAnim(card, "shake"); vibrate([30, 40, 30]); input.focus();
    return;
  }
  unlocked = true;
  $("err").textContent = ""; $("hint").textContent = "Welcome! 💖";
  input.blur();
  playFor("home");
  $("padlock").classList.add("open");
  const [x, y] = center(card);
  loveBurst(x, y, ["#ff5c93", "#ffd1e3"], 1.6);
  party(1.2);
  card.classList.add("unlocking");
  setTimeout(enterSite, reduce ? 0 : 1000);
}
$("lockForm").addEventListener("submit", e => { e.preventDefault(); tryUnlock(); });
$("open").addEventListener("click", e => { e.preventDefault(); tryUnlock(); });
$("pw").addEventListener("keydown", e => { if (e.key === "Enter" || e.keyCode === 13) { e.preventDefault(); tryUnlock(); } });
$("pw").addEventListener("input", () => {
  $("err").textContent = "";
  if (!cx || reduce) return;
  const r = $("pw").getBoundingClientRect();
  addPart({ k: "heart", x: r.left + r.width / 2 + rand(-60, 60), y: r.top + 6, vx: rand(-30, 30), vy: rand(-120, -60), drag: 1.5, rot: 0, vr: rand(-1, 1), s: rand(8, 12), col: pick(LOVE), max: .9 });
});
tilt($("lockCard"));
arm($("lock"));

