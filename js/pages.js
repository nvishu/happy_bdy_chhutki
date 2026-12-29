"use strict";
/* ---------------- Page features ---------------- */
safe("home", () => {
  const h = $("hello"), txt = `Happy Birthday, ${C.name || ""}!`; let d = 0;
  h.setAttribute("aria-label", txt);
  txt.split(" ").forEach((w, i) => {
    if (i) h.append(" ");
    const ws = el("span", "word", null, h); ws.setAttribute("aria-hidden", "true");
    Array.from(w).forEach(ch => el("span", "ch", ch, ws).style.setProperty("--d", d++));
  });
  const hb = $("heroBtn"), hi = $("heroImg");
  hi.onerror = () => { hi.remove(); hb.classList.add("missing"); hb.append("🎂"); hb.disabled = true; };
  hi.src = C.heroPhoto || "photos/pic1.jpg";
  hb.onclick = () => { const lb = $("big"); lb.classList.add("single"); $("lbImg").src = hi.src; lb.hidden = false; document.body.style.overflow = "hidden"; };
  const lead = $("homeLead"), msg = "Your own little pink world. Explore everything!";
  hooks.home = first => {
    if (!first || reduce) { lead.textContent = msg; lead.classList.add("done"); return; }
    let n = 0; lead.textContent = "";
    setTimeout(() => { const t = setInterval(() => { lead.textContent = msg.slice(0, ++n); if (n >= msg.length) { clearInterval(t); lead.classList.add("done"); } }, 40); }, 900);
  };
  $("release").onclick = burstAll;
});

safe("wishes", () => {
  const WI = ["💫", "🌈", "🎀", "🌷", "✈️", "💑", "🦋", "⭐"];
  (C.wishes || []).forEach((w, i) => {
    const c = el("div", "card wish", null, $("wishList")); const ic = el("span", "ic", WI[i % WI.length], c); ic.style.setProperty("--fd", -i * .7 + "s"); el("p", "", w, c);
    tilt(c); c.addEventListener("click", () => loveAt(ic, .45));
  });
  stagger($("wishList"));
});

const loaded = [];
let lbCur = 0, lbTimer = null;
function openLB(i) {
  const lb = $("big"), img = $("lbImg");
  if (!loaded.length) return;
  lb.classList.remove("single");
  lbCur = (i + loaded.length) % loaded.length; img.src = loaded[lbCur]; restartAnim(img, "in");
  $("lbCount").textContent = `${lbCur + 1} / ${loaded.length}`;
  if (lb.hidden) { lb.hidden = false; document.body.style.overflow = "hidden"; try { $("lbClose").focus({ preventScroll: true }); } catch (e) {} }
}
safe("photos", () => {
  const photoNum = s => +s.match(/pic(\d+)/)[1];
  const count = C.photoCount || 12, btns = [];
  for (let n = 1; n <= count; n++) {
    const b = el("button", "photo", null, $("photoList")); b.type = "button"; b.setAttribute("aria-label", `Open photo ${n}`);
    b.style.setProperty("--tilt", (n % 3 === 0 ? 0 : n % 2 ? -2.5 : 2.5) + "deg"); btns.push(b);
  }
  stagger($("photoList"));
  hooks.photos = first => {
    if (!first) return;
    btns.forEach((b, i) => {
      const n = i + 1, src = `photos/pic${n}.jpg`, img = new Image(); img.alt = ""; img.decoding = "async";
      img.onload = () => { b.classList.add("ok"); loaded.push(src); loaded.sort((a, c) => photoNum(a) - photoNum(c)); b.onclick = () => openLB(loaded.indexOf(src)); };
      img.onerror = () => { if (n > 6) b.remove(); else { b.classList.add("empty"); b.disabled = true; el("span", "ph", "💗", b); img.remove(); } };
      b.append(img); img.src = src;
    });
  };
  const lb = $("big");
  const stopShow = () => { clearInterval(lbTimer); lbTimer = null; $("lbPlay").textContent = "▶ Play"; };
  const startShow = () => { if (!loaded.length) return; openLB(lbCur); clearInterval(lbTimer); lbTimer = setInterval(() => openLB(lbCur + 1), 3200); $("lbPlay").textContent = "❚❚ Pause"; };
  const closeLB = () => { stopShow(); lb.hidden = true; document.body.style.overflow = ""; };
  $("slide").onclick = () => { if (!loaded.length) { toast("Add photos to the photos folder 📸"); return; } lbCur = 0; startShow(); };
  $("lbPrev").onclick = () => openLB(lbCur - 1);
  $("lbNext").onclick = () => openLB(lbCur + 1);
  $("lbClose").onclick = closeLB;
  $("lbPlay").onclick = () => lbTimer ? stopShow() : startShow();
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-stage")) closeLB(); });
  let sx = null;
  lb.addEventListener("pointerdown", e => { sx = e.clientX; });
  lb.addEventListener("pointerup", e => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) openLB(lbCur + (dx < 0 ? 1 : -1)); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLB(); else if (e.key === "ArrowLeft") openLB(lbCur - 1); else if (e.key === "ArrowRight") openLB(lbCur + 1);
  });
});

