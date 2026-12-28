/* Experiments of Chapter 1, and the one on the first page. */
const slice = (cx, cy, r, i, n) => { if (n === 1) return `M${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}`; const a = -Math.PI / 2 + i * 2 * Math.PI / n, b = a + 2 * Math.PI / n; return `M${cx} ${cy}L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}A${r} ${r} 0 ${n < 2 ? 1 : 0} 1 ${cx + r * Math.cos(b)} ${cy + r * Math.sin(b)}Z`; };
const fr = (a, b) => `\\frac{${a}}{${b}}`;
const low = (a, b) => { const g = gcd(a, b); return b / g === 1 ? `${a / g}` : fr(a / g, b / g); };

SIMS.shop = s => {
  s.slider("n", "Apples sold", 0, 7, 1, 2);
  s.slider("p", "Price of one apple", 1, 5, 1, 1, x => "$" + x);
  s.tap = (x, y) => { const i = Math.floor((x - 14) / ((s.W - 28) / 7)); if (y < 95) { s.v.n = 7 - i <= s.v.n ? Math.max(0, 6 - i) : 7 - i; s.sync(); } };
  s.draw = W => {
    s.h(190); const st = (W - 28) / 7, r = Math.min(20, st * .38), { n, p } = s.v;
    for (let i = 0; i < 7; i++) { const x = 14 + st * (i + .5), there = i < 7 - n; s.dot(x, 48, r, there ? "p" : "f"); if (there) { s.line(x, 48 - r, x + 3, 48 - r - 8, "g", 3); s.text(x, 54, i + 1, "k", 16, "middle", 1); } }
    s.line(10, 48 + r + 8, W - 10, 48 + r + 8, "w", 4);
    const L = 96, w = W - L - 50;
    s.text(12, 126, "On the shelf", "w", 14, "start"); s.rect(L, 112, w * (7 - n) / 7, 18, "p"); s.text(L + w * (7 - n) / 7 + 8, 127, 7 - n, "p", 17, "start", 1);
    s.text(12, 164, "Cash box", "w", 14, "start"); s.rect(L, 150, w * n * p / 35, 18, "y"); s.text(L + w * n * p / 35 + 8, 165, "$" + n * p, "y", 17, "start", 1);
    s.say(`On the shelf: $7-${n}=${7 - n}$. In the cash box: $${n}\\times ${p}=${n * p}$ dollars.`);
  };
};
SIMS.place = s => {
  s.slider("h", "Hundreds", 0, 9, 1, 3); s.slider("t", "Tens", 0, 9, 1, 4); s.slider("o", "Ones", 0, 9, 1, 7);
  s.draw = W => {
    s.h(200); const { h, t, o } = s.v, c = W / 3, q = Math.min(4.2, (c - 24) / 36);
    ["Hundreds", "Tens", "Ones"].forEach((n, i) => { s.text(c * (i + .5), 24, n, "d", 14); s.text(c * (i + .5), 60, [h, t, o][i], "pby"[i], 34, "middle", 1); });
    for (let i = 0; i < h; i++) { const x = 12 + (i % 3) * q * 12, y = 74 + Math.floor(i / 3) * q * 11 * .9; s.rect(x, y, q * 10, q * 9, "p", "k", 1); }
    for (let i = 0; i < t; i++) s.rect(c + 12 + i * q * 3.6, 74, q * 2.4, q * 24, "b", "k", 1);
    for (let i = 0; i < o; i++) s.rect(2 * c + 14 + (i % 3) * q * 7, 74 + Math.floor(i / 3) * q * 7, q * 4.5, q * 4.5, "y");
    s.say(`$${h}\\times100+${t}\\times10+${o}\\times1=${h * 100}+${t * 10}+${o}=${h * 100 + t * 10 + o}$`);
  };
};
SIMS.jump = s => {
  const R = s.o.range || 10, u = s.o.unit || "";
  s.slider("a", s.o.la || "Start", -R, R, 1, 3); s.slider("b", s.o.lb || "Move", -R, R, 1, -5, x => x < 0 ? fmt(-x) + " to the left" : x > 0 ? fmt(x) + " to the right" : "0");
  s.draw = W => {
    s.h(150); const { a, b } = s.v, X = s.axis(98, -2 * R, 2 * R, 1, { wide: 34 }), e = a + b;
    s.line(X(0), 70, X(0), 106, "d", 2);
    s.hop(X(a), X(e), 98, "y", 52); s.dot(X(a), 98, 8, "b"); s.dot(X(e), 98, 8, "p"); s.text(X(a), b ? 146 : 80, "start", "b", 14); if (b) s.text(X(e), Math.abs(X(a) - X(e)) < 50 ? 24 : 146, "end", "p", 14);
    const n = x => x < 0 ? `(${x})` : x;
    let t = `Start at ${fmt(a)}${u}, ${b < 0 ? "move left " + fmt(-b) : b > 0 ? "move right " + fmt(b) : "stay"}, end at <span class="p">${fmt(e)}${u}</span>. $${a}+${n(b)}=${e}$` + (b < 0 ? `, the same as $${a}-${-b}=${e}$` : "") + ".";
    if (a * e < 0) t += ` On the way you pass 0: first ${fmt(Math.abs(a))} steps, then ${fmt(Math.abs(e))} more.`;
    s.say(t);
  };
};
SIMS.zoom = s => {
  const N = [["1/4", "0.250000000000"], ["1/3", "0.333333333333"], ["2/11", "0.181818181818"], ["√2, the diagonal of a square with side 1", "1.414213562373"], ["π, one turn of a circle with width 1", "3.141592653589"]];
  s.select("k", "Number", N.map(x => x[0]), 3); s.v.z = 0; s.on = k => { if (k === "k") s.v.z = 0; };
  s.button("Zoom in 10 times", () => s.v.z = Math.min(9, s.v.z + 1)); s.button("Zoom out", () => s.v.z = Math.max(0, s.v.z - 1), 1);
  s.draw = W => {
    s.h(165); const d = N[s.v.k][1], z = s.v.z, cut = z ? d.slice(0, 2 + z - 1).replace(/\.$/, "") : null;
    const lo = z ? d.slice(0, z === 1 ? 1 : z + 1) : "0", m = 30, w = W - 2 * m;
    // window: z=0 -> 0..10 ; z=1 -> unit ; ...
    const rest = z === 0 ? parseFloat(d) / 10 : parseFloat("0." + d.replace(".", "").slice(z)), x = m + rest * w;
    s.line(m, 90, W - m, 90, "w", 2);
    for (let i = 0; i <= 10; i++) { const X = m + i * w / 10; s.line(X, i % 5 ? 85 : 80, X, i % 5 ? 95 : 100, "w", i % 5 ? 1 : 2); }
    const up = z === 0 ? "10" : z === 1 ? String(+lo + 1) : (parseFloat(lo) + 10 ** -(z - 1)).toFixed(z - 1);
    s.text(m - 20, 126, lo, "w", 15, "start"); s.text(W - m + 20, 126, up, "w", 15, "end");
    const exact = Math.abs(rest * 10 - Math.round(rest * 10)) < 1e-9;
    s.arrow(x, 34, x, 80, "y"); s.dot(x, 90, 6, "y"); s.text(Math.max(60, Math.min(W - 60, x)), 24, N[s.v.k][0].split(",")[0], "y", 17, "middle", 1);
    s.text(W / 2, 154, z ? `Magnified ${fmt(10 ** z)} times` : "From 0 to 10", "d", 14);
    s.say(exact ? (rest === 0 && z ? "The point is exactly on the first mark, and it will stay there. This decimal number ends." : "The point is exactly on a mark. This decimal number ends.") : `The point is between two marks. The number starts with <span class="y">${z === 0 ? d.slice(0, 1) : d.slice(0, z + 2)}</span>…` + (z > 5 ? (s.v.k < 3 ? " The same digits come back again and again." : " No group of digits comes back again and again.") : " Zoom in to see more digits."));
  };
};
SIMS.distance = s => {
  s.slider("a", "First number", -10, 10, .5, -4); s.slider("b", "Second number", -10, 10, .5, 6);
  s.draw = W => {
    s.h(160); const { a, b } = s.v, X = s.axis(96, -10, 10, 1), y = 96, m = (a + b) / 2, set = k => x => s.v[k] = Math.max(-10, Math.min(10, Math.round(X.inv(x) * 2) / 2));
    s.line(X(a), y, X(b), y, "y", 6); s.line(X(a), 56, X(b), 56, "y", 2); s.line(X(a), 50, X(a), 62, "y", 2); s.line(X(b), 50, X(b), 62, "y", 2);
    s.text(X(m), 44, fmt(Math.abs(a - b)), "y", 18, "middle", 1);
    s.path(`M${X(m) - 6} ${y - 16}L${X(m)} ${y - 5}L${X(m) + 6} ${y - 16}Z`, "g", 1, "g"); s.label(X(m), 148, "midpoint " + fmt(m), "g", 14, 0);
    s.handle(X(a), y, "b", set("a")); s.handle(X(b), y, "p", set("b"));
    const n = x => x < 0 ? `(${x})` : x;
    s.say(`Distance: ${fmt(Math.abs(a - b))}. Midpoint: $(${a}+${n(b)})\\div2=${m}$. ` + (a * b < 0 ? `The points are on two sides of 0, so the distance is $${Math.abs(a)}+${Math.abs(b)}=${Math.abs(a - b)}$.` : `Drag a point to move it.`));
  };
};
SIMS.array = s => {
  s.slider("r", "Rows", 1, 10, 1, 3); s.slider("c", "Dots in a row", 1, 12, 1, 4); s.button("Turn it", () => { const { r, c } = s.v; if (c <= 10) { s.v.r = c; s.v.c = r; } });
  s.draw = W => {
    const { r, c } = s.v, g = Math.min(26, (W - 60) / 12); s.h(10 * g + 30);
    const x0 = (W - (c - 1) * g) / 2, y0 = (10 * g + 30 - (r - 1) * g) / 2;
    for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) s.dot(x0 + j * g, y0 + i * g, g * .32, i % 2 ? "b" : "y");
    s.say(`${plur(r, "row")} of ${c}: $${r}\\times${c}=${r * c}$. Backwards: $${r * c}\\div${r}=${c}$ and $${r * c}\\div${c}=${r}$.` + (c > 10 ? " (To turn it, use at most 10 dots in a row.)" : ""));
  };
};
SIMS.cut = s => {
  s.slider("d", "Cut each whole into", 1, 12, 1, 4, x => plur(x, "part")); s.slider("n", "Take", 0, 24, 1, 3, x => plur(x, "part"));
  s.on = () => { s.v.n = Math.min(s.v.n, 2 * s.v.d); };
  s.draw = W => {
    const { n, d } = s.v, r = Math.min(62, W / 6); s.h(2 * r + 130);
    for (let k = 0; k < 2; k++) { const cx = W / 2 + (k ? 1 : -1) * (r + 16); for (let i = 0; i < d; i++) s.path(slice(cx, r + 14, r, i, d), "k", 2, k * d + i < n ? "y" : "f"); }
    const y = 2 * r + 72, m = 26, X = v => m + v / 2 * (W - 2 * m);
    s.line(m, y, W - m, y, "w", 2); for (let i = 0; i <= 2 * d; i++) { const b = i % d === 0; s.line(X(i / d), y - (b ? 9 : 5), X(i / d), y + (b ? 9 : 5), "w", b ? 2 : 1); if (b) s.text(X(i / d), y + 28, i / d); }
    s.line(X(0), y, X(n / d), y, "y", 6); s.dot(X(n / d), y, 8, "y");
    s.say(`$${fr(n, d)}$: ${plur(n, "part")}, each of size $${fr(1, d)}$. As a division, $${n}\\div${d}=${low(n, d)}$. ` + (n > d ? "This is more than one whole." : n === d ? "This is exactly one whole." : n === 0 ? "Nothing is taken." : "This is less than one whole."));
  };
};
SIMS.same = s => {
  s.slider("d", "Bottom number", 2, 8, 1, 3); s.slider("n", "Top number", 1, 8, 1, 2); s.slider("k", "Cut every part into", 1, 6, 1, 1);
  s.on = () => { s.v.n = Math.min(s.v.n, s.v.d); };
  s.draw = W => {
    s.h(170); const { n, d, k } = s.v, x = 16, w = W - 32;
    [[1, 24], [k, 92]].forEach(([q, y], j) => { const D = d * q; for (let i = 0; i < D; i++) s.rect(x + i * w / D, y, w / D, 44, i < n * q ? "yb"[j] : "f", "k", 2); });
    s.line(x + w * n / d, 14, x + w * n / d, 146, "p", 2, "5 5");
    s.text(x, 162, `${n}/${d} above, ${n * k}/${d * k} below`, "d", 14, "start");
    s.say(`$${fr(n, d)}=${fr(n + "\\times" + k, d + "\\times" + k)}=${fr(n * k, d * k)}$. ${k > 1 ? "There are more parts, and they are smaller. The colored amount is the same." : "Now cut every part into smaller parts."}`);
  };
};
SIMS.addfrac = s => {
  const F = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [1, 6], [5, 6], [3, 8]], nm = F.map(f => f.join("/"));
  s.select("a", "First fraction", nm, 0); s.select("b", "Second fraction", nm, 1); s.v.c = 0; s.on = () => s.v.c = 0;
  s.button("Cut into equal parts", () => s.v.c = 1); s.button("Undo the cut", () => s.v.c = 0, 1);
  s.draw = W => {
    s.h(196); const [a, b] = F[s.v.a], [p, q] = F[s.v.b], c = s.v.c, L = b * q / gcd(b, q), x = 16, w = (W - 32) / 2;
    const bar = (y, n, d, col, x0 = x) => { const D = c ? L : d, N = c ? n * L / d : n; for (let i = 0; i < D; i++) s.rect(x0 + i * w / D, y, w / D, 34, i < N ? col : "f", "k", 1.5); };
    bar(14, a, b, "y"); s.text(x + w + 12, 37, c ? `${a * L / b}/${L}` : `${a}/${b}`, "y", 17, "start", 1);
    bar(58, p, q, "b"); s.text(x + w + 12, 81, c ? `${p * L / q}/${L}` : `${p}/${q}`, "b", 17, "start", 1);
    const y = 124; s.rect(x, y, w * 2, 34, "f"); s.rect(x, y, w * a / b, 34, "y"); s.rect(x + w * a / b, y, w * p / q, 34, "b");
    if (c) for (let i = 0; i <= 2 * L; i++) s.line(x + i * w / L, y, x + i * w / L, y + 34, "k", 1.5);
    s.line(x + w, y - 6, x + w, y + 40, "w", 2); s.text(x + w, y + 58, "1 whole"); s.text(x, y + 58, "together", "d", 14, "start");
    const S = a * L / b + p * L / q;
    s.say(c ? `Now all parts have the same size, $${fr(1, L)}$, so you can count them: $${fr(a * L / b, L)}+${fr(p * L / q, L)}=${fr(S, L)}$${gcd(S, L) > 1 ? `$\\;=${low(S, L)}$` : ""}.` : b === q ? `The parts already have the same size: $${fr(a, b)}+${fr(p, q)}=${fr(a + p, b)}$${gcd(a + p, b) > 1 ? `$\\;=${low(a + p, b)}$` : ""}.` : "The parts have different sizes, so you can’t count them together yet.");
  };
};
SIMS.area = s => {
  s.slider("b", "First bottom", 2, 8, 1, 3); s.slider("a", "First top", 1, 8, 1, 2); s.slider("d", "Second bottom", 2, 8, 1, 4); s.slider("c", "Second top", 1, 8, 1, 3);
  s.on = () => { s.v.a = Math.min(s.v.a, s.v.b); s.v.c = Math.min(s.v.c, s.v.d); };
  s.draw = W => {
    const { a, b, c, d } = s.v, z = Math.min(230, W - 110), x = (W - z) / 2, y = 34; s.h(z + 60);
    for (let i = 0; i < b; i++) for (let j = 0; j < d; j++) { const r = i < a, k = j < c; s.rect(x + j * z / d, y + i * z / b, z / d, z / b, r && k ? "g" : r ? "f" : k ? "f" : "k", "d", 1); }
    s.line(x, y - 8, x + z * c / d, y - 8, "b", 5); s.text(x + z * c / d / 2, y - 15, `${c}/${d}`, "b", 16, "middle", 1);
    s.line(x - 8, y, x - 8, y + z * a / b, "y", 5); s.text(x - 16, y + z * a / b / 2 + 5, `${a}/${b}`, "y", 16, "end", 1);
    s.say(`The square is one whole. It has $${b}\\times${d}=${b * d}$ equal parts, and $${a}\\times${c}=${a * c}$ of them are green. So $${fr(a, b)}\\times${fr(c, d)}=${fr(a * c, b * d)}$${gcd(a * c, b * d) > 1 ? `$\\;=${low(a * c, b * d)}$` : ""}.`);
  };
};
SIMS.hundred = s => {
  s.slider("a", "Yellow number", 0, 1, .01, .5, x => x.toFixed(2)); s.slider("b", "Blue number", 0, 1, .01, .45, x => x.toFixed(2));
  s.draw = W => {
    const z = Math.min(170, (W - 60) / 2), y = 16; s.h(z + 48); const v = [s.v.a, s.v.b].map(q => Math.round(q * 100));
    v.forEach((q, k) => { const x = W / 2 + (k ? 14 : -14 - z); for (let i = 0; i < 100; i++) s.rect(x + Math.floor(i / 10) * z / 10, y + (9 - i % 10) * z / 10, z / 10, z / 10, i < q ? "yb"[k] : "f", "k", 1); s.text(x + z / 2, y + z + 24, (q / 100).toFixed(2), "yb"[k], 18, "middle", 1); });
    const n = q => `${plur(Math.floor(q / 10), "full column")} (tenths) and ${plur(q % 10, "small square")} (hundredths)`;
    s.say(`Yellow: ${n(v[0])}. Blue: ${n(v[1])}. So $${(v[0] / 100).toFixed(2)}${v[0] > v[1] ? ">" : v[0] < v[1] ? "<" : "="}${(v[1] / 100).toFixed(2)}$.`);
  };
};
SIMS.divide = s => {
  s.slider("n", "Top number", 1, 12, 1, 1); s.slider("d", "Bottom number", 2, 13, 1, 7); s.v.t = 0; s.on = () => { s.v.n = Math.min(s.v.n, s.v.d - 1); s.v.t = 0; };
  s.button("Next digit", () => { if (!s.end) s.v.t++; }); s.button("Start again", () => s.v.t = 0, 1);
  s.draw = W => {
    s.h(250); const { n, d, t } = s.v, R = 88, cx = W / 2, cy = 132, P = r => [cx + R * Math.sin(2 * Math.PI * r / d), cy - R * Math.cos(2 * Math.PI * r / d)];
    let r = n, dig = "", seen = [n], e = ""; s.end = false;
    for (let i = 0; i < t; i++) { dig += Math.floor(r * 10 / d); r = r * 10 % d; if (seen.includes(r) || r === 0) s.end = true; seen.push(r); }
    for (let i = 0; i < d; i++) { const [x, y] = P(i); s.dot(x, y, 14, i === r ? "y" : "f"); s.text(x, y + 5, i, i === r ? "k" : "w", 15, "middle", i === r); }
    for (let i = 1; i < seen.length; i++) { const [a, b] = P(seen[i - 1]), [c, f] = P(seen[i]), L = Math.hypot(c - a, f - b); if (L > 30) s.arrow(a + (c - a) * 15 / L, b + (f - b) * 15 / L, c - (c - a) * 17 / L, f - (f - b) * 17 / L, "b", 2); else s.mk("circle", { cx: a, cy: b, r: 18, fill: "none", stroke: CH.b, "stroke-width": 2 }); }
    s.text(cx, cy - 2, "0." + (dig || "?"), "p", 22, "middle", 1); s.text(cx, cy + 18, "remainder " + r, "d", 14);
    if (t) { const b = seen[t - 1] * 10; e = `$${b}\\div${d}=${Math.floor(b / d)}$, remainder ${r}. `; }
    s.say(t === 0 ? `Work out $${n}\\div${d}$. The circle shows every possible remainder: 0 to ${d - 1}. Start with ${n}.` : e + (r === 0 ? "The remainder is 0, so the decimal number ends." : s.end ? `We have seen the remainder ${r} before. From here the digits repeat forever.` : "Continue with this remainder."));
  };
};
SIMS.share = s => {
  s.slider("a", "Parts for Ana", 1, 6, 1, 3); s.slider("b", "Parts for Ben", 1, 6, 1, 2); s.slider("t", "Money to share", 10, 120, 10, 40, x => "$" + x);
  s.draw = W => {
    s.h(140); const { a, b, t } = s.v, n = a + b, one = t / n, x = 14, w = W - 28, m = v => (Number.isInteger(v) ? "" : "about ") + "$" + (Number.isInteger(v) ? v : v.toFixed(2));
    for (let i = 0; i < n; i++) { s.rect(x + i * w / n, 34, w / n, 52, i < a ? "y" : "b", "k", 3); if (w / n > 44) s.text(x + (i + .5) * w / n, 66, "$" + (Number.isInteger(one) ? one : one.toFixed(2)), "k", 14); }
    s.text(x, 24, `Ana: ${m(a * one)}`, "y", 16, "start", 1); s.text(W - x, 24, `Ben: ${m(b * one)}`, "b", 16, "end", 1);
    s.text(W / 2, 114, `${n} equal parts`, "d", 14);
    const g = gcd(a, b);
    s.say(`The ratio is $${a}:${b}$${g > 1 ? `, the same as $${a / g}:${b / g}$` : ""}. There are $${a}+${b}=${n}$ parts. Ana gets $${low(a, n)}$ of the money, not $${low(a, b)}$.`);
  };
};
SIMS.percent = s => {
  s.slider("w", "The whole", 20, 400, 10, 80); s.slider("p", "Percent", 0, 150, 5, 35, x => x + "%");
  s.draw = W => {
    s.h(158); const { w, p } = s.v, x = 20, L = (W - 40) / 1.5, X = q => x + q / 100 * L;
    s.rect(x, 50, L, 40, "f"); s.rect(x, 50, L * Math.min(p, 100) / 100, 40, "y"); if (p > 100) s.rect(X(100), 50, L * (p - 100) / 100, 40, "p");
    for (let q = 0; q <= 150; q += 25) { const big = W > 460 || q % 50 === 0; s.line(X(q), 44, X(q), 96, "w", q % 50 ? 1 : 2); if (big) { s.text(X(q), 34, q + "%", "w", 14); s.text(X(q), 116, fmt(w * q / 100, 1), "b", 14); } }
    s.text(x, 146, "Top: percent. Bottom: amount.", "d", 14, "start");
    s.say(`$${p}\\%$ of $${w}$ is $${p / 100}\\times${w}=${+(w * p / 100).toFixed(2)}$.${p > 100 ? " More than 100% is more than the whole." : p === 100 ? " 100% is the whole." : ""}`);
  };
};
SIMS.change = s => {
  s.slider("a", "First change", -50, 100, 5, 20, x => (x > 0 ? "+" : "") + fmt(x) + "%"); s.slider("b", "Second change", -50, 100, 5, -20, x => (x > 0 ? "+" : "") + fmt(x) + "%");
  s.draw = W => {
    s.h(230); const { a, b } = s.v, v = [100, 100 + a, (100 + a) * (100 + b) / 100], H = 150 / 400, c = W / 3, B = Math.min(80, c - 24);
    const k = 150 / Math.max(120, ...v);
    s.line(10, 190 - 100 * k, W - 10, 190 - 100 * k, "d", 1.5, "5 6");
    v.forEach((q, i) => { s.rect(c * (i + .5) - B / 2, 190 - q * k, B, q * k, "byp"[i]); s.text(c * (i + .5), 182 - q * k, "$" + fmt(q), "byp"[i], 17, "middle", 1); s.text(c * (i + .5), 212, ["Start", "After 1", "After 2"][i], "w", 14); });
    s.line(10, 190, W - 10, 190, "w", 2); const t = +(v[2] - 100).toFixed(4);
    s.say(`$100\\times${1 + a / 100}\\times${1 + b / 100}=${+v[2].toFixed(4)}$. Together: ${t > 0 ? "+" : ""}${fmt(t)}%. ${Math.abs(t - a - b) > 1e-9 ? `Adding the percentages gives ${a + b > 0 ? "+" : ""}${fmt(a + b)}%, and that is wrong.` : ""}`);
  };
};
SIMS.order = s => {
  const Q = ["2 + 3 * 4", "12 / 3 * 2", "10 - 4 + 3", "2 * 3 ^ 2", "( 2 + 3 ) * 4", "20 - 3 * ( 4 - 1 ) ^ 2 / 9"];
  const sh = t => t.replace("*", "×").replace("/", "÷").replace("-", "−"), sup = { 2: "²" };
  const box = document.createElement("div"); box.className = "ops"; s.el.insertBefore(box, s.txt); s.svg.style.display = "none";
  s.select("q", "Calculation", Q.map(q => q.replace(/ \^ 2/, "²").split(" ").map(sh).join(" ")), 0); s.on = () => load(); s.button("Start again", () => load(), 1);
  let T, msg;
  const load = () => { T = Q[s.v.q].split(" "); msg = "Which operation comes first? Tap its sign."; };
  const next = () => { // index of the operator that must be done first
    let best = -1, dep = 0, bd = -1, bp = -1;
    T.forEach((t, i) => { if (t === "(") dep++; else if (t === ")") dep--; else if ("+-*/^".includes(t)) { const p = t === "^" ? 3 : "*/".includes(t) ? 2 : 1; if (dep > bd || (dep === bd && p > bp)) { bd = dep; bp = p; best = i; } } }); return best;
  };
  const why = (i, j) => { let d = 0; const dep = T.map(t => t === "(" ? ++d : t === ")" ? d-- : d); const p = t => t === "^" ? 3 : "*/".includes(t) ? 2 : 1; return dep[j] > dep[i] ? "Work inside the brackets first." : p(T[j]) > p(T[i]) ? (T[j] === "^" ? "Powers come before that." : "× and ÷ come before + and −.") : "These two are equal in rank, so go from left to right."; };
  load();
  s.draw = () => {
    box.innerHTML = ""; const j = next();
    T.forEach((t, i) => {
      if ("+-*/^".includes(t) && isNaN(t)) { const b = document.createElement("button"); b.type = "button"; b.textContent = t === "^" ? "²" : sh(t); b.setAttribute("aria-label", { "+": "plus", "-": "minus", "*": "times", "/": "divided by", "^": "squared" }[t]); b.onclick = () => { if (i === j) { const x = +T[i - 1], y = +T[i + 1], v = t === "+" ? x + y : t === "-" ? x - y : t === "*" ? x * y : t === "/" ? x / y : x ** y; const a = `${fmt(x)}${t === "^" ? "²" : " " + sh(t) + " " + fmt(y)}`; let l = i - 1, r = i + 1; if (T[l - 1] === "(" && T[r + 1] === ")") { l--; r++; } T.splice(l, r - l + 1, String(v)); msg = `Yes: ${a} = ${fmt(v)}. ` + (T.length === 1 ? `The answer is ${fmt(v)}.` : "What is next?"); } else msg = "Not yet. " + why(i, j); s.go(); }; box.append(b); }
      else if (T[i - 1] !== "^") { const e = document.createElement("span"); e.textContent = isNaN(t) ? t : fmt(+t); box.append(e); }
    });
    s.say(msg);
  };
};
SIMS.errors = s => {
  [2, -4, 1, -3].forEach((v, i) => s.slider("e" + i, "Day " + (i + 1), -6, 6, 1, v));
  s.draw = W => {
    s.h(210); const e = [0, 1, 2, 3].map(i => s.v["e" + i]), c = (W - 50) / 4, B = Math.min(46, c - 14), y = 100, k = 13;
    e.forEach((v, i) => { const x = 40 + c * (i + .5) - B / 2; s.rect(x, v > 0 ? y - v * k : y, B, Math.abs(v) * k, v > 0 ? "p" : "b"); s.text(x + B / 2, v > 0 ? y - v * k - 6 : y - v * k + 18, fmt(v), "w", 15); });
    s.line(36, y, W - 10, y, "w", 2); s.text(30, y + 5, "0", "w", 14, "end"); s.text(12, 20, "too high", "p", 14, "start"); s.text(12, 200, "too low", "b", 14, "start");
    const S = e.reduce((a, b) => a + b), A = e.reduce((a, b) => a + Math.abs(b), 0);
    s.say(`Mean error: $${S}\\div4=${S / 4}$. Mean absolute error: $${A}\\div4=${A / 4}$ degrees. ${S === 0 && A ? "The mean error is 0, but the forecast was wrong. The errors hid each other." : ""}`);
  };
};
SIMS.power = s => {
  s.slider("b", "Base", .5, 3, .1, 2); s.slider("n", "Exponent", -3, 6, 1, 3);
  s.draw = W => {
    s.h(220); const { b, n } = s.v, c = (W - 20) / 10, m = Math.max(b ** 6, b ** -3, 1), k = 140 / m;
    for (let i = -3; i <= 6; i++) { const h = b ** i * k, x = 10 + (i + 3) * c; s.rect(x + 3, 180 - h, c - 6, h, i === n ? "y" : "b"); s.text(x + c / 2, 202, fmt(i), i === n ? "y" : "w", 15, "middle", i === n); }
    s.line(10, 180, W - 10, 180, "w", 2); s.line(10, 180 - k, W - 10, 180 - k, "d", 1.5, "5 6"); s.text(W - 12, 174 - k, b === 1 ? "" : "1", "d", 14, "end");
    const h = b ** n * k; s.text(Math.max(34, Math.min(W - 34, 10 + (n + 3.5) * c)), 172 - h, fmt(b ** n, 3), "y", 17, "middle", 1);
    const v = +(b ** n).toPrecision(6);
    s.say((n > 1 ? `$${b}^{${n}}=${Array(n).fill(b).join("\\times")}` : n === 1 ? `$${b}^1` : n === 0 ? `$${b}^0` : `$${b}^{${n}}=\\frac{1}{${b}^{${-n}}}`) + `${Math.abs(v - b ** n) < 1e-12 ? "=" : "\\approx"}${v}$. ${b > 1 ? "Each step to the right multiplies by more than 1, so the bars grow." : b < 1 ? "Each step to the right multiplies by less than 1, so the bars shrink." : "1 times 1 is always 1."}`);
  };
};
SIMS.side = s => {
  const T = [49, 50, 2, 30, 90]; s.select("k", "Area you want", T, 1); s.slider("x", "Side of the square", 0, 10, .01, 5, x => x.toFixed(2));
  s.draw = W => {
    const x = s.v.x, t = T[s.v.k], z = Math.min(230, W - 40), u = z / 10; s.h(z + 34); const X = (W - z) / 2, Y = 14 + z;
    for (let i = 0; i <= 10; i++) { s.line(X + i * u, Y, X + i * u, Y - z, "f", 1); s.line(X, Y - i * u, X + z, Y - i * u, "f", 1); }
    s.rect(X, Y - x * u, x * u, x * u, "b"); const r = Math.sqrt(t) * u; s.mk("rect", { x: X, y: Y - r, width: r, height: r, fill: "none", stroke: CH.y, "stroke-width": 2.5, "stroke-dasharray": "7 6" });
    const a = Math.round(x * x * 1e4) / 1e4, d = a - t, hit = Math.abs(d) < .0001;
    s.say(`$${x}^2=${a}$. ` + (hit ? `Exactly ${t}. So $\\sqrt{${t}}=${x}$.` : Math.abs(d) < .15 ? `Very close to ${t}. So $\\sqrt{${t}}\\approx${x}$.` : d < 0 ? `Less than ${t}. Make the side longer.` : `More than ${t}. Make the side shorter.`));
  };
};
SIMS.scale = s => {
  s.slider("n", "Power of ten", -6, 10, 1, 6); s.slider("a", "Front number", 1, 9.9, .1, 4.5);
  s.draw = W => {
    s.h(170); const { n, a } = s.v, X = s.axis(110, -6, 10, 1, { wide: 38, f: v => "10" + fmt(v).replace("−", "⁻").replace(/\d/g, d => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]) }), p = n + Math.log10(a);
    const [i, f = ""] = String(a).split("."), dg = i + f; let t;
    if (n >= 0) { const z = dg.padEnd(n + 1, "0"); t = z.slice(0, n + 1).replace(/\B(?=(\d{3})+$)/g, ",") + (z.length > n + 1 ? "." + z.slice(n + 1) : ""); } else t = "0." + "0".repeat(-n - 1) + dg;
    s.arrow(X(p), 62, X(p), 100, "y"); s.dot(X(p), 110, 6, "y"); s.text(W / 2, 44, t, "y", Math.min(30, (W - 30) / t.length * 1.7), "middle", 1);
    s.text(W / 2, 162, "Each step to the right is 10 times bigger", "d", 14);
    const sec = a * 10 ** n, q = sec < 60 ? plur(+sec.toPrecision(2) >= .01 ? +sec.toPrecision(2) : 0, "second") : sec < 3600 ? "about " + plur(Math.round(sec / 60), "minute") : sec < 86400 ? "about " + plur(Math.round(sec / 3600), "hour") : sec < 31557600 ? "about " + plur(Math.round(sec / 86400), "day") : "about " + plur(Math.round(sec / 31557600), "year");
    s.say(`$${a}\\times10^{${n}}$ = ${t}. ${n > 0 ? `The point moves ${plur(n, "place")} to the right.` : n < 0 ? `The point moves ${plur(-n, "place")} to the left.` : "The point stays."}${sec >= 1 ? ` This many seconds is ${q}.` : ""}`);
  };
};
SIMS.bag = s => {
  s.slider("r", "Red", 0, 10, 1, 3); s.slider("b", "Blue", 0, 10, 1, 5); s.slider("g", "Green", 0, 10, 1, 2);
  let H = []; s.on = () => { H = []; if (s.v.r + s.v.b + s.v.g === 0) s.v.b = 1; };
  const pull = n => { const t = s.v.r + s.v.b + s.v.g; for (let i = 0; i < n && H.length < 2000; i++) H.push((H.at(-1) || 0) + (Math.random() * t < s.v.r ? 1 : 0)); };
  s.button("Draw 1", () => pull(1)); s.button("Draw 100", () => pull(100)); s.button("Start again", () => H = [], 1);
  s.draw = W => {
    s.h(250); const { r, b, g } = s.v, t = r + b + g, q = Math.min(20, (W - 24) / 15); let i = 0;
    [[r, "p"], [b, "b"], [g, "g"]].forEach(([n, c]) => { for (let k = 0; k < n; k++, i++) s.dot(12 + q / 2 + (i % 15) * q, 16 + Math.floor(i / 15) * q, q * .4, c); });
    const x = 44, y = 70, w = W - x - 14, h = 140, N = Math.max(50, H.length), p = r / t;
    [0, .5, 1].forEach(v => { s.line(x, y + h - v * h, x + w, y + h - v * h, "f", 1.5); s.text(x - 8, y + h - v * h + 5, v, "w", 14, "end"); });
    s.line(x, y + h - p * h, x + w, y + h - p * h, "p", 2, "6 6");
    if (H.length) s.path("M" + H.map((v, k) => `${(x + (k + 1) / N * w).toFixed(1)} ${(y + h - v / (k + 1) * h).toFixed(1)}`).join("L"), "y", 2.5);
    s.text(x + w, y + h + 24, `${N} draws`, "d", 14, "end"); const c = H.at(-1) || 0;
    s.say(`P(red) $=${low(r, t)}${gcd(r, t) === t || r === 0 ? "" : (Math.abs(+(p.toFixed(3)) - p) < 1e-9 ? "=" : "\\approx") + (+p.toFixed(3))}$ (dashed line). ` + (H.length ? `So far: ${c} red in ${plur(H.length, "draw")}, a share of ${(c / H.length).toFixed(3)} (yellow line).` : "After each draw, the ball goes back into the bag. Now draw."));
  };
};
SIMS.balance = s => {
  let D = (s.o.data || [4, 7, 7, 8, 9]).slice(); const first = D.slice(), M = 14;
  s.button("Add a value", () => { if (D.length < 9) D.push(M); }); s.button("Start again", () => D = first.slice(), 1);
  s.draw = W => {
    s.h(210); const y = 140, X = s.axis(y, 0, M, 1), seen = {}, n = D.length, S = D.reduce((a, b) => a + b), m = S / n, o = [...D].sort((a, b) => a - b), md = n % 2 ? o[(n - 1) / 2] : (o[n / 2 - 1] + o[n / 2]) / 2;
    const V = D.reduce((a, b) => a + (b - m) ** 2, 0) / n, sd = Math.sqrt(V);
    s.rect(X(Math.max(0, m - sd)), 14, X(Math.min(M, m + sd)) - X(Math.max(0, m - sd)), y - 14, "f");
    s.path(`M${X(m)} ${y + 32}L${X(m) - 11} ${y + 50}L${X(m) + 11} ${y + 50}Z`, "y", 1, "y"); s.text(X(m), y + 67, "mean " + fmt(m), "y", 14, "middle", 1);
    s.line(X(md), 14, X(md), y, "p", 2, "6 5"); s.text(X(md) + (md > M * .7 ? -6 : 6), 26, "median " + fmt(md), "p", 14, md > M * .7 ? "end" : "start", 1);
    D.forEach((v, i) => { const k = seen[v] = (seen[v] || 0) + 1; s.handle(X(v), y - 14 - (k - 1) * 19, "b", x => D[i] = Math.max(0, Math.min(M, Math.round(X.inv(x))))); });
    s.say(`Drag the blue points. Mean: $${S}\\div${n}${Math.abs(+m.toFixed(2) - m) < 1e-9 ? "=" : "\\approx"}${+m.toFixed(2)}$. Median: ${fmt(md)}. Standard deviation: ${Math.abs(sd - +sd.toFixed(2)) < 1e-9 ? "" : "about "}${fmt(sd)} (half the width of the lighter band).`);
  };
};
SIMS.forms = s => {
  s.slider("n", "Red balls", 0, 20, 1, 3); s.slider("t", "All balls", 2, 20, 1, 8); s.on = () => { s.v.n = Math.min(s.v.n, s.v.t); };
  s.draw = W => {
    s.h(196); const { n, t } = s.v, q = Math.min(26, (W - 24) / 10); for (let i = 0; i < t; i++) s.dot(12 + q / 2 + (i % 10) * q, 22 + Math.floor(i / 10) * q, q * .4, i < n ? "p" : "f");
    const X = s.axis(140, 0, 1, .1, { every: 5 }), p = n / t, g = gcd(n, t - n) || 1; s.line(X(0), 140, X(p), 140, "p", 6); s.dot(X(p), 140, 8, "p"); s.text(Math.max(40, Math.min(W - 40, X(p))), 118, fmt(p * 100, 1) + "%", "p", 18, "middle", 1);
    s.text(12, 188, "0 = never, 1 = always", "d", 14, "start");
    const e = Math.abs(p - +p.toFixed(3)) < 1e-9 ? "=" : "\\approx";
    s.say(`Fraction $${fr(n, t)}${gcd(n, t) > 1 ? "=" + low(n, t) : ""}$, decimal $${e === "=" ? "" : e}${+p.toFixed(3)}$, percent $${e === "=" ? "" : e}${+(p * 100).toFixed(1)}\\%$, ratio of red to not red $${n / g}:${(t - n) / g}$.`);
  };
};
/* First page: gradient descent, the end of the road */
SIMS.descent = s => {
  const f = x => .06 * (x - 1.5) ** 2 * ((x + 3.2) ** 2 + 6) / 4 + .35, g = x => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4; let P = [-5];
  s.slider("r", "Size of each step (learning rate)", .02, 1, .02, .1);
  s.button("Take a step", () => step(1)); s.button("Take 20 steps", () => step(20)); s.button("Start again", () => P = [-5], 1);
  const step = n => { for (let i = 0; i < n; i++) { const x = P.at(-1); if (Math.abs(x) > 7 || (Math.abs(g(x)) < .002)) return; P.push(x - s.v.r * g(x)); } };
  s.draw = W => {
    s.h(250); const X = x => W / 2 + x / 6.6 * (W / 2 - 12), Y = y => 222 - y / 7.5 * 200, x = P.at(-1), out = Math.abs(x) > 6.6 || f(x) > 8;
    let d = ""; for (let i = -66; i <= 66; i++) { const v = i / 10; d += (d ? "L" : "M") + X(v).toFixed(1) + " " + Y(f(v)).toFixed(1); } s.path(d, "w", 3);
    P.slice(-24, -1).forEach(v => { if (Math.abs(v) < 6.6) s.dot(X(v), Y(f(v)), 4, "d"); });
    if (!out) { const m = g(x), L = 46 / Math.hypot(1, m * (Y(0) - Y(1)) / (X(1) - X(0))); s.line(X(x) - L, Y(f(x)) + L * m * (Y(0) - Y(1)) / (X(1) - X(0)), X(x) + L, Y(f(x)) - L * m * (Y(0) - Y(1)) / (X(1) - X(0)), "p", 3); s.dot(X(x), Y(f(x)), 11, "y"); }
    s.text(12, 242, "Height of the curve = how wrong the model is", "d", 14, "start");
    s.say(out ? "The steps were too big. The ball flew out of the picture. Start again with a smaller learning rate." : P.length === 1 ? "The ball wants to go down. The pink line shows how steep the curve is here." : Math.abs(g(x)) < .02 ? `The ground is flat here. After ${P.length - 1} steps, the ball has found a low point.` : `Step ${P.length - 1}. Error: ${fmt(f(x))}. Keep going.`);
  };
};
SIMS.interval = s => {
  const { a, b, lo, hi, step } = s.o;
  s.draw = W => { s.h(86); const X = s.axis(40, lo, hi, step); s.line(X(a), 40, X(b), 40, "y", 6); s.dot(X(a), 40, 8, "y"); s.dot(X(b), 40, 8, "y", 1); s.say(""); s.svg.setAttribute("aria-label", `A number line from ${lo} to ${hi}. The piece from ${a}, included, to ${b}, not included, is marked.`); };
};
