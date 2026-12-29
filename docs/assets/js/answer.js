/* Reads what a reader typed (3/4, 0.75, 1 3/4, 75%, 4 x 10^5, 2x+3) and compares it with the answer.
   Used by the pages and by tools/check.py, so the checker tests exactly what readers use. */
(function (root) {
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺", SUPN = "0123456789-+";
  const VUL = { "½": "1/2", "¼": "1/4", "¾": "3/4", "⅓": "1/3", "⅔": "2/3", "⅛": "1/8", "⅜": "3/8", "⅝": "5/8", "⅞": "7/8", "⅕": "1/5" };
  function clean(s) {
    s = String(s).trim().toLowerCase().replace(/[−–—]/g, "-").replace(/[×·∙⋅]/g, "*").replace(/÷|⁄|∕/g, "/").replace(/π/g, "pi").replace(/√/g, "sqrt");
    s = s.replace(/[½¼¾⅓⅔⅛⅜⅝⅞⅕]/g, c => " " + VUL[c]).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g, m => "^(" + [...m].map(c => SUPN[SUP.indexOf(c)]).join("") + ")");
    s = s.replace(/^\$|(?<=[-+(\s])\$/g, "").replace(/\*\*/g, "^").replace(/(\d)\s*x\s*(?=10\b)/g, "$1*").replace(/(\d)e([+-]?\d+)/g, "$1*10^($2)");
    s = s.replace(/\d{1,3}([ ,]\d{3})+(?![\d/])/g, m => m.replace(/[ ,]/g, ""));
    if (/^-?\d+,\d+$/.test(s)) s = s.replace(",", ".");
    return s.replace(/(\d+)\s+(\d+)\s*\/\s*(\d+)/g, "($1+$2/$3)").trim();
  }
  const FN = { sqrt: Math.sqrt, cbrt: Math.cbrt, ln: Math.log, log: Math.log10, exp: Math.exp, sin: Math.sin, cos: Math.cos, tan: Math.tan, abs: Math.abs };
  function parse(src, vars) {
    const s = clean(src), t = s.match(/\d+\.?\d*|\.\d+|sqrt|cbrt|ln|log|exp|sin|cos|tan|abs|pi|[a-z]|[-+*/^()|%!]/g) || [];
    if (!t.length || t.join("") !== s.replace(/\s/g, "")) return NaN;
    let i = 0;
    const need = c => { if (t[i++] !== c) throw 0; };
    const sum = () => { let v = prod(); while (t[i] === "+" || t[i] === "-") v = t[i++] === "+" ? v + prod() : v - prod(); return v; };
    const prod = () => { let v = un(); for (;;) { if (t[i] === "*") { i++; v *= un(); } else if (t[i] === "/") { i++; v /= un(); } else if (t[i] && /^[a-z(]/.test(t[i])) v *= pow(); else return v; } };
    const un = () => t[i] === "-" ? (i++, -un()) : t[i] === "+" ? (i++, un()) : pow();
    const pow = () => { let v = post(); if (t[i] === "^") { i++; v = Math.pow(v, un()); } return v; };
    const post = () => { let v = atom(); for (;;) { if (t[i] === "%") { i++; v /= 100; } else if (t[i] === "!") { i++; if (!Number.isInteger(v) || v < 0 || v > 170) return NaN; let f = 1; for (let k = 2; k <= v; k++) f *= k; v = f; } else return v; } };
    const atom = () => {
      const x = t[i++];
      if (x === undefined) throw 0;
      if (/^[\d.]/.test(x)) return parseFloat(x);
      if (x === "(") { const v = sum(); need(")"); return v; }
      if (x === "|") { const v = sum(); need("|"); return Math.abs(v); }
      if (FN[x]) { if (t[i] === "(") { i++; const v = sum(); need(")"); return FN[x](v); } return FN[x](pow()); }
      if (x === "pi") return Math.PI;
      if (vars && x in vars) return vars[x];
      if (x === "e") return Math.E;
      throw 0;
    };
    try { const v = sum(); return i === t.length ? v : NaN; } catch (e) { return NaN; }
  }
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const same = (a, b, tol) => Math.abs(a - b) <= Math.max(tol || 0, 1e-9 * Math.max(1e-6, Math.abs(b))) + 1e-13 * (tol ? 1 : 0);
  const plain = s => String(s).toLowerCase().replace(/[−–—]/g, "-").replace(/[.!"'“”‘’]/g, "").replace(/\s+/g, " ").trim();
  const flat = s => String(s).replace(/[−–—]/g, "-").replace(/[÷⁄∕]/g, "/").replace(/[½¼¾⅓⅔⅛⅜⅝⅞⅕]/g, c => " " + VUL[c]).replace(/^-\s+/, "-").trim();
  const isDec = s => /^[-−–+]?([\d ,]*\d)?\.?\d+$/.test(String(s).trim());   // 0.75 or .75, but not 3/4, ¾ or 75%
  function one(typed, want, kind, tol, unit) {
    if (!String(typed).trim()) return { ok: false, empty: true, msg: "Type an answer first." };
    const has = k => (" " + kind + " ").includes(" " + k + " ");
    if (has("text")) return { ok: want.split("|").some(w => plain(w) === plain(typed)), msg: "" };
    if (has("any")) return { ok: want.split("|").some(w => same(parse(typed), parse(w))), msg: "" };
    if (has("ratio")) {
      const p = s => s.split(/:|\bto\b/).map(x => parse(x)), a = p(typed), b = p(want);
      if (a.length !== b.length || a.some(isNaN)) return { ok: false, msg: "Write a ratio with a colon, like 3 : 4." };
      if (a.some(v => !(v > 0))) return { ok: false, msg: "Both numbers must be greater than 0." };
      if (a.every((v, i) => same(v, b[i]))) return { ok: true };
      if (a.every((v, i) => same(v * b[0], b[i] * a[0]))) return { ok: false, near: true, msg: "This ratio is equal to the answer, but it is not in simplest form yet." };
      return { ok: false, msg: a.length === 2 && same(a[0], b[1]) && same(a[1], b[0]) ? "The numbers are right. Check the order." : "" };
    }
    if (has("list") || has("set")) {
      const p = s => s.trim().replace(/^[a-z]\s*=\s*/i, "").replace(/^[[({]([^()]*)[\])}]$/, "$1").replace(/\b(and|or)\b/g, ",").split(/[;,<>]/).map(x => x.trim()).filter(Boolean).map(x => parse(x)), b = p(want); let a = p(typed);
      if (has("set")) a = a.filter((x, i) => !a.slice(0, i).some(y => same(x, y)));   // in a set, repeating does not matter
      const signs = String(typed).match(/[<>]/g);   // 89 < 98 is fine as a list, 89 > 98 is not true
      if (signs && !(signs.length === a.length - 1 && signs.every((g, i) => g === "<" ? a[i] < a[i + 1] : a[i] > a[i + 1]))) return { ok: false, msg: "Check the direction of the signs, or write commas between the numbers." };
      if (has("decimal") && !a.some(isNaN) && !String(typed).trim().replace(/^[a-z]\s*=\s*/i, "").replace(/^[[({]([^()]*)[\])}]$/, "$1").replace(/\b(and|or)\b/g, ",").split(/[;,<>]/).filter(x => x.trim()).every(isDec)) return { ok: false, near: true, msg: "Write every number as a decimal number, like 0.75. No fractions and no percent signs." };
      if (a.some(isNaN)) return { ok: false, msg: "Write the numbers with commas between them, like 1, 2, 3." };
      const srt = x => [...x].sort((m, n) => m - n), eq = (m, n) => m.length === n.length && m.every((v, i) => same(v, n[i], +tol || 0));
      if (has("set") ? eq(srt(a), srt(b)) : eq(a, b)) return { ok: true };
      if (a.length !== b.length) return { ok: false, msg: `The answer has ${b.length} numbers. You typed ${a.length}.` };
      return { ok: false, msg: eq(srt(a), srt(b)) ? "These are the right numbers. Check the order." : "" };
    }
    if (has("expr")) {
      const ps = [0.37, 1.61, 2.3, -0.83, 3.7, -1.9]; let used = 0, r = 0;   // scale: 20-2x-2y <= 0 says the same as 10-x-y <= 0
      for (let k = 0; k < ps.length; k++) {
        const v = {}; "abcdfghijklmnopqrstuvwxyz".split("").forEach((c, j) => v[c] = ps[k] + j * 0.013 * (k + 1));
        const x = parse(String(typed).replace(/^[a-z](\([a-z]\))?\s*=\s*/i, ""), v), y = parse(want, v);
        if (isNaN(y)) continue; if (isNaN(x)) return { ok: false, msg: "I can’t read this. Write it like 2x + 3 or x^2." };
        used++; if (has("scale") && Math.abs(y) > 1e-6) { r = r || x / y; if (Math.abs(x - r * y) > 1e-7 * Math.max(1, Math.abs(x))) return { ok: false, msg: "" }; if (r < 0) return { ok: false, msg: "Check the signs. This describes the other side of the fence." }; if (!(r > 1e-9)) return { ok: false, msg: "" }; continue; }
        if (Math.abs(x - y) > 1e-7 * Math.max(1, Math.abs(y))) return { ok: false, msg: "" };
      }
      if (used > 1 && has("expanded")) {   // brackets gone and like terms together: not more terms or numbers than in the answer
        const size = s => { const c = clean(s).replace(/^[a-z]\s*=\s*/, "").replace(/\s/g, "").replace(/\^\((\d+)\)/g, "^$1").replace(/^[-+]/, ""); return [c.split(/[-+]/).length, (c.match(/\d+\.?\d*/g) || []).filter(x => x !== "1").length, /[()]/.test(c) ? 1 : 0]; }, a = size(typed), b = size(want);
        if (a.some((x, i) => x > b[i])) return { ok: false, near: true, msg: "The value is right, but this is not the short form yet. Remove the brackets and put like terms together." };
      }
      return { ok: used > 1 };
    }
    let s = String(typed).trim().replace(/^[a-z]\s*=\s*/i, "");
    if (unit) { const u = unit.trim().toLowerCase(); if (s.toLowerCase().endsWith(u)) s = s.slice(0, -u.length).trim(); }
    const v = parse(s), w = parse(want);
    if (isNaN(v)) return { ok: false, msg: "I can’t read this as a number. Write it like 3/4, 0.75 or −2." };
    if (!same(v, w, +tol || 0)) {
      if (w && same(v, -w)) return { ok: false, msg: "The size is right. Check the sign." };
      for (const p of [10, 100, 1000]) if (w && (same(v, w * p) || same(v, w / p))) return { ok: false, msg: "The digits are right. Check the place of the decimal point." };
      if ((has("fraction") || has("simplest")) && isDec(s) && s.includes(".") && same(v, w, Math.abs(w) / 200)) return { ok: false, near: true, msg: "Very close, but this number is rounded. Write the exact value as a fraction." };
      return { ok: false, msg: "" };
    }
    if (has("fraction")) {   // any one fraction: 23/30, 46/60, 1 3/4 or a whole number, but not 0.75, 75% or 1/2+1/4
      const m = flat(s).match(/^-?(\d+\s+)?(\d+)\s*\/\s*(\d+)$/);
      if (!m && !/^-?\d+$/.test(flat(s))) return { ok: false, near: true, msg: "The value is right. Now write it as one fraction, like 3/4." };
      if (m && m[1] && has("single")) return { ok: false, near: true, msg: "This is still a whole number and a fraction. Now write it as one fraction." };
      if (m && gcd(+m[2], +m[3]) !== 1) return { ok: true, note: "You can make this fraction simpler: divide the top and the bottom by the same number." };
    }
    if (has("simplest")) {
      const m = flat(s).match(/^-?(?:\d+\s+)?(\d+)\s*\/\s*(\d+)$/);
      if (!m && !/^-?\d+$/.test(flat(s))) return { ok: false, near: true, msg: "The value is right. Now write it as one fraction, like 3/4." };
      if (m && gcd(+m[1], +m[2]) !== 1) return { ok: false, near: true, msg: "The value is right, but this fraction can still be made simpler." };
    }
    if (has("power") && !/^\(?\d+\)?\^\(?-?\d+\)?$/.test(clean(s).replace(/\s/g, ""))) return { ok: false, near: true, msg: "The value is right. Now write it as one power, like 2^5." };
    if (has("power") && clean(s).match(/\d+/)[0] !== clean(want).match(/\d+/)[0]) return { ok: false, near: true, msg: "The value is right. Now use the base of the question." };
    if (has("mixed")) { const m = s.match(/(\d+)\s*\/\s*(\d+)$/); if (m && /\d\s+\d/.test(s) && +m[1] >= +m[2]) return { ok: false, near: true, msg: "The value is right, but the fraction part must be less than 1." }; }
    if (has("mixed") && !/^[-−]?\d+\s+\d+\s*\/\s*\d+$/.test(s) && !/[½¼¾⅓⅔⅛⅜⅝⅞⅕]/.test(s)) return { ok: false, near: true, msg: "The value is right. Now write it as a mixed number, like 1 3/4." };
    if (has("decimal") && !isDec(s)) return { ok: false, near: true, msg: /%/.test(s) ? "The value is right. Now write it as a decimal number, without the percent sign." : "The value is right. Now write it as a decimal number." };
    const rd = kind.match(/round(\d)/);
    if (rd && (s.split(".")[1] || "").trim().length > +rd[1]) return { ok: false, near: true, msg: `That is close. Now round it to ${rd[1]} digits after the point.` };
    if (has("sci")) {
      const m = clean(s).replace(/\s/g, "").match(/^(-?[\d.]+)\*10\^\(?(-?\d+)\)?$/);
      if (!m) return { ok: false, near: true, msg: "The value is right. Now write it as a number times a power of ten, like 4.5 x 10^6." };
      if (Math.abs(+m[1]) < 1 || Math.abs(+m[1]) >= 10) return { ok: false, near: true, msg: "The value is right, but the front number must be at least 1 and less than 10." };
    }
    return { ok: true };
  }
  root.Answer = { check: one, value: parse, same };
  if (typeof module !== "undefined") module.exports = root.Answer;
})(typeof window !== "undefined" ? window : globalThis);
