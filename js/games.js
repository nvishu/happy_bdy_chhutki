"use strict";
safe("match", () => {
  const EMO = ["🌸", "🎀", "🍰", "🧸", "🦋", "🍭"];
  let first = null, busy = false, pairs = 0, moves = 0;
  const photo = C.matchPhoto || "photos/pic10.jpg";
  const upd = () => { $("moves").textContent = moves; $("pairs").textContent = pairs; };
  function build() {
    const g = $("match"); g.textContent = ""; first = null; busy = false; pairs = moves = 0; upd(); $("matchMsg").textContent = ""; $("matchWin").hidden = true;
    shuffle([...EMO, ...EMO]).forEach((v, i) => {
      const b = el("button", "mcard", null, g); b.type = "button"; b.setAttribute("aria-label", "Hidden card"); b.v = v; b.style.setProperty("--dd", i * 45 + "ms");
      const inn = el("span", "in", null, b), front = el("span", "f", "?", inn); el("span", "b", v, inn);
      const pic = new Image(); pic.alt = ""; pic.onload = () => { front.textContent = ""; front.classList.add("has-photo"); front.append(pic); }; pic.src = photo;
      b.onclick = () => flipCard(b);
    });
  }
  function flipCard(b) {
    if (busy || b === first || b.classList.contains("on")) return;
    b.classList.add("on"); b.setAttribute("aria-label", b.v);
    if (!first) { first = b; return; }
    moves++; const a = first; first = null;
    if (a.v === b.v) {
      pairs++; upd();
      setTimeout(() => { a.classList.add("ok"); b.classList.add("ok"); loveAt(b, .45, { bloom: false }); }, 350);
      if (pairs === EMO.length) setTimeout(() => { $("matchMsg").textContent = `All matched in ${moves} moves! 🎉`; party(); loveAt($("match"), 1.2); const w = $("matchWin"); w.onload = () => { w.hidden = false; }; w.removeAttribute("src"); w.src = photo; }, 700);
    } else {
      upd(); busy = true;
      setTimeout(() => { [a, b].forEach(c => { c.classList.remove("on"); c.setAttribute("aria-label", "Hidden card"); }); busy = false; }, 900);
    }
  }
  $("resetMatch").onclick = build;
  build();
});

