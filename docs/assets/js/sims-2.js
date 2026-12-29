/* MicroSims of Chapter 2 */
SIMS.subst = s => {
  const E = [["8n", x => [`8\\times${x}`], x => 8 * x], ["2n+3", x => [`2\\times${x}+3`, `${2 * x.v}+3`], x => 2 * x + 3], ["n^2", x => [`${x}^2`], x => x * x], ["n^2-2n", x => [`${x}^2-2\\times${x}`, `${x.v ** 2}${sg(-2 * x.v)}`], x => x * x - 2 * x], ["5-n", x => [`5-${x}`], x => 5 - x]];
  s.select("e", "Expression", ["8n", "2n + 3", "n²", "n² − 2n", "5 − n"], 1); s.slider("n", "Put this number in for n", -5, 9, 1, 4);
  s.draw = W => {
    s.h(130); const [t, f, g] = E[s.v.e], n = s.v.n, w = Math.min(110, W / 3.4), a = W / 2;
    s.rect(a - w / 2, 30, w, 62, "f", "w", 2); s.text(a, 68, t.replace("^2", "²").replace("-", "−").replace("+", " + ").replace("−", " − "), "w", 20, "middle", 1);
    s.arrow(a - w / 2 - 44, 61, a - w / 2 - 6, 61, "y"); s.arrow(a + w / 2 + 6, 61, a + w / 2 + 44, 61, "p"); s.text(a - w / 2 - 58, 67, fmt(n), "y", 22, "middle", 1); s.text(a + w / 2 + 48, 67, fmt(g(n)), "p", 22, "start", 1);
    const x = { v: n, toString: () => n < 0 ? `(${n})` : `${n}` };
    s.say(`For $n=${n}$: $${t}=${f(x).join("=")}=${g(n)}$.` + (n < 0 ? " Note the brackets around the negative number." : ""));
  };
};
SIMS.tiles = s => {
  s.slider("a", "How many x²", 0, 3, 1, 1); s.slider("b", "How many x", 0, 5, 1, 3); s.slider("c", "How many ones", 0, 6, 1, 4); s.slider("x", "Value of x", 1, 6, .5, 3);
  s.draw = W => {
    const { a, b, c, x } = s.v, u = Math.min(15, (W - 40) / 26); s.h(6 * u + 60 + 6 * u); let X = 14, Y = 14 + 6 * u;
    for (let i = 0; i < a; i++) { s.rect(X, Y - x * u, x * u, x * u, "b", "k", 2); s.text(X + x * u / 2, Y - x * u / 2 + 5, "x²", "k", 14, "middle", 1); X += 6 * u + 8; }
    X = 14; Y = 14 + 6 * u + 14 + 6 * u; for (let i = 0; i < b; i++) { s.rect(X, Y - x * u, u, x * u, "y", "k", 1); X += u + 6; } X += 14; for (let i = 0; i < c; i++) s.rect(X + (i % 3) * (u + 4), Y - u - Math.floor(i / 3) * (u + 4), u, u, "p");
    const T = [a && `${a > 1 ? a : ""}x^2`, b && `${b > 1 ? b : ""}x`, c].filter(Boolean).join("+") || "0", V = [a && `${a}\\times${x * x}`, b && `${b}\\times${x}`, c].filter(Boolean).join("+") || "0", n = [a, b, c].filter(Boolean).length;
    s.text(W - 10, Y + 24, `${plur(n, "term")}`, "d", 14, "end"); s.say(`$${T}$. With $x=${x}$: $${V}=${a * x * x + b * x + c}$. Blue tiles have the area $x^2$, yellow tiles $x$, pink tiles 1. ${x === 1 ? "For $x=1$ all of them happen to have the same size. Change x, and they grow in different ways." : "They grow in different ways when x changes."} So you can’t mix them.`);
  };
};
SIMS.spread = s => {
  s.slider("a", "Height a", 1, 6, 1, 2); s.slider("x", "Width x", 1, 8, .5, 4); s.slider("b", "Extra width b", 1, 6, 1, 3);
  s.draw = W => {
    const { a, b, x } = s.v, u = Math.min(26, (W - 60) / 14); s.h(6 * u + 66); const X = 40, Y = 36;
    s.rect(X, Y, x * u, a * u, "b", "k", 2); s.rect(X + x * u, Y, b * u, a * u, "y", "k", 2); s.text(X - 10, Y + a * u / 2 + 5, a, "w", 17, "end", 1); s.text(X + x * u / 2, Y - 10, "x", "b", 18, "middle", 1); s.text(X + x * u + b * u / 2, Y - 10, b, "y", 17, "middle", 1);
    if (a * u > 20) { s.text(X + x * u / 2, Y + a * u / 2 + 5, a === 1 ? "x" : a + "x", "k", 16, "middle", 1); s.text(X + (x + b / 2) * u, Y + a * u / 2 + 5, a * b, "k", 16, "middle", 1); }
    const A = a === 1 ? "" : a; s.say(`$${a}(x+${b})=${A}x+${a * b}$. The height ${a} meets both parts. Check with $x=${x}$: $${a}\\times${x + b}=${a * (x + b)}$ and $${a * x}+${a * b}=${a * x + a * b}$.`);
  };
};
SIMS.fourparts = s => {
  s.slider("b", "Extra length of the first side", 1, 6, 1, 2); s.slider("d", "Extra length of the second side", 1, 6, 1, 3); s.slider("x", "Value of x", 2, 6, .5, 4);
  s.draw = W => {
    const { b, d, x } = s.v, u = Math.min(20, (W - 60) / 12.2); s.h((x + b) * u + 66); const X = 44, Y = 36, R = (i, j, w, h, c, t) => { s.rect(i, j, w * u, h * u, c, "k", 2); if (Math.min(w, h) * u > 15) s.text(i + w * u / 2, j + h * u / 2 + 5, t, "k", 15, "middle", 1); };
    const c = n => n === 1 ? "x" : n + "x"; R(X, Y, x, x, "b", "x²"); R(X + x * u, Y, d, x, "y", c(d)); R(X, Y + x * u, x, b, "y", c(b)); R(X + x * u, Y + x * u, d, b, "g", b * d);
    s.text(X + x * u / 2, Y - 10, "x", "b", 18, "middle", 1); s.text(X + (x + d / 2) * u, Y - 10, d, "y", 17, "middle", 1); s.text(X - 12, Y + x * u / 2 + 5, "x", "b", 18, "end", 1); s.text(X - 12, Y + (x + b / 2) * u + 5, b, "y", 17, "end", 1);
    s.say(`$(x+${b})(x+${d})=x^2+${c(d)}+${c(b)}+${b * d}=x^2+${c(b + d)}+${b * d}$. The two yellow pieces go together. Check with $x=${x}$: $${x + b}\\times${x + d}=${(x + b) * (x + d)}$ and $${x * x}+${(b + d) * x}+${b * d}=${x * x + (b + d) * x + b * d}$.`);
  };
};
SIMS.scales = s => {
  const Q = [[2, 1, 0, 9], [3, 2, 1, 8], [4, 1, 2, 7], [5, 0, 2, 6]]; let L, R, msg; const eq = q => [q[0] ? (q[0] > 1 ? q[0] : "") + "x" : "", q[1] || !q[0] ? q[1] : ""].filter(v => v !== "").join(" + ");
  const load = () => { const q = Q[s.v.q]; L = [q[0], q[1]]; R = [q[2], q[3]]; msg = "Do the same on both sides until one x stands alone."; };
  s.select("q", "Equation", Q.map(q => `${eq(q)} = ${eq(q.slice(2))}`), 0); s.on = load;
  s.button("Take away 1", () => { if (L[1] && R[1]) { L[1]--; R[1]--; msg = "One was taken away on both sides. The scales stay level."; } else msg = "One side has no single weight left. Try something else."; });
  s.button("Take away x", () => { if (L[0] && R[0]) { L[0]--; R[0]--; msg = "One x was taken away on both sides. The scales stay level."; } else msg = "One side has no x left. Try something else."; });
  s.button("Divide", () => { const g = L[0]; if (!L[1] && !R[0] && g > 1 && R[1] % g === 0) { L = [1, 0]; R = [0, R[1] / g]; msg = `Both sides were divided by ${g}.`; } else msg = g > 1 ? "First leave only x on the left and only numbers on the right." : "One x is already alone."; });
  s.button("Start again", load, 1); load();
  s.draw = W => {
    s.h(196); const c = W / 2, w = Math.min(150, W / 2 - 26); s.path(`M${c} 60L${c - 14} 176L${c + 14} 176Z`, "d", 2, "f"); s.line(c - w / 2 - 14, 60, c + w / 2 + 14, 60, "w", 4);
    [[L, c - w / 2 - 14], [R, c + w / 2 + 14]].forEach(([p, x]) => { s.line(x, 60, x, 134, "d", 1.5); s.line(x - w / 2, 136, x + w / 2, 136, "w", 4); let i = 0; const q = w / 5; for (let k = 0; k < p[0]; k++, i++) { const a = x - w / 2 + (i % 5) * q, b = 134 - q - Math.floor(i / 5) * q; s.rect(a + 1, b, q - 2, q - 1, "y"); s.text(a + q / 2, b + q / 2 + 5, "x", "k", 15, "middle", 1); } for (let k = 0; k < p[1]; k++, i++) s.dot(x - w / 2 + (i % 5 + .5) * q, 134 - q / 2 - Math.floor(i / 5) * q, q * .36, "b"); });
    const done = L[0] === 1 && !L[1] && !R[0]; s.text(c, 34, `${eq(L)} = ${eq(R)}`, done ? "g" : "w", 24, "middle", 1);
    s.say(msg + (done ? ` Solved: $x=${R[1]}$.` : ""));
  };
};
SIMS.ineq = s => {
  s.slider("a", "Number in front of x", -4, 4, 1, -2); s.slider("b", "Number added", -6, 6, 1, 1); s.slider("c", "Right side", -8, 8, 1, 7); s.slider("t", "Try a value for x", -8, 8, 1, 0);
  s.draw = W => {
    s.h(110); let { a, b, c, t } = s.v; if (!a) a = 1; const X = s.axis(58, -8, 8, 1), e = (c - b) / a, E = Math.max(-8, Math.min(8, e));
    if (a > 0 ? e > -8 : e < 8) { s.line(X(E), 58, a > 0 ? 8 : W - 8, 58, "y", 6); } if (Math.abs(e) <= 8) s.dot(X(e), 58, 8, "y", 1);
    const L = a * t + b, ok = L < c; s.arrow(X(t), 16, X(t), 44, ok ? "g" : "p"); 
    const f = poly([a, b]);
    s.say(`$${f}<${c}$ is true for $x${a > 0 ? "<" : ">"}${+e.toFixed(2)}$${Math.abs(e - +e.toFixed(2)) > 1e-9 ? " (rounded)" : ""}. Try $x=${t}$: the left side is ${fmt(L)}, so it is <span class="${ok ? "g" : "p"}">${ok ? "true" : "false"}</span>.` + (a < 0 ? ` You divide by ${fmt(a)}, a negative number, so the sign turns around.` : "") + (s.v.a === 0 ? " (With 0 in front there is no x, so the board uses 1.)" : ""));
  };
};
SIMS.lines2 = s => {
  const o = s.o; s.slider("m", "Blue line: slope", -3, 3, .5, 1); s.slider("b", "Blue line: height at x = 0", -6, 10, 1, 2); s.slider("n", "Yellow line: slope", -3, 3, .5, -1); s.slider("c", "Yellow line: height at x = 0", -6, 10, 1, 10);
  s.draw = W => {
    const { m, b, n, c } = s.v, P = s.plane(-6, 10, -6, 12); s.curve(P, x => m * x + b, "b"); s.curve(P, x => n * x + c, "y");
    const e = `$y=${poly([m, b])}$ and $y=${poly([n, c])}$. `;
    if (m === n) { s.say(e + (b === c ? "Both equations describe the same line. Every point on it is a solution." : "The lines are parallel. They never meet, so there is no solution.")); return; }
    const x = (c - b) / (m - n), y = m * x + b, r = v => +v.toFixed(2); if (x >= -6 && x <= 10 && y >= -6 && y <= 12) { s.dot(P.X(x), P.Y(y), 8, "p"); s.label(P.X(x), P.Y(y) - 16, `(${fmt(x)}, ${fmt(y)})`, "p", 15); }
    s.say(e + `They meet at $x${Math.abs(r(x) - x) < 1e-9 ? "=" : "\\approx"}${r(x)}$, $y${Math.abs(r(y) - y) < 1e-9 ? "=" : "\\approx"}${r(y)}$. This pair makes both equations true.`);
  };
};
SIMS.parabola = s => {
  s.slider("a", "a", -2, 2, .5, 1); s.slider("b", "b", -6, 6, 1, -4); s.slider("c", "c", -6, 9, 1, 3); s.on = k => { if (s.v.a === 0) s.v.a = .5; };
  s.draw = W => {
    const { a, b, c } = s.v, P = s.plane(-7, 7, -8, 10), D = b * b - 4 * a * c; s.curve(P, x => a * x * x + b * x + c, "y");
    const q = D < 0 ? [] : D === 0 ? [-b / 2 / a] : [(-b - Math.sqrt(D)) / 2 / a, (-b + Math.sqrt(D)) / 2 / a].sort((x, y) => x - y); q.forEach(x => Math.abs(x) <= 7 && s.dot(P.X(x), P.Y(0), 8, "p"));
    s.say(`$${poly([a, b, c])}=0$. Under the root: $b^2-4ac=${b * b}${sg(-4 * a * c)}=${D}$. ` + (D < 0 ? "This is negative: no real solution. The curve never touches the x-axis." : D === 0 ? `This is 0: one solution, $x${/\.\d{3}/.test(q[0]) ? "\\approx" : "="}${+q[0].toFixed(2)}$. The curve touches the axis.` : `This is positive: two solutions, ${q.map(x => fmt(x)).join(" and ")}${q.some(x => Math.abs(x - +x.toFixed(2)) > 1e-9) ? " (rounded)" : ""}.`));
  };
};
SIMS.machine = s => {
  const F = [["times 2, plus 1", x => 2 * x + 1], ["squared", x => x * x], ["always 3", x => 3], ["squared, minus 1", x => x * x - 1]]; let T = [];
  s.select("f", "Rule", F.map(f => f[0]), 0); s.on = k => { if (k === "f") T = []; }; s.slider("x", "Input", -3, 3, 1, 2);
  s.button("Send it through", () => { const x = s.v.x; if (!T.includes(x)) T.push(x); s.last = x; }); s.button("Clear", () => { T = []; }, 1);
  s.draw = W => {
    const f = F[s.v.f][1], P = s.plane(-4, 4, -6, 10, { H: 240, xn: "input", yn: "output" }); T.forEach(x => s.dot(P.X(x), P.Y(f(x)), x === s.last ? 9 : 6, x === s.last ? "p" : "y"));
    const t = [...T].sort((a, b) => a - b); s.say(T.length ? `${t.map(x => `${fmt(x)} goes to ${fmt(f(x))}`).join(", ")}. ` + (new Set(t.map(f)).size < t.length ? "Two inputs share one output. That is allowed." : "Each input has exactly one output. Send the same number again: the output never changes.") : "The machine is empty. Choose an input and send it through.");
  };
};
SIMS.chain = s => {
  const F = [["x + 2", x => x + 2], ["3x", x => 3 * x], ["x²", x => x * x], ["5 − x", x => 5 - x]]; s.select("f", "f(x)", F.map(f => f[0]), 0); s.select("g", "g(x)", F.map(f => f[0]), 1); s.slider("x", "Input x", -4, 5, 1, 4);
  s.draw = W => {
    s.h(150); const x = s.v.x, f = F[s.v.f], g = F[s.v.g], row = (y, a, b, na, nb, c) => { const v1 = a[1](x), v2 = b[1](v1), w = W / 5; s.text(w * .4, y + 6, fmt(x), "w", 19, "middle", 1); [[1.5, a, na], [3.5, b, nb]].forEach(([k, h, n]) => { s.rect(w * (k - .5) - 4, y - 24, w + 8, 48, "f", c); s.text(w * k, y - 4, n, "d", 13); s.text(w * k, y + 15, h[0], c, 15, "middle", 1); }); s.text(w * 2.5, y + 6, fmt(v1), "w", 19, "middle", 1); s.text(w * 4.58, y + 6, fmt(v2), c, 20, "middle", 1); return v2; };
    const p = row(40, g, f, "first g", "then f", "y"), q = row(112, f, g, "first f", "then g", "b");
    s.say(`$f(g(${x}))=${p}$ (above) and $g(f(${x}))=${q}$ (below). ` + (p === q ? "Here both are equal, but this is not always so." : "The order matters."));
  };
};
SIMS.slope = s => {
  s.v.p = [1, 3]; s.v.q = [4, 9]; const cl = v => Math.max(-9, Math.min(9, v)); s.svg.style.touchAction = "none";
  ["First point: x", "First point: y", "Second point: x", "Second point: y"].forEach((l, i) => { s.slider("k" + i, l, -9, 9, 1, [-2, -3, 2, 5][i]); });
  s.draw = W => {
    const { k0: a, k1: b, k2: c, k3: d } = s.v, P = s.plane(-10, 10, -10, 10); const set = (i, j) => (x, y) => { s.v[i] = cl(Math.round(P.ix(x))); s.v[j] = cl(Math.round(P.iy(y))); };
    if (a !== c) { const m = (d - b) / (c - a); s.curve(P, x => b + m * (x - a), "w", 2.5); s.line(P.X(a), P.Y(b), P.X(c), P.Y(b), "b", 3); s.line(P.X(c), P.Y(b), P.X(c), P.Y(d), "p", 3); }
    s.handle(P.X(a), P.Y(b), "y", set("k0", "k1")); s.handle(P.X(c), P.Y(d), "y", set("k2", "k3"));
    if (a === c && b === d) { s.say("Both points are at the same place. Many lines go through one point, so there is no single slope. Move one of them."); return; }
    if (a === c) { s.say("Both points have the same x. The line is vertical, and dividing by 0 is not possible: it has no slope."); return; }
    const m = (d - b) / (c - a), h = b - m * a, n = v => v < 0 ? `(${v})` : v, e = v => Math.abs(v - +v.toFixed(2)) < 1e-9;
    s.say(`<span class="b">Across: ${fmt(c - a)}</span>. <span class="p">Up: ${fmt(d - b)}</span>. Slope: $\\frac{${d}-${n(b)}}{${c}-${n(a)}}${e(m) ? "=" : "\\approx"}${+m.toFixed(2)}$. Line: $y${e(m) && e(h) ? "=" : "\\approx"}${poly([+m.toFixed(2), +h.toFixed(2)])}$.`);
  };
};
SIMS.shift = s => {
  s.slider("h", "Move right (h)", -4, 4, 1, 2); s.slider("k", "Move up (k)", -4, 6, 1, 1); s.slider("a", "Stretch (a)", -2, 3, .5, 1);
  s.draw = W => { const { a, h, k } = s.v, P = s.plane(-6, 6, -5, 10); s.curve(P, x => x * x, "d", 2, P.x0, P.x1, "5 6"); s.curve(P, x => a * (x - h) ** 2 + k, "y"); s.dot(P.X(h), P.Y(k), 7, "p"); s.say(`$y=${a === 1 ? "" : a === -1 ? "-" : a}(x${sg(-h)})^2${sg(k)}$. The dashed curve is $y=x^2$. ` + (a === 0 ? "With $a=0$ the curve becomes a flat line." : `The lowest or highest point is at (${fmt(h)}, ${fmt(k)}).`)); };
};
SIMS.growth = s => {
  s.slider("l", "Straight growth: add each step", 0, 100, 10, 50); s.slider("r", "Percent growth in each step", -30, 50, 5, 20, x => (x > 0 ? "+" : "") + fmt(x) + "%"); s.slider("t", "Step", 0, 15, 1, 5);
  s.draw = W => { const { l, r, t } = s.v, q = 1 + r / 100, A = x => 100 + l * x, B = x => 100 * q ** x, top = Math.max(300, A(15), Math.min(B(15), 2500)), P = s.plane(0, 15, 0, top, { sx: 5, xn: "steps", left: 14 }); s.curve(P, A, "b"); s.curve(P, B, "y"); s.line(P.X(t), P.t, P.X(t), P.t + P.H, "d", 1.5, "4 5"); [[A, "b"], [B, "y"]].forEach(([f, c]) => f(t) <= top && s.dot(P.X(t), P.Y(f(t)), 7, c)); s.say(`After ${plur(t, "step")}: <span class="b">adding ${l} gives ${fmt(A(t))}</span>, <span class="y">multiplying by ${fmt(q)} gives ${Math.abs(B(t) - +B(t).toFixed(1)) < 1e-9 ? "" : "about "}${fmt(B(t), 1)}</span>.` + (B(t) > A(t) ? " Multiplying is ahead." : A(t) > B(t) ? " Adding is ahead." : "")); };
};
SIMS.logq = s => {
  s.select("b", "Base", ["2", "3", "10"], 0); s.slider("x", "Exponent", -3, 6, .1, 2); s.select("y", "Number to reach", ["8", "50", "1", "0.5"], 0);
  s.draw = W => {
    const b = [2, 3, 10][s.v.b], y = [8, 50, 1, .5][s.v.y], x = s.v.x, v = b ** x, L = Math.log(y) / Math.log(b), P = s.plane(-3, 6, 0, 64, { xn: "exponent" }); s.curve(P, t => b ** t, "y"); s.line(P.L, P.Y(y), W - 12, P.Y(y), "p", 2, "6 5"); if (v <= 64) s.dot(P.X(x), P.Y(v), 8, "b"); 
    const close = Math.abs(x - L) < .051; s.say(`$${b}^{${x}}${Math.abs(v - +v.toFixed(2)) < 1e-9 ? "=" : "\\approx"}${+v.toFixed(2)}$. ` + (close ? `So $\\log_{${b}} ${y}${Math.abs(L - Math.round(L)) < 1e-9 ? "=" : "\\approx"}${+L.toFixed(2)}$. The logarithm is the exponent you were looking for.${Math.abs(x - L) > 1e-9 ? " The slider moves in steps of 0.1, so this is as close as you can get here." : ""}` : `You want ${y}. ${v < y ? "Use a larger exponent." : "Use a smaller exponent."}`));
  };
};
SIMS.logscale = s => {
  s.v.g = 0; s.button("Ordinary scale", () => s.v.g = 0, 1); s.button("Log scale", () => s.v.g = 1); s.slider("n", "Size of the last town", 10, 1000000, 10, 5000);
  s.draw = W => {
    s.h(150); const D = [20, 300, 5000, 80000, s.v.n], m = 34, X = v => s.v.g ? m + (Math.log10(v) - 1) / 5 * (W - 2 * m) : m + v / 1e6 * (W - 2 * m); s.line(m, 80, W - m, 80, "w", 2);
    const T = s.v.g ? [10, 100, 1000, 1e4, 1e5, 1e6] : [0, 5e5, 1e6], N = v => v >= 1e6 ? "1 M" : v >= 1e4 ? v / 1000 + "k" : fmt(v); T.forEach(v => { s.line(X(v), 73, X(v), 87, "w", 2); s.text(X(v), 108, N(v), "w", 14); }); D.forEach((v, i) => s.dot(X(v), 80 - (i === 4 ? 24 : 0), 7, i === 4 ? "p" : "y"));
    s.text(W / 2, 138, s.v.g ? "Each step is 10 times larger" : "Each step adds the same amount", "d", 14); s.say(`Towns with 20, 300, 5,000, 80,000 and <span class="p">${fmt(s.v.n)}</span> people. ` + (s.v.g ? "On the log scale you can see all of them." : "On the ordinary scale the small towns sit on top of each other."));
  };
};
SIMS.sigma = s => {
  const F = [["i", i => i], ["2i", i => 2 * i], ["i²", i => i * i], ["2i − 1", i => 2 * i - 1], ["3", i => 3]], T = ["i", "2i", "i^2", "(2i-1)", "3"];
  s.select("f", "Term", F.map(f => f[0]), 0); s.slider("a", "Start", 1, 5, 1, 1); s.slider("n", "End", 1, 8, 1, 4); s.on = k => { if (s.v.n < s.v.a) k === "a" ? s.v.n = s.v.a : s.v.a = s.v.n; };
  s.draw = W => {
    s.h(190); const f = F[s.v.f][1], { a, n } = s.v, L = []; for (let i = a; i <= n; i++) L.push(i); const V = L.map(f), S = V.reduce((x, y) => x + y), c = Math.min(60, (W - 24) / 8), k = 120 / Math.max(8, f(8)); L.forEach((i, j) => { const x = 14 + (i - 1) * c; s.rect(x, 150 - V[j] * k, c - 6, V[j] * k, i % 2 ? "y" : "b"); s.text(x + c / 2 - 3, 142 - V[j] * k, V[j], "w", 15, "middle", 1); s.text(x + c / 2 - 3, 170, "i=" + i, "d", 13); });
    s.say(`$\\displaystyle\\sum_{i=${a}}^{${n}} ${T[s.v.f]}=${V.join("+")}${V.length > 1 ? "=" + S : ""}$`);
  };
};
SIMS.likelihood = s => {
  s.slider("h", "Heads seen", 0, 10, 1, 2); s.slider("t", "Tails seen", 0, 10, 1, 1); s.slider("p", "Guess: probability of heads", 0, 1, .01, .5, x => x.toFixed(2)); s.on = () => { if (s.v.h + s.v.t === 0) s.v.h = 1; };
  s.draw = W => {
    const { h, t, p } = s.v, f = x => x ** h * (1 - x) ** t, b = h / (h + t), M = f(b), P = s.plane(0, 1, 0, M * 1.15, { sx: .25, sy: M, fy: () => "", H: 210, xn: "p" }); s.curve(P, f, "y"); s.line(P.X(p), P.Y(0), P.X(p), P.Y(f(p)), "b", 2); s.dot(P.X(p), P.Y(f(p)), 8, "b");
    s.say(`$L(p)=p^{${h}}(1-p)^{${t}}\\approx${f(p) < 1e-3 && f(p) > 0 ? f(p).toExponential(2).replace(/e([+-]\d+)/, (m, e) => `\\times10^{${+e}}`) : +f(p).toFixed(4)}$. ` + (Math.abs(p - b) < 1e-9 ? `This is the top: ${h} heads in ${h + t} throws fit best with p = ${fmt(b, 3)}.` : Math.abs(p - b) < .0051 ? `You can’t get closer with this slider. The top is at p = ${h}/${h + t}, which is ${Math.abs(b - +b.toFixed(3)) < 1e-9 ? "" : "about "}${b.toFixed(3)}.` : `Move your guess ${p < b ? "to the right" : "to the left"} to make what you saw more likely.`));
  };
};
SIMS.plans = s => {
  s.slider("a", "Plan A: fixed price", 0, 50, 5, 20, x => "$" + x); s.slider("m", "Plan A: price of a minute", 0, .3, .01, .1, x => "$" + x.toFixed(2)); s.slider("x", "Minutes", 0, 600, 10, 200);
  s.draw = W => { const { a, m, x } = s.v, A = t => a + m * t, B = t => 35 + .05 * t, P = s.plane(0, 600, 0, 100, { xn: "minutes", yn: "dollars" }); s.curve(P, A, "y"); s.curve(P, B, "b"); [[A, "y"], [B, "b"]].forEach(([f, c]) => f(x) <= 100 && s.dot(P.X(x), P.Y(f(x)), 7, c)); const e = Math.abs(m - .05) < 1e-9 ? null : (35 - a) / (m - .05); if (e !== null && e >= 0 && e <= 600 && A(e) <= 100) s.dot(P.X(e), P.Y(A(e)), 6, "p"); s.say(`At ${x} minutes: <span class="y">A costs \\$${A(x).toFixed(2)}</span>, <span class="b">B costs \\$${B(x).toFixed(2)}</span>. ` + (e !== null && e >= 0 && e <= 600 ? `Both cost the same at ${Math.abs(e - Math.round(e)) < 1e-6 ? "" : "about "}${fmt(e, 0)} minutes.` : Math.abs(m - .05) < 1e-9 && a === 35 ? "The two plans are the same. They cost the same for any number of minutes." : "They never cost the same between 0 and 600 minutes.")); };
};