safe("memories", () => {
  (C.memories || []).forEach(([t, d]) => { const m = el("div", "card mem", null, $("memList")); el("h3", "", t, m); el("p", "", d, m); tilt(m); });
  stagger($("memList"));
});

safe("reasons", () => {
  (C.reasons || []).forEach((r, i) => {
    const b = el("button", "flip", null, $("reasonList")); b.type = "button"; b.setAttribute("aria-label", `Reason ${i + 1}, tap to reveal`);
    const inn = el("span", "in", null, b), f = el("span", "f", null, inn); f.style.setProperty("--sd", -i * .6 + "s");
    el("span", "heart", "💗", f); el("small", "", `Reason #${i + 1}`, f); el("span", "b", r, inn);
    b.onclick = () => { const on = b.classList.toggle("on"); b.setAttribute("aria-label", on ? r : `Reason ${i + 1}, tap to reveal`); if (on) { loveAt(b, .6); chime(); } };
  });
  stagger($("reasonList"));
});

safe("gifts", () => {
  const GC = [["#ff7eb3", "#ff5c93", "#ffe08a"], ["#b993ff", "#9b6bff", "#ffd1e6"], ["#ffb18a", "#ff8f5c", "#ffffff"], ["#5fd6c2", "#3cc9b5", "#ff9ac2"]];
  (C.gifts || []).forEach((g, i) => {
    const card = el("div", "card gift", null, $("giftList")), st = el("div", "gstage", null, card);
    const b = el("button", "gbox", null, st); b.type = "button"; b.setAttribute("aria-label", `Open gift ${i + 1}`);
    const [c1, c2, rb] = GC[i % GC.length]; b.style.cssText = `--c1:${c1};--c2:${c2};--rb:${rb}`;
    el("span", "gbody", null, b); el("span", "glid", null, b);
    el("p", "gtext", g, st); const lab = el("p", "glabel", `Gift #${i + 1} · tap to open`, card);
    tilt(card);
    b.onclick = () => {
      if (card.classList.contains("open")) return; card.classList.add("open"); lab.textContent = "Yours to claim 💝";
      const [x, y] = center(b); loveBurst(x, y, [c1, "#fff"], 1.1); party(.5);
    };
  });
  stagger($("giftList"));
});

safe("scratch", () => {
  $("secret").textContent = C.secret || "";
  const sc = $("scratch"), sx = sc.getContext("2d", { willReadFrequently: true });
  let scratched = false, ready = false, drawing = false, lastPt = null, strokes = 0;
  function paint() {
    const w = sc.offsetWidth, h = sc.offsetHeight; if (!w) return;
    const d = Math.min(window.devicePixelRatio || 1, 2); sc.width = w * d; sc.height = h * d; sx.setTransform(d, 0, 0, d, 0, 0);
    sx.globalCompositeOperation = "source-over";
    const g = sx.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#ff7eb3"); g.addColorStop(.5, "#e0367a"); g.addColorStop(1, "#a46bff");
    sx.fillStyle = g; sx.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { sx.fillStyle = `rgba(255,255,255,${rand(.15, .55)})`; sx.beginPath(); sx.arc(rand(0, w), rand(0, h), rand(.8, 2.4), 0, 7); sx.fill(); }
    sx.fillStyle = "#fff"; sx.font = "700 21px Quicksand, sans-serif"; sx.textAlign = "center"; sx.textBaseline = "middle"; sx.fillText("Scratch me ✨", w / 2, h / 2);
    sx.globalCompositeOperation = "destination-out"; sx.lineCap = sx.lineJoin = "round"; sx.lineWidth = 40; ready = true;
  }
  hooks.gifts = () => { if (!ready) { setTimeout(paint, 60); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!strokes) paint(); }); } };
  const ptOf = e => { const r = sc.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  function scratchTo(p) {
    if (!ready) return;
    sx.beginPath(); const s = lastPt || p; sx.moveTo(s[0], s[1]); sx.lineTo(p[0] + .01, p[1]); sx.stroke(); lastPt = p;
    if (++strokes % 8 === 0) { check(); if (cx && !reduce) { const r = sc.getBoundingClientRect(); addPart({ k: "spark", x: r.left + p[0], y: r.top + p[1], vx: rand(-60, 60), vy: rand(-60, 20), drag: 2, s: rand(3, 6), col: pick(["#fff6c2", "#ffd1e6"]), max: .5 }); } }
  }
  function check() {
    if (scratched || !sc.width) return;
    const data = sx.getImageData(0, 0, sc.width, sc.height).data; let clear = 0, tot = 0;
    for (let i = 3; i < data.length; i += 64) { tot++; if (data[i] < 40) clear++; }
    if (clear / tot > .5) { scratched = true; sc.classList.add("gone"); loveAt(sc, 1.2); party(); toast("Secret revealed 💗"); }
  }
  sc.addEventListener("pointerdown", e => { drawing = true; try { sc.setPointerCapture(e.pointerId); } catch (er) {} lastPt = null; scratchTo(ptOf(e)); });
  sc.addEventListener("pointermove", e => { if (!drawing && e.pointerType !== "mouse") return; scratchTo(ptOf(e)); });
  sc.addEventListener("pointerup", () => { drawing = false; lastPt = null; check(); });
  sc.addEventListener("pointercancel", () => { drawing = false; lastPt = null; });
  sc.addEventListener("pointerleave", () => { lastPt = null; });
});

