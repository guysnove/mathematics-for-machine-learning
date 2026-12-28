// Draws formulas when the book is built. A formula with a mistake stops the build.
const katex = require("../docs/assets/katex/katex.min.js");
const list = JSON.parse(require("fs").readFileSync(0, "utf8"));
const bad = [];
const out = list.map(([t, d]) => {
  try { return `<span class="m" data-search-exclude>${katex.renderToString(t, { displayMode: d, throwOnError: true, strict: "error" })}</span>`; }
  catch (e) { bad.push(t + "  ->  " + e.message); return ""; }
});
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
process.stdout.write(JSON.stringify(out));
