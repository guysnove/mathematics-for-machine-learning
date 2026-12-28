/* A small kit for the experiments: a blackboard, sliders, buttons, and points you can drag.
   Each experiment is a function in SIMS. It sets up its controls and gives s.draw. */
const SIMS = {};
const CH = { w: "#f4f6ee", d: "#a9c0b5", y: "#ffd75e", p: "#ff9fb3", b: "#8ed2ff", g: "#a5e58f", k: "#17392f", f: "#2b5347" };
const fmt = (x, d = 2) => { const r = Math.round(x * 10 ** d) / 10 ** d; return (Object.is(r, -0) ? 0 : r).toLocaleString("en-US", { maximumFractionDigits: d }).replace("-", "−"); };
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const plur = (n, a, b) => `${fmt(n)} ${n === 1 ? a : b || a + "s"}`;
class Stage {
  constructor(el) {
    this.el = el; this.o = JSON.parse(el.dataset.opt || "{}"); this.v = {}; this.hs = [];
    this.svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); this.svg.setAttribute("role", "img");
    this.txt = document.createElement("p"); this.txt.className = "say"; this.txt.setAttribute("role", "status");
    this.ctl = document.createElement("div"); this.ctl.className = "ctl";
    el.append(this.svg, this.txt, this.ctl);
    let cur = null;
    const at = e => { const r = this.svg.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    this.svg.addEventListener("pointerdown", e => { const [x, y] = at(e); let b = 34; this.hs.forEach((h, i) => { const d = Math.hypot(h.x - x, h.y - y); if (d < b) { b = d; cur = i; } }); if (cur !== null) this.svg.setPointerCapture(e.pointerId); else if (this.tap) { this.tap(x, y); this.go(); } });
    this.svg.addEventListener("pointermove", e => { if (cur !== null && this.hs[cur]) { this.hs[cur].f(...at(e)); this.sync(); this.go(); } });
    ["pointerup", "pointercancel"].forEach(n => this.svg.addEventListener(n, () => cur = null));
    this.syncs = [];
  }
  slider(k, label, min, max, step, val, show) {
    this.v[k] = this.o[k] ?? val;
    const l = document.createElement("label"); l.innerHTML = `${label}<b></b><input type="range" min="${min}" max="${max}" step="${step}">`;
    const i = l.querySelector("input"), b = l.querySelector("b"); const f = show || (x => fmt(x));
    const up = () => { i.value = this.v[k]; b.textContent = f(this.v[k]); i.setAttribute("aria-valuetext", b.textContent); };
    i.oninput = () => { this.v[k] = +i.value; if (this.on) this.on(k); this.sync(); this.go(); }; this.syncs.push(up); up(); this.ctl.append(l); return i;
  }
  select(k, label, opts, val) {
    this.v[k] = this.o[k] ?? val ?? 0;
    const l = document.createElement("label"); l.innerHTML = `${label}<select>${opts.map((o, i) => `<option value="${i}">${o}</option>`).join("")}</select>`;
    const s = l.querySelector("select"); this.syncs.push(() => s.value = this.v[k]); s.value = this.v[k]; s.onchange = () => { this.v[k] = +s.value; if (this.on) this.on(k); this.sync(); this.go(); }; this.ctl.append(l); return s;
  }
  button(label, f, alt) { const b = document.createElement("button"); b.type = "button"; b.textContent = label; if (alt) b.className = "alt"; b.onclick = () => { f(b); this.sync(); this.go(); }; this.ctl.append(b); return b; }
  sync() { this.syncs.forEach(f => f()); }
  go() { this.W = this.svg.clientWidth || 340; if (!this.draw) return; this.hs = []; this.svg.innerHTML = ""; this.draw(this.W); if (!this.ctl.children.length) this.ctl.hidden = true; }
  h(H) { this.H = H; this.svg.setAttribute("viewBox", `0 0 ${this.W} ${H}`); this.svg.style.height = H + "px"; }
  say(t) { const h = t.replace(/\\\$/g, "\u0001").replace(/\$([^$]+)\$/g, (m, x) => katex.renderToString(x, { throwOnError: false })).replace(/\u0001/g, "$"); this.txt.innerHTML = h; this.txt.hidden = !t; this.svg.setAttribute("aria-label", t.replace(/<[^>]+>|\\?\$/g, "")); }
  mk(n, a, t) { const e = document.createElementNS("http://www.w3.org/2000/svg", n); for (const k in a) if (a[k] !== undefined) e.setAttribute(k, a[k]); if (t !== undefined) e.textContent = t; this.svg.append(e); return e; }
  line(x1, y1, x2, y2, c = "w", w = 2, dash) { return this.mk("line", { x1, y1, x2, y2, stroke: CH[c], "stroke-width": w, "stroke-dasharray": dash, "stroke-linecap": "round" }); }
  rect(x, y, w, h, c, stroke, sw = 1.5) { return this.mk("rect", { x, y, width: Math.max(0, w), height: Math.max(0, h), fill: c ? CH[c] : "none", stroke: stroke ? CH[stroke] : undefined, "stroke-width": stroke ? sw : undefined }); }
  dot(x, y, r = 7, c = "y", hollow) { return this.mk("circle", { cx: x, cy: y, r, fill: hollow ? CH.k : CH[c], stroke: CH[c], "stroke-width": hollow ? 2.5 : 0 }); }
  text(x, y, t, c = "w", size = 15, anchor = "middle", bold) { return this.mk("text", { x, y, "text-anchor": anchor, "font-size": size, "font-weight": bold ? 700 : undefined, style: `fill:${CH[c]}` }, t); }
  path(d, c = "w", w = 2.5, fill) { return this.mk("path", { d, stroke: c ? CH[c] : "none", "stroke-width": w, fill: fill ? CH[fill] : "none", "stroke-linejoin": "round", "stroke-linecap": "round" }); }
  handle(x, y, c, f) { this.mk("circle", { cx: x, cy: y, r: 15, fill: CH[c], opacity: .25 }); this.dot(x, y, 9, c).style.cursor = "grab"; this.hs.push({ x, y, f }); }
  arrow(x1, y1, x2, y2, c = "y", w = 3) { this.line(x1, y1, x2, y2, c, w); const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${x2 - 11 * Math.cos(a + t)} ${y2 - 11 * Math.sin(a + t)}`; if (Math.hypot(x2 - x1, y2 - y1) > 6) this.path(`M${p(.5)}L${x2} ${y2}L${p(-.5)}`, c, w); }
  hop(x1, x2, y, c = "y", up = 34) { if (Math.abs(x2 - x1) < 2) return; const h = Math.min(up, Math.abs(x2 - x1) * .5 + 8), s = Math.sign(x2 - x1); this.path(`M${x1} ${y - 6}C${x1} ${y - h * 1.3} ${x2} ${y - h * 1.3} ${x2} ${y - 7}`, c, 3); this.path(`M${x2 - 7} ${y - 15}L${x2} ${y - 6}L${x2 + 7} ${y - 15}`, c, 3); }
  /* a number line from a to b; gives the function value -> x */
  axis(y, a, b, step, o = {}) {
    const m = o.m ?? 26, X = v => m + (v - a) / (b - a) * (this.W - 2 * m);
    this.line(m - 14, y, this.W - m + 14, y, "w", 2); this.path(`M${this.W - m + 7} ${y - 6}L${this.W - m + 14} ${y}L${this.W - m + 7} ${y + 6}`, "w", 2);
    const n = Math.round((b - a) / step), every = o.every || Math.max(1, Math.ceil(n * (o.wide || 30) / (this.W - 2 * m)));
    const off = Math.round(a / step);
    for (let i = 0; i <= n; i++) { const v = a + i * step, lab = (i + off) % every === 0; this.line(X(v), y - (lab ? 7 : 4), X(v), y + (lab ? 7 : 4), "w", lab ? 2 : 1); if (lab) this.text(X(v), y + 25, o.f ? o.f(v) : fmt(v, o.d ?? 4), "w", 14); }
    X.inv = x => a + (x - m) / (this.W - 2 * m) * (b - a); return X;
  }
  /* a coordinate plane; gives X and Y (value -> place) and their opposites */
  plane(x0, x1, y0, y1, o = {}) {
    const W = this.W, H = o.H || Math.min(320, Math.max(230, W * .62)), m = 12, t = o.top || 8; if (!o.keep) this.h(H + t + 8);
    const L = o.left ?? m, X = v => L + (v - x0) / (x1 - x0) * (W - L - m), Y = v => t + H - (v - y0) / (y1 - y0) * H;
    const nice = r => { const p = 10 ** Math.floor(Math.log10(r)); return [1, 2, 5, 10].map(k => k * p).find(k => k >= r); };
    const sx = o.sx || nice((x1 - x0) / ((W - L) / 58)), sy = o.sy || nice((y1 - y0) / (H / 38)), ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1);
    for (let i = Math.ceil(x0 / sx - 1e-9); i * sx <= x1 + 1e-9; i++) { const v = i * sx; this.line(X(v), t, X(v), t + H, "f", 1); }
    for (let i = Math.ceil(y0 / sy - 1e-9); i * sy <= y1 + 1e-9; i++) { const v = i * sy; this.line(L, Y(v), W - m, Y(v), "f", 1); }
    this.line(L, Y(ay), W - m, Y(ay), "d", 1.5); this.line(X(ax), t, X(ax), t + H, "d", 1.5);
    const base = Math.min(Y(ay) + 16, t + H - 3);
    for (let i = Math.ceil(x0 / sx - 1e-9); i * sx <= x1 + 1e-9; i++) { const v = i * sx; if (Math.abs(v) > 1e-9 && X(v) > L + 12 && X(v) < W - m - 10) this.text(X(v), base, o.fx ? o.fx(v) : fmt(v, 3), "d", 13); }
    for (let i = Math.ceil(y0 / sy - 1e-9); i * sy <= y1 + 1e-9; i++) { const v = i * sy; if (Math.abs(v) > 1e-9 && Y(v) > t + 12 && Y(v) < t + H - 6) this.text(X(ax) + 5, Y(v) + 4, o.fy ? o.fy(v) : fmt(v, 3), "d", 13, "start"); }
    const P = { X, Y, x0, x1, y0, y1, ix: x => x0 + (x - L) / (W - L - m) * (x1 - x0), iy: y => y0 + (t + H - y) / H * (y1 - y0), t, H, L };
    if (o.xn) this.text(W - m, base - 21 < t + 8 ? base : base - 21, o.xn, "d", 13, "end"); if (o.yn) this.text(X(ax) + 5, t + 11, o.yn, "d", 13, "start");
    return P;
  }
  curve(P, f, c = "y", w = 3, a = P.x0, b = P.x1, dash) {
    let d = "", up = 1; const n = 160;
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x), Y = P.Y(y); if (!isFinite(y) || Y < P.t - 1 || Y > P.t + P.H + 1) { up = 1; continue; } d += (up ? "M" : "L") + P.X(x).toFixed(1) + " " + Y.toFixed(1); up = 0; }
    const e = d && this.path(d, c, w); if (e && dash) e.setAttribute("stroke-dasharray", dash); return e;
  }
  /* text that never leaves the board */
  label(x, y, t, c = "w", size = 14, bold = 1) { const e = this.text(x, y, t, c, size, "middle", bold), b = e.getBBox(); if (b.x < 4) e.setAttribute("x", x + 4 - b.x); if (b.x + b.width > this.W - 4) e.setAttribute("x", x - (b.x + b.width - this.W + 4)); if (b.y < 1) e.setAttribute("y", y + 1 - b.y); return e; }
}
const sg = (v, first) => (v < 0 ? "-" : first ? "" : "+") + Math.abs(+v.toFixed(4));
/* a polynomial as a formula: poly([1,-2,3]) -> x^2-2x+3 */
const poly = (c, x = "x") => { const n = c.length - 1; const s = c.map((v, i) => { if (!v) return ""; const k = n - i, a = Math.abs(+v.toFixed(3)); return (v < 0 ? "-" : "+") + (a === 1 && k ? "" : a) + (k ? x + (k > 1 ? `^${k}` : "") : ""); }).join("").replace(/^\+/, ""); return s || "0"; };
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".stage").forEach(el => {
    const f = SIMS[el.dataset.sim]; if (!f) { console.error("No experiment called " + el.dataset.sim); return; }
    const s = new Stage(el); f(s); s.go(); el._s = s;
    let w = s.W; new ResizeObserver(() => { if (Math.abs((s.svg.clientWidth || w) - w) > 2) { w = s.svg.clientWidth; s.go(); } }).observe(el);
  });
});