safe("cake", () => {
  let lit = 0, stream = null;
  const candles = () => [...$("candles").children];
  function blowOut(c) {
    if (!c || c.classList.contains("out")) return; c.classList.add("out"); c.setAttribute("aria-label", "Candle blown out"); vibrate(10);
    const r = c.getBoundingClientRect(); loveBurst(r.left + r.width / 2, r.top + 24, null, .3, { bloom: false });
    if (--lit === 0) {
      stopMic();
      $("done").textContent = `Happy birthday, ${C.name || ""}! 🎉`; restartAnim($("done"), "win"); $("relight").hidden = false;
      $("cakeScene").classList.add("glow"); loveAt($("cakeScene"), 1.8); party(1.5); rain(1);
    }
  }
  function build() {
    const box = $("candles"); box.textContent = ""; lit = Math.max(1, Math.min(C.candles || 5, 9));
    $("done").textContent = ""; $("relight").hidden = true; $("cakeScene").classList.remove("glow");
    for (let i = 0; i < lit; i++) {
      const c = el("button", "candle", null, box); c.type = "button"; c.setAttribute("aria-label", `Blow out candle ${i + 1}`); c.style.setProperty("--d", (-i * .23) + "s");
      el("span", "flame", null, c); el("span", "smoke", null, c); el("span", "stick", null, c);
      c.onclick = () => blowOut(c);
    }
  }
  function stopMic() {
    if (stream) { stream.getTracks().forEach(t => t.stop()); stream = null; }
    $("candles").classList.remove("windy"); $("blow").disabled = false; $("blow").textContent = "🎤 Blow with the microphone";
  }
  $("blow").onclick = () => {
    const md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) { toast("Microphone not available here. Tap the flames 🔥"); return; }
    md.getUserMedia({ audio: true }).then(s => {
      stream = s; const a = ac(); if (!a) { stopMic(); return; }
      const an = a.createAnalyser(); an.fftSize = 512; a.createMediaStreamSource(s).connect(an);
      const buf = new Uint8Array(an.fftSize); let loud = 0, lastOut = 0; const t0 = performance.now();
      $("blow").disabled = true; $("blow").textContent = "🌬️ Listening… blow now!";
      const loop = now => {
        if (!stream) return;
        an.getByteTimeDomainData(buf); let sum = 0; for (let i = 0; i < buf.length; i++) { const d = (buf[i] - 128) / 128; sum += d * d; }
        const rms = Math.sqrt(sum / buf.length);
        $("candles").classList.toggle("windy", rms > .08);
        if (rms > .15) { loud += 16; if (loud > 110 && now - lastOut > 220) { blowOut(candles().find(c => !c.classList.contains("out"))); lastOut = now; } } else loud = Math.max(0, loud - 10);
        if (lit > 0 && now - t0 < 30000 && current === "cake") requestAnimationFrame(loop); else stopMic();
      };
      requestAnimationFrame(loop);
    }).catch(() => toast("Microphone blocked. Tap the flames instead 🔥"));
  };
  $("relight").onclick = build;
  build();
});

safe("letter", () => {
  let typing = null;
  $("env").onclick = () => {
    const env = $("env"); if (env.classList.contains("open")) return; env.classList.add("open"); loveAt(env, .9); chime();
    setTimeout(() => {
      $("envWrap").hidden = true; const box = $("text"), body = $("letterBody"), chars = Array.from(C.letter || ""); let n = 0;
      box.hidden = false; $("skip").hidden = false;
      const finish = () => {
        clearInterval(typing); body.textContent = chars.join(""); $("sign").textContent = C.from || ""; $("skip").hidden = true; box.classList.add("done");
        requestAnimationFrame(() => $("sign").classList.add("show"));
        setTimeout(() => { loveAt($("sign"), 1.1); rain(1.2); chime(); }, 900);
      };
      $("skip").onclick = finish;
      if (reduce) return finish();
      typing = setInterval(() => {
        n = Math.min(chars.length, n + 2); body.textContent = chars.slice(0, n).join("");
        if (chars[n - 1] === "\n" && n % 3 === 0) { const r = body.getBoundingClientRect(); loveBurst(r.left + rand(20, r.width - 20), r.bottom - 10, null, .2, { bloom: false }); }
        if (n >= chars.length) finish();
      }, 34);
    }, reduce ? 0 : 1300);
  };
});

