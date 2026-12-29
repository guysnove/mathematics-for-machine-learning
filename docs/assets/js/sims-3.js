/* MicroSims of Chapter 3 */
SIMS.subsets = s => {
  s.slider("n", "Elements in the set", 0, 5, 1, 3); s.v.k = 5; s.slider("k", "Subset number", 0, 31, 1, 5); s.on = () => { s.v.k = Math.min(s.v.k, 2 ** s.v.n - 1); };
  s.draw = W => { s.h(120); const { n, k } = s.v, L = "abcde".slice(0, n).split(""), c = Math.min(66, (W - 20) / 5), x0 = W / 2 - n * c / 2; if (!n) s.text(W / 2, 60, "{ }", "d", 26); L.forEach((l, i) => { const on = k >> i & 1; s.mk("circle", { cx: x0 + (i + .5) * c, cy: 52, r: 23, fill: on ? CH.y : CH.f }); s.text(x0 + (i + .5) * c, 58, l, on ? "k" : "w", 20, "middle", 1); s.text(x0 + (i + .5) * c, 98, on ? "in" : "out", on ? "y" : "d", 14); }); const S = L.filter((l, i) => k >> i & 1); s.say(`Subset: ${S.length ? "{" + S.join(", ") + "}" : "the empty set { }"}. ` + (n ? `Every element is in or out, so there are $${Array(n).fill(2).join("\\times")}${n > 1 ? "=" + 2 ** n : ""}$ subsets.` : "The empty set has exactly one subset: itself.")); };
};
const VR = { "A or B (union)": [1, 1, 1, 0], "A and B (intersection)": [0, 1, 0, 0], "not A": [0, 0, 1, 1], "A without B": [1, 0, 0, 0], "not (A or B)": [0, 0, 0, 1], "not (A and B)": [1, 0, 1, 1] };
const vennDraw = (s, W, H, R, texts, cols = ["y", "g", "b"]) => {
  const r = Math.min(H / 2 - 22, W / 4.1), d = r * .62, cx = W / 2, cy = H / 2 + 4, id = "v" + Math.random().toString(36).slice(2);
  s.mk("rect", { x: 6, y: 6, width: W - 12, height: H - 8, fill: R[3] ? CH.f : "none", stroke: CH.d, "stroke-width": 1.5 });
  const cp = s.mk("clipPath", { id }); const c = document.createElementNS("http://www.w3.org/2000/svg", "circle"); c.setAttribute("cx", cx + d); c.setAttribute("cy", cy); c.setAttribute("r", r); cp.append(c);
  s.mk("circle", { cx: cx - d, cy, r, fill: R[0] ? CH.y : CH.k }); s.mk("circle", { cx: cx + d, cy, r, fill: R[2] ? CH.b : CH.k }); s.mk("circle", { cx: cx - d, cy, r, fill: R[1] ? CH.g : CH.k, "clip-path": `url(#${id})` });
  s.mk("circle", { cx: cx - d, cy, r, fill: "none", stroke: CH.w, "stroke-width": 2 }); s.mk("circle", { cx: cx + d, cy, r, fill: "none", stroke: CH.w, "stroke-width": 2 });
  s.text(cx - d - r * .72, cy - r * .82, "A", "w", 18, "middle", 1); s.text(cx + d + r * .72, cy - r * .82, "B", "w", 18, "middle", 1);
  const P = [[cx - d - r * .38, cy], [cx, cy], [cx + d + r * .38, cy], [W - 34, H - 18 - (texts[3].length - 1) * 10]]; texts.forEach((t, i) => t.forEach((l, j) => s.text(P[i][0], P[i][1] + 6 + (j - (t.length - 1) / 2) * 19, l, R[i] && i < 3 ? "k" : "w", 16, "middle", 1)));
};
SIMS.venn = s => {
  const N = Object.keys(VR); s.select("op", "Show", N, 0); let A = new Set(s.o.A || [1, 2, 3, 4]), B = new Set(s.o.B || [3, 4, 5, 6]); const U = s.o.U || 8;
  s.slider("x", "Choose a number", 1, U, 1, 5); s.button("Into or out of A", () => A.has(s.v.x) ? A.delete(s.v.x) : A.add(s.v.x)); s.button("Into or out of B", () => B.has(s.v.x) ? B.delete(s.v.x) : B.add(s.v.x));
  s.draw = W => {
    const H = 220; s.h(H); const R = VR[N[s.v.op]], G = [[], [], [], []]; for (let i = 1; i <= U; i++) G[A.has(i) ? B.has(i) ? 1 : 0 : B.has(i) ? 2 : 3].push(i);
    const T = G.map((g, i) => { const o = [], m = i === 3 ? 2 : i === 1 ? 2 : 3; for (let k = 0; k < g.length; k += m) o.push(g.slice(k, k + m).join("  ")); return o; }); vennDraw(s, W, H, R, T);
    const S = G.flatMap((g, i) => R[i] ? g : []).sort((a, b) => a - b), f = x => x.length ? "{" + x.join(", ") + "}" : "the empty set"; s.say(`A = ${f([...A].sort((a, b) => a - b))}, B = ${f([...B].sort((a, b) => a - b))}. ${N[s.v.op]}: <span class="y">${f(S)}</span>. That is ${plur(S.length, "element")} of ${U}.`);
  };
};
SIMS.venncount = s => {
  s.slider("a", "In A", 0, 60, 1, 35); s.slider("b", "In B", 0, 60, 1, 22); s.slider("m", "In both", 0, 60, 1, 12); s.slider("t", "Everybody", 20, 120, 1, 60); const fix = () => { const v = s.v; v.m = Math.min(v.m, v.a, v.b); v.t = Math.max(v.t, v.a + v.b - v.m); }; s.on = fix;
  s.draw = W => { const { a, b, m, t } = s.v; s.h(210); vennDraw(s, W, 210, [1, 1, 1, 0], [[a - m], [m], [b - m], [t - a - b + m]]); s.say(`At least one: $${a}+${b}-${m}=${a + b - m}$. Neither: $${t}-${a + b - m}=${t - a - b + m}$. Exactly one: $${a - m}+${b - m}=${a + b - 2 * m}$.` + (m === 0 ? " Nobody is in both, so you can simply add." : "")); };
};
const DE = { "the sum is 7": (a, b) => a + b === 7, "the sum is at least 10": (a, b) => a + b >= 10, "both numbers are equal": (a, b) => a === b, "at least one 6": (a, b) => a === 6 || b === 6, "both are odd": (a, b) => a % 2 && b % 2, "the sum is 8": (a, b) => a + b === 8, "the second is larger": (a, b) => b > a };
SIMS.pairs = s => {
  const N = Object.keys(DE), two = s.o.two; s.select("e", two ? "Yellow event" : "Event", N, two ? 5 : 0); if (two) s.select("f", "Blue event", N, 3);
  s.draw = W => {
    const c = Math.min(38, (W - 60) / 6), x0 = (W - 6 * c) / 2 + 10, y0 = 34; s.h(6 * c + 50); let n = 0, m = 0, k = 0; s.text(x0 + 3 * c, 14, "second die", "d", 13);
    for (let a = 1; a <= 6; a++) { s.text(x0 + (a - .5) * c, 29, a, "w", 14); s.text(x0 - 12, y0 + (a - .5) * c + 5, a, "w", 14); for (let b = 1; b <= 6; b++) { const p = !!DE[N[s.v.e]](a, b), q = two && !!DE[N[s.v.f]](a, b); n += p; m += q; k += p && q; s.rect(x0 + (b - 1) * c, y0 + (a - 1) * c, c, c, p && q ? "g" : p ? "y" : q ? "b" : "f", "k", 2); if (c > 30) s.text(x0 + (b - .5) * c, y0 + (a - .5) * c + 5, `${a},${b}`, p || q ? "k" : "d", 13); } }
    const f = v => `\\frac{${v}}{36}` + (gcd(v, 36) > 1 && v ? `=${low(v, 36)}` : ""); s.say(two ? `Yellow: ${n}. Blue: ${m}. Both (green): ${k}. One or the other: $${n}+${m}-${k}=${n + m - k}$, so the probability is $${f(n + m - k)}$.` : `The rows show the first die. ${n} of 36 pairs belong to the event, so the probability is $${f(n)}$.`);
  };
};
SIMS.intervals = s => {
  s.slider("a", "Yellow from", -10, 9, 1, -2); s.slider("b", "Yellow to", -9, 10, 1, 3); s.slider("c", "Blue from", -10, 9, 1, 1); s.slider("d", "Blue to", -9, 10, 1, 5); s.on = k => { const v = s.v; if (v.b <= v.a) k === "a" ? v.b = v.a + 1 : v.a = v.b - 1; if (v.d <= v.c) k === "c" ? v.d = v.c + 1 : v.c = v.d - 1; };
  s.draw = W => { s.h(140); const { a, b, c, d } = s.v, X = s.axis(96, -10, 10, 1), n = v => fmt(v); s.line(X(a), 30, X(b), 30, "y", 5); s.dot(X(a), 30, 7, "y"); s.dot(X(b), 30, 7, "y"); s.line(X(c), 56, X(d), 56, "b", 5); s.dot(X(c), 56, 7, "b", 1); s.dot(X(d), 56, 7, "b", 1);
    const lo = Math.max(a, c), hi = Math.min(b, d), L = c >= a ? "(" : "[", R = d <= b ? ")" : "]"; if (lo < hi) s.line(X(lo), 96, X(hi), 96, "g", 8);
    const u = lo < hi || (lo === hi && false) ? `${a <= c ? "[" : "("}${n(Math.min(a, c))}, ${n(Math.max(b, d))}${b >= d ? "]" : ")"}` : null; s.say(`Yellow: [${n(a)}, ${n(b)}], ends included. Blue: (${n(c)}, ${n(d)}), ends not included. ` + (lo < hi ? `Both (green): ${L}${n(lo)}, ${n(hi)}${R}. One or the other: ${u}.` : "They have no number in common.")); };
};
SIMS.truth = s => {
  s.v.p = 1; s.v.q = 0; s.button("Change p", () => s.v.p ^= 1); s.button("Change q", () => s.v.q ^= 1); const C = [["p and q", (p, q) => p && q], ["p or q", (p, q) => p || q], ["if p then q", (p, q) => !p || q], ["if q then p", (p, q) => !q || p], ["if not q then not p", (p, q) => q || !p]];
  s.draw = W => { s.h(236); const { p, q } = s.v, L = (x, y, t, on) => { s.dot(x, y, 11, on ? "y" : "f"); s.text(x + 20, y + 5, `${t}: ${on ? "true" : "false"}`, on ? "y" : "d", 16, "start", 1); }; L(28, 28, "p, it rains", p); L(28, 58, "q, the street is wet", q); s.line(14, 82, W - 14, 82, "f", 2); C.forEach(([n, f], i) => L(28, 106 + i * 28, n, !!f(p, q))); s.say(p && !q ? "The promise “if p then q” is broken only here: p is true and q is false." : !p ? "p is false. The promise “if p then q” says nothing about this case, so it is not broken." : "Both are true, and all five statements are true."); };
};
SIMS.nested = s => {
  const Q = [["n ends in 0", "n is divisible by 5", n => n % 10 === 0, n => n % 5 === 0], ["n is greater than 0", "n is greater than 20", n => n > 0, n => n > 20], ["n is even", "n is divisible by 2", n => n % 2 === 0, n => n % 2 === 0], ["n is odd", "n is greater than 20", n => n % 2, n => n > 20]];
  s.select("c", "p and q", Q.map(q => `p: ${q[0]}. q: ${q[1]}`), 0); s.slider("n", "Try a number n", 1, 60, 1, 15); let seen = {}; s.on = k => { if (k === "c") seen = {}; };
  s.draw = W => { s.h(170); const q = Q[s.v.c], n = s.v.n, a = !!q[2](n), b = !!q[3](n); seen[a + "" + b] = n; const c = (W - 24) / 2; [["truetrue", "p and q true", 0, 0], ["truefalse", "p true, q false", 1, 0], ["falsetrue", "p false, q true", 0, 1], ["falsefalse", "both false", 1, 1]].forEach(([k, t, x, y]) => { s.rect(12 + x * c, 10 + y * 76, c - 6, 70, k === a + "" + b ? "y" : "f"); const col = k === a + "" + b ? "k" : "w"; s.text(12 + x * c + c / 2, 38 + y * 76, t, col, 14); s.text(12 + x * c + c / 2, 62 + y * 76, k in seen ? "for example " + seen[k] : "none found yet", col, 13); }); s.say(`n = ${n}: p is ${a}, q is ${b}. ` + ("truefalse" in seen ? "You found p without q, so p is not enough for q. " : "No p without q so far. ") + ("falsetrue" in seen ? "You found q without p, so p is not needed for q." : "")); };
};
const isP = n => { if (n < 2) return 0; for (let d = 2; d * d <= n; d++) if (n % d === 0) return d === n; return 1; };
SIMS.primes41 = s => {
  s.slider("n", "n", 0, 45, 1, 3); s.button("Next n", () => s.v.n = Math.min(45, s.v.n + 1));
  s.draw = W => { s.h(100); const c = (W - 24) / 46; for (let i = 0; i <= 45; i++) { const p = isP(i * i + i + 41); s.rect(12 + i * c, 40, c - 1.5, 30, i > s.v.n ? "f" : p ? "g" : "p"); } s.text(12 + (s.v.n + .5) * c, 30, "", "w"); s.path(`M${12 + (s.v.n + .5) * c - 5} 24L${12 + (s.v.n + .5) * c} 34L${12 + (s.v.n + .5) * c + 5} 24Z`, "y", 1, "y"); s.text(12, 90, "green: prime, pink: not prime", "d", 13, "start"); const n = s.v.n, v = n * n + n + 41; let d = 2; while (v % d) d++; s.say(`$${n}^2+${n}+41=${v}$. ` + (d === v ? `${fmt(v)} is a prime number.` + (n > 20 && n < 40 ? " Are you convinced now that it always works?" : "") : `$${v}=${d}\\times${v / d}$. Not a prime number!`)); };
};
SIMS.oddeven = s => {
  s.slider("a", "First number", 1, 13, 1, 7); s.slider("b", "Second number", 1, 13, 1, 5);
  s.draw = W => { s.h(110); const { a, b } = s.v, g = Math.min(20, (W - 40) / 15), y = 36; let x = 24; const put = (n, c, x0, flip) => { for (let i = 0; i < n; i++) { const k = flip ? n - 1 - i : i, col = Math.floor(k / 2); s.dot(x0 + (flip ? Math.floor((n + 1) / 2) - 1 - col : col) * g, y + (flip && n % 2 ? 1 - k % 2 : k % 2) * g, g * .38, c); } return x0 + Math.ceil(n / 2) * g; }; const e = put(a, "y", x); const st = a % 2 && b % 2 ? e - g : e; put(b, "b", st, 1); const o = n => n % 2 ? "odd" : "even"; s.say(`${a} is ${o(a)}, ${b} is ${o(b)}, and $${a}+${b}=${a + b}$ is ${o(a + b)}. ` + (a % 2 && b % 2 ? "Each number has one dot without a partner. Together the two dots make a pair." : a % 2 || b % 2 ? "One dot has no partner, and nobody can help it." : "All dots have partners before and after.")); };
};
SIMS.smaller = s => {
  const full = v => v.toFixed(14).replace(/\.?0+$/, ""); s.v.k = 0; s.slider("x", "You say: the smallest positive number is", .1, 1, .1, 1); s.on = () => s.v.k = 0; s.button("The book answers", () => s.v.k = Math.min(12, s.v.k + 1)); s.button("Start again", () => s.v.k = 0, 1);
  s.draw = W => { s.h(110); const x = s.v.x, m = 26, X = v => m + v * (W - 2 * m); s.line(m, 60, W - m, 60, "w", 2); [0, 1].forEach(v => { s.line(X(v), 52, X(v), 68, "w", 2); s.text(X(v), 90, v); }); for (let i = 0; i <= s.v.k; i++) s.dot(X(x / 2 ** i), 60, i === s.v.k ? 8 : 4, i === s.v.k ? "y" : "d"); const v = x / 2 ** s.v.k; s.say(s.v.k ? `Half of ${full(2 * v)} is ${full(v)}. It is smaller, and still greater than 0. So your number was not the smallest.` : `You claim that ${x} is the smallest positive number. Let the book answer.`); };
};
SIMS.stairs = s => {
  s.slider("n", "n", 1, 10, 1, 4);
  s.draw = W => { const n = s.v.n, g = Math.min(20, (W - 40) / 11); s.h(10 * g + 24); const x0 = (W - (n + 1) * g) / 2, y0 = 10 * g + 12; for (let r = 0; r < n; r++) for (let c = 0; c <= n; c++) s.rect(x0 + c * g, y0 - (r + 1) * g, g, g, c < n - r ? "y" : "b", "k", 2); s.say(`Yellow: $${n > 5 ? `1+2+\\dots+${n}` : Array.from({ length: n }, (_, i) => i + 1).join("+")}$. Blue is the same staircase, turned around. Together they fill $${n}\\times${n + 1}=${n * (n + 1)}$ squares. So yellow is half of it: $${n * (n + 1) / 2}$.`); };
};
SIMS.dominoes = s => {
  s.v.t = 0; s.select("m", "What is true?", ["The first falls, and each one pushes the next", "Each one pushes the next, but nobody pushes the first", "The first falls, but number 4 does not push number 5"], 0); s.on = () => s.v.t = 0; s.button("Go", () => s.v.t = 1); s.button("Set up again", () => s.v.t = 0, 1);
  s.draw = W => { s.h(110); const n = 10, c = (W - 50) / n, fall = !s.v.t ? 0 : [n, 0, 4][s.v.m]; s.line(10, 86, W - 10, 86, "w", 2); for (let i = 0; i < n; i++) { const x = 18 + i * c, r = s.mk("rect", { x, y: 34, width: 8, height: 52, fill: i < fall ? CH.y : CH.b }); if (i < fall) r.setAttribute("transform", `rotate(${i === fall - 1 && fall < n ? 24 : 58} ${x + 8} 86)`); s.text(x + 4, 104, i + 1, "d", 13); } s.say(!s.v.t ? "Will all of them fall? Decide first, then press Go." : s.v.m === 0 ? "All fall. It would also work with a million dominoes." : s.v.m === 1 ? "Nothing happens. The start is missing." : "Number 5 stays, and so do all after it. One missing step is enough."); };
};