safe("wheel", () => {
  const prizes = C.wheel || [], disc = $("disc");
  const WC = ["#ff7eb3", "#a46bff", "#ff9a5c", "#ff5c93", "#c7a6ff", "#ffb84d", "#3cc9b5", "#ff9ac2"];
  for (let i = 0; i < 20; i++) { const b = el("i", "", null, $("bulbs")); b.style.setProperty("--a", i * 18 + "deg"); b.style.setProperty("--d", (i % 2) * -.6 + "s"); }
  let revealed = false;
  $("wheelList").hidden = true;
  function draw() {
    const size = disc.clientWidth; if (!size || !prizes.length) return;
    const d = Math.min(window.devicePixelRatio || 1, 2); disc.width = size * d; disc.height = size * d;
    const x = disc.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0);
    const r = size / 2, n = prizes.length, seg = TAU / n;
    for (let i = 0; i < n; i++) {
      const a0 = -Math.PI / 2 + i * seg;
      x.beginPath(); x.moveTo(r, r); x.arc(r, r, r, a0, a0 + seg); x.closePath();
      let col = WC[i % WC.length]; if (i === n - 1 && n > 1 && col === WC[0]) col = WC[3];
      const g = x.createRadialGradient(r, r, r * .2, r, r, r); g.addColorStop(0, "#ffffff"); g.addColorStop(.18, col); g.addColorStop(1, col);
      x.fillStyle = g; x.fill(); x.strokeStyle = "rgba(255,255,255,.95)"; x.lineWidth = 3; x.stroke();
      x.save(); x.translate(r, r); x.rotate(a0 + seg / 2); x.textAlign = "right"; x.textBaseline = "middle"; x.fillStyle = "#fff";
      let fs = Math.max(12, size / 21); x.font = `700 ${fs}px Quicksand, sans-serif`;
      while (x.measureText(prizes[i]).width > r * .6 && fs > 10) { fs--; x.font = `700 ${fs}px Quicksand, sans-serif`; }
      x.shadowColor = "rgba(80,10,40,.35)"; x.shadowBlur = 4; x.fillText(revealed ? prizes[i] : "❓", r - 14, 0); x.restore();
    }
  }
  prizes.forEach(p => el("li", "", p, $("wheelList")));
  hooks.wheel = () => { draw(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw); };
  addEventListener("resize", () => { if ($("wheel").classList.contains("on")) draw(); });
  const angle = () => { const m = getComputedStyle(disc).transform; const v = m && m.match(/matrix\(([^)]+)\)/); if (!v) return 0; const p = v[1].split(",").map(Number); return Math.atan2(p[1], p[0]) * 180 / Math.PI; };
  let rot = 0, spinning = false;
  $("spin").onclick = () => {
    if (!prizes.length || spinning) return; spinning = true;
    const n = prizes.length, seg = 360 / n, i = Math.random() * n | 0, aim = (i + .5) * seg + rand(-seg * .35, seg * .35);
    rot = Math.ceil(rot / 360) * 360 + 360 * (reduce ? 2 : 6) + ((360 - aim) % 360 + 360) % 360;
    const dur = reduce ? 1.2 : 5;
    disc.style.transitionDuration = dur + "s"; disc.style.transform = `rotate(${rot}deg)`;
    revealed = false; draw(); $("wheelList").hidden = true;
    $("spin").disabled = true; $("won").textContent = ""; $("wheelWrap").classList.add("spinning");
    [...$("wheelList").children].forEach(li => li.classList.remove("win"));
    let lastSeg = -1; const t0 = performance.now();
    const ticker = now => { const s = Math.floor((((angle() % 360) + 360) % 360) / seg); if (s !== lastSeg) { if (lastSeg >= 0) tickSound(); lastSeg = s; } if (now - t0 < dur * 1000) requestAnimationFrame(ticker); };
    if (!reduce) requestAnimationFrame(ticker);
    setTimeout(() => {
      spinning = false; revealed = true; draw(); $("wheelList").hidden = false; $("wheelWrap").classList.remove("spinning"); $("won").textContent = `You won: ${prizes[i]} 🎉`; restartAnim($("won"), "win");
      $("wheelList").children[i].classList.add("win"); $("spin").disabled = false; $("spin").textContent = "Spin again 🎡";
      loveAt($("wheelWrap"), 1.3); party();
    }, dur * 1000 + 100);
  };
});

safe("quiz", () => {
  const quiz = C.quiz || []; let qi = 0, qs = 0;
  tilt($("quizCard"));
  function ask() {
    const box = $("answers"), total = quiz.length; box.textContent = "";
    $("qbar").style.width = (total ? qi / total * 100 : 100) + "%";
    const c = quiz[qi];
    if (!c) {
      $("qnum").textContent = "Result"; $("q").textContent = `You scored ${qs}/${total} ${qs === total ? "🏆💕" : "💕"}`; restartAnim($("q"), "qtext");
      const b = el("button", "btn", "Play again ↻", box); b.type = "button"; b.onclick = () => { qi = qs = 0; ask(); };
      if (total && qs === total) { party(1.3); rain(.8); } return;
    }
    $("qnum").textContent = `Question ${qi + 1} of ${total}`; $("q").textContent = c[0]; restartAnim($("q"), "qtext");
    c[1].forEach((o, i) => {
      const b = el("button", "ans", o, box); b.type = "button"; b.style.setProperty("--i", i);
      b.onclick = () => {
        [...box.children].forEach(x => x.disabled = true);
        if (i === c[2]) { qs++; b.classList.add("right"); loveAt(b, .55); chime(); }
        else { b.classList.add("wrong"); if (box.children[c[2]]) box.children[c[2]].classList.add("right"); vibrate(40); }
        setTimeout(() => { qi++; ask(); }, 1150);
      };
    });
  }
  ask();
});

