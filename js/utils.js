"use strict";
const C = window.CONFIG || {};
const $ = id => document.getElementById(id);
const el = (tag, cls, text, parent) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.append(e); return e; };
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.random() * a.length | 0];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mq = q => !!(window.matchMedia && matchMedia(q).matches);
const reduce = mq("(prefers-reduced-motion: reduce)");
const fine = mq("(hover: hover) and (pointer: fine)");
const vibrate = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const restartAnim = (node, cls) => { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); };
const safe = (name, fn) => { try { fn(); } catch (e) { if (window.console) console.error("[" + name + "]", e); } };
const TAU = Math.PI * 2;
const center = node => { const r = node.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

