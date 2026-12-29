"""Builds the book and stops if anything is wrong. The publishing job runs this file, so a mistake can't go online.

It checks: every sum in every formula, every exercise answer (worked out again by a second program), quiz questions,
solutions and hints, spelling, wording left over from the video lessons, links, leftover marks, and private data."""
import glob, html, json, os, re, subprocess, sys
from collections import Counter
import sympy as sp

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
ERR, SUMS, CLAIMS = [], 0, 0
def bad(where, what): ERR.append(f"{where}: {what}")
def read(p): return open(p, encoding="utf-8").read()

# ---------- arithmetic ----------
def group(s, i):
    d = 0
    for j in range(i, len(s)):
        d += (s[j] == "{") - (s[j] == "}")
        if d == 0: return s[i + 1:j], j + 1
    raise ValueError
def conv(s):
    """A formula with numbers only -> a sympy expression. Anything else -> ValueError."""
    s = re.sub(r"\\left|\\right|\\[,;!: ]|\\\$|\\quad", "", s.replace("{,}", ""))
    s = s.replace(r"\dfrac", r"\frac").replace(r"\tfrac", r"\frac").replace(r"\times", "*").replace(r"\cdot", "*").replace(r"\div", "/").replace(r"\lvert", "|").replace(r"\rvert", "|").replace(r"\pi", "(pi)")
    arg = r"\s*(\([^()]*\)|[\d.]+)"
    s = re.sub(r"\\log_\{?(\d+)\}?" + arg, r"(log(\2)/log(\1))", s); s = re.sub(r"\\log" + arg, r"(log(\1)/log(10))", s); s = re.sub(r"\\ln" + arg, r"(log(\1))", s)
    s = re.sub(r"(\d+)!", r"factorial(\1)", s); s = re.sub(r"(?<![a-zA-Z\\])e\^", "(E)^", s)
    s = re.sub(r"(\d+(?:\.\d+)?)\\%", r"(\1/100)", s)
    s = re.sub(r"(\d+)\.(\d*)\\overline\{(\d+)\}", lambda m: f"({m[1]}+{int(m[2] or 0)}/{10**len(m[2])}+{int(m[3])}/{(10**len(m[3])-1)*10**len(m[2])})", s)
    while "\\frac" in s:
        i = s.rindex("\\frac"); a, j = group(s, i + 5); b, k = group(s, j)
        m = re.search(r"(\d+)\s*$", s[:i])
        s = (s[:m.start()] + f"({m[1]}+({a})/({b}))" if m else s[:i] + f"(({a})/({b}))") + s[k:]
    while "\\sqrt" in s:
        i = s.rindex("\\sqrt"); j = i + 5; n = "2"
        if s[j] == "[": e = s.index("]", j); n = s[j + 1:e]; j = e + 1
        a, k = group(s, j); s = s[:i] + f"RT({a};{n})" + s[k:]
    s = re.sub(r"\|([^|]*)\|", r"Abs(\1)", s); s = re.sub(r"\|([^|]*)\|", r"Abs(\1)", s)
    s = s.replace("{", "(").replace("}", ")").replace("[", "(").replace("]", ")").replace("^", "**").replace("−", "-").replace(";", ",")
    s = re.sub(r"\s+", " ", s)
    if re.search(r"\d \d|\\", s): raise ValueError
    s = re.sub(r"([\d)])\s*(?=\(|Abs|RT|log|fact)", r"\1*", s); s = re.sub(r"\)\s*(?=\d)", ")*", s)
    if re.sub(r"Abs|RT|pi|log|factorial|E|[\d.+\-*/(), ]", "", s) or not re.search(r"\d", s): raise ValueError
    s = re.sub(r"(?<!RT)\(([^()]*,[^()]*)\)", r"VEC(\1)", s.replace("\\ ", " "))   # (3, 4) is a vector
    try: v = sp.sympify(s, rational=True, locals={"RT": lambda a, n: sp.real_root(a, n), "VEC": lambda *q: sp.ImmutableMatrix(q)})
    except Exception: raise ValueError
    if isinstance(v, (tuple, sp.Tuple)): raise ValueError
    return v
def value(side):
    if side.count(":") == 1 and "\\:" not in side: a, b = side.split(":"); return conv(a) / conv(b)
    return conv(side)
def chain(tex):
    """Yields (left, sign, right, true?) for every pair of neighbors that can be worked out."""
    global SUMS
    for part in re.split(r"\\\\|\\qquad|&|\\Rightarrow|,\s*\\ |\\text\{[^}]*\}", tex.replace("&=", "=")):
        bits = re.split(r"(\\approx|\\neq?(?![a-z])|\\leq?(?![a-z])|\\geq?(?![a-z])|=|<|>)", part)
        for i in range(0, len(bits) - 2, 2):
            l, op, r = bits[i:i + 3]
            try: a, b = value(l), value(r)
            except (ValueError, IndexError): continue
            if hasattr(a, "shape") or hasattr(b, "shape"):
                if op != "=" or getattr(a, "shape", 0) != getattr(b, "shape", 0): continue
                SUMS += 1; yield l.strip(), op, r.strip(), sp.simplify(a - b) == sp.zeros(*a.shape); continue
            SUMS += 1
            d = sp.N(a - b, 30)
            if op == "=": ok = abs(d) < 1e-20
            elif op.startswith(r"\ne"): ok = abs(d) > 1e-20
            elif op == r"\approx":
                m = re.search(r"\.(\d+)", r); n = len(m[1]) if m else 0; scale = 1
                p = re.search(r"10\^\{?(-?\d+)", r); scale = 10.0 ** int(p[1]) if p else 1
                if r"\%" in r: scale /= 100
                ok = 0 < abs(d) <= .5000001 * 10.0 ** -n * scale
            else: ok = bool({"<": d < 0, ">": d > 0}.get(op, d <= 0 if "l" in op else d >= 0))
            yield l.strip(), op, r.strip(), ok
NS = {**{s: sp.Symbol(s, real=True) for s in "a b c d f g h k m n p q r s t u v w x y z lam mu eta".split()}, "e": sp.E, "log10": lambda q: sp.log(q, 10), "log2": lambda q: sp.log(q, 2), "norm": lambda q: q.norm(), "cbrt": lambda q: sp.real_root(q, 3), "V": lambda *q: sp.Matrix(q), "M": lambda *q: sp.Matrix(q), "exp": sp.exp, "C": sp.binomial}
def claim(l):
    """%% left == right (exact) or %% left ~ 3.17 (rounded)."""
    ex = lambda s: sp.sympify(s, rational=True, locals=NS)
    if " ~ " in l:
        a, b = l.split(" ~ "); d = len(b.strip().split(".")[1]) if "." in b else 0
        return abs(sp.N(ex(a) - ex(b), 20)) <= .5000001 * 10.0 ** -d
    a, b = map(ex, l.split(" == "))
    if isinstance(a, (list, tuple, sp.Tuple, dict)) or isinstance(a, (sp.Set, sp.logic.boolalg.Boolean)): return a == b or (isinstance(a, sp.Set) and a.symmetric_difference(b) == sp.EmptySet)
    if hasattr(a, "shape"): return sp.simplify(a - b) == sp.zeros(*a.shape)
    return a == b or sp.simplify(a - b) == 0
def formulas(t):
    t = t.replace(r"\$", "\u0001")
    return [m[0].strip("$").replace("\u0001", "") for m in re.finditer(r"\$\$.+?\$\$|\$[^$\n]+?\$", t, re.S)]

# ---------- the source ----------
VIDEO = r"\b(videos?|(?<!to )watch(ing)? (this|the (video|lesson)|how i|me|as i|along)|on (the )?screen|narrat\w+|in this course|this course|the course|slides?|subtitles?|transcripts?|recording|pause here|see you|in the next video|welcome back|let's dive)\b"
BRIT = r"\b(colour\w*|centre\w*|optimis\w+|regularis\w+|normalis\w+|maximis\w+|minimis\w+|behaviour\w*|metre\w*|litre\w*|favour\w*|labelled|modell\w+|recognis\w+|organis\w+|analys(e|ed|ing)\b|grey|whilst|practise\w*|cancelled|neighbour\w*|maths|programme)\b"
SECRET = r"[\w.+-]+@[\w-]+\.\w+|\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b|sk-[A-Za-z0-9-]{12,}|gh[pousr]_\w{20,}|AKIA\w{16}|C:\\Users"
OPP = {"\\ne", "\\neq"}
def prose(t):
    """The words a reader sees, without formulas, marks and links."""
    t = re.sub(r"^%% .*$", "", re.sub(r"^---\n.*?\n---\n", "", t, flags=re.S), flags=re.M); t = t.replace(r"\$", ""); t = re.sub(r"^::: why ", "", t, flags=re.M)
    t = re.sub(r"\$\$.+?\$\$|\$[^$\n]+?\$", "¤", t, flags=re.S); t = re.sub(r"^::: ?(sim|fig) \S+ ?(\{.*\})?", "", t, flags=re.M)
    t = re.sub(r"^:::.*?( |$)", " ", t, flags=re.M); t = re.sub(r"^A: (?!\[).*$", " ", t, flags=re.M); t = re.sub(r"^W: .*? :: ", "", t, flags=re.M)
    t = re.sub(r"^[QAHSP]: (\[[x ]\])?", "", t, flags=re.M); t = re.sub(r"\]\([^)]*\)", "] ", t); t = re.sub(r"\[\[[\d.]+\]\]", "¤", t)
    t = re.sub(r"<[^>]+>|\{\{.*?\}\}|\{[^}]*\}|`[^`]*`|https?://\S+", " ", t)
    return t
src = sorted(glob.glob("docs/**/*.md", recursive=True)); lessons = [p for p in src if re.search(r"ch\d+/\d+-", p)]
words = Counter()
import yaml
chapters = yaml.safe_load(read("data/chapters.yml")); seen = []
for p in src:
    t, n = read(p), os.path.relpath(p, "docs"); w = prose(t); full = re.sub(r"https?://\S+", "", t)
    if "about" not in n:
        for m in re.finditer(VIDEO, w, re.I): bad(n, f"sounds like a video: “{w[max(0,m.start()-30):m.end()+20].strip()}”")
    for m in re.finditer(BRIT, w, re.I): bad(n, f"British spelling: {m[0]}")
    for m in re.finditer(SECRET, t): bad(n, "looks like private data")
    for m in re.finditer(r"\b(\w+) \1\b", w):
        if m[1] not in ("had", "that"): bad(n, f"word twice: {m[0]}")
    for m in re.finditer(r"\d ?[=+×÷] ?\d|\d - \d", w): bad(n, f"a sum outside a formula: “{w[max(0,m.start()-20):m.end()+15].strip()}”")
    for m in re.finditer(r"[“”‘’]|\bTODO\b|lorem|\?\?|\w ,|\w \.(?=\s)", w): bad(n, f"check this mark: “{w[max(0,m.start()-20):m.end()+10].strip()}”")
    for m in re.finditer(r"\b(a) (?=[aeio]\w)|\b(an) (?=[bcdfgjklmnpqrstvwxyz])", w, re.I):
        nx = w[m.end():m.end() + 6]
        if not re.match(r"(one|eu|SD|SV|ML|and |or )", nx, re.I) and w[m.start() - 3:m.start()] != "¤, ": bad(n, f"a or an: “{m[0]}{nx}”")
    words.update((x, n) for x in re.findall(r"[A-Za-zé][A-Za-zé']+", re.sub(r"\b\w+\.\w+\b", " ", w)))
    wrong = {i for b in re.finditer(r"^::: mistakes\n(.*?)^:::", t, re.S | re.M) for i in range(b.start(1), b.end(1))}
    for b in re.finditer(r"^::: mistakes\n(.*?)^:::", t, re.S | re.M):
        for l in b[1].strip().split("\n"):
            if l.count(" => ") != 1: bad(n, f"mistake line needs one =>: {l}"); continue
            no, yes = l.split(" => ")
            got = [c for f in formulas(no) for c in chain(f)]
            if got and all(c[3] for c in got): bad(n, f"listed as a mistake, but it is true: {no}")
            for f in formulas(yes):
                for c in chain(f):
                    if not c[3]: bad(n, f"wrong sum: {c[0]} {c[1]} {c[2]}")
    clean = re.sub(r"^::: mistakes\n.*?^:::", "", t, flags=re.S | re.M)
    for f in formulas(clean):
        for c in chain(f):
            if not c[3]: bad(n, f"wrong sum: {c[0]} {c[1]} {c[2]}")
    for l in re.findall(r"^%% (.*)$", t, re.M):
        CLAIMS += 1
        try: good = claim(l)
        except Exception as q: good = False; print(n, l, repr(q)[:200])
        if not good: bad(n, f"this claim is not true: {l}")
    if p in lessons:
        m = re.search(r"ch0?(\d+)/0?(\d+)-", n); key = f"{int(m[1])}.{int(m[2])}"; meta = yaml.safe_load(re.match(r"---\n(.*?)\n---", t, re.S)[1])
        exam = meta.get("exam")
        if exam:
            q = len(re.findall(r"^Q: ", t.split("::: tell")[0], re.M)); pt = sum(map(int, re.findall(r"^P: (\d+)$", t, re.M)))
            if f"{q} questions, {pt} points" not in meta["idea"]: bad(n, f"the exam has {q} questions and {pt} points")
        for k in ("title", "idea"):
            if not meta.get(k): bad(n, f"no {k}")
        for x in meta.get("needs", []):
            if str(x) not in seen: bad(n, f"builds on {x}, which does not come before it")
        for x in re.findall(r"\[\[([\d.]+)\]\]", t):
            if int(x.split(".")[0]) > len(chapters): bad(n, f"no lesson {x}")
        seen.append(key)
        have = lambda k: len(re.findall(rf"^::: {k}", t, re.M))
        if int(m[1]) in (2, 4, 5, 6) and not exam and len(re.findall(r"^%% ", t, re.M)) < 3: bad(n, "needs at least 3 second calculations (%%)")
        for k, low in ({"exam": 1} if exam else {"sim": 1, "example": 2, "practice": 1, "mistakes": 1, "rule": 1}).items():
            if have(k) < low: bad(n, f"needs at least {low} x {k}")
        # The ten steps of a lesson, always in the same order (a review has no new ideas, so it needs only the last ones)
        if not exam:
            review = "review" in n; body = t.split("\n---\n", 1)[1]
            if not review and len(re.split(r"^(?:## |::: )", body, flags=re.M)[0].split()) < 12: bad(n, "step 1: no motivation before the first heading")
            if not review and not meta.get("needs") and key != "1.1": bad(n, "step 2: does not say what comes before it")
            order = [("4: experiment", r"^::: sim "), ("5: definition or rule", r"^::: rule "), ("7: worked examples", r"^## Worked examples$"), ("8: machine learning", r"^## In machine learning$"), ("9: practice", r"^## (Mixed p|P)ractice$"), ("9: on your own", r"^## On your own\n\n::: own$"), ("10: explain it yourself", r"^## Explain it yourself\n\n::: tell$")]
            if not review: order.append(("6: derivation", r"^::: why \S"))
            else: order = [o for o in order if o[0][0] != "8"]
            pos = [(o, [x.start() for x in re.finditer(r, body, re.M)]) for o, r in order]
            for o, x in pos:
                if not x: bad(n, f"step {o} is missing")
            late = [x[0] for o, x in pos if o[0] in "789" or o.startswith("10") if x]
            if late != sorted(late): bad(n, "the steps are not in the usual order")
            if late and any(x and x[0] > late[0] for o, x in pos if o[0] in "456"): bad(n, "an experiment, rule or reason comes only after the examples")
            if have("example") < 3: bad(n, "step 7: needs an easy, a medium and a challenging example")
            for b in re.findall(r"^::: tell\n(.*?)^:::", body, re.S | re.M):
                if len(re.findall(r"^S: ", b, re.M)) < 2: bad(n, "step 10: needs at least two points to compare with")
        for w_ in (meta.get("terms") or {}):
            if not re.search(rf"\*\*{re.escape(w_)}", t, re.I): bad(n, f"the word “{w_}” is not explained in bold in the text")
for c in chapters:
    k = sum(1 for s in seen if s.startswith(f"{c['n']}."))
    if k not in (0, c["lessons"]): bad("chapters.yml", f"chapter {c['n']} has {k} lessons, not {c['lessons']}")
for s_ in glob.glob("docs/assets/js/*.js") + glob.glob("*.*") + glob.glob("data/*"):
    if not s_.endswith((".svg",)) and re.search(SECRET, read(s_)): bad(s_, "looks like private data")
try:
    from spellchecker import SpellChecker
    ok = set(read("tools/words-ok.txt").split()); sc = SpellChecker()
    u = {}
    for (x, n) in words: u.setdefault(x, n)
    base = lambda x: re.sub(r"'s$|'$", "", x)
    for x in u:
        b = base(x)
        if b.lower() in ok or b in ok or len(b) < 3: continue
        if b.lower() not in sc and not (b.endswith("s") and b[:-1].lower() in sc): bad(u[x], f"spelling: {x}")
except ImportError: print("(spelling not checked: pyspellchecker is not installed)")

# ---------- build ----------
r = subprocess.run([sys.executable, "-m", "mkdocs", "build", "--strict", "-q"], capture_output=True, text=True)
if r.returncode:
    print(r.stdout[-1500:], r.stderr[-3000:]); print("\n".join(ERR)); sys.exit("The book can't be built.")

# ---------- exercises ----------
ex = json.load(open("tools/answers.json", encoding="utf-8")); ask = []
FNS = "sqrt|cbrt|exp|ln|log|sin|cos|tan|pi"
def typed(s):
    """2x^2(x+1) -> 2*x**2*(x+1), as a reader types it"""
    b = re.findall(rf"{FNS}|\d+\.?\d*|[a-z]|\S", s.replace("−", "-")); o = ""
    for i, k in enumerate(b):
        if i and re.match(r"[a-z(]|\d", k) and (re.match(r"\d|\)$|pi$|[a-z]$", b[i - 1])): o += "*"
        o += k
    return o.replace("^", "**")
L = {**NS, "list": lambda m: [*m], "cbrt": lambda x: sp.real_root(x, 3), "Abs": sp.Abs, "C": sp.binomial}
for e in ex:
    i, ch, pa = e["id"], e["choices"], e["parts"]
    if not e["steps"]: bad(i, "no solution")
    if "##" in e["q"]: bad(i, "a heading inside a question")
    if ch:
        if sum(c["ok"] for c in ch) != 1: bad(i, "needs exactly one right choice")
        if len({c["text"].strip().lower() for c in ch}) != len(ch) or len(ch) < 3: bad(i, "choices repeat, or fewer than 3")
        for c in ch:
            if len(c["why"].split()) < 3: bad(i, f"no explanation for the choice “{c['text']}”")
    for p in pa:
        k = " ".join(f[1:] for f in p["flags"] if not f.startswith(("!u", "!~"))); tol = next((f[2:] for f in p["flags"] if f.startswith("!~")), "")
        unit = next((f[2:].replace("_", " ") for f in p["flags"] if f.startswith("!u")), "")
        ask.append([i, p["answer"].split("|")[0] if "text" in k or "any" in k.split() else p["answer"], p["answer"], k, tol, unit, True])
        if "text" in k or "any" in k.split(): continue
        if not p["check"]: bad(i, f"answer {p['answer']} has no second calculation"); continue
        sep = ":" if "ratio" in k else "," if "list" in k or "set" in k else None
        if re.search(r" for |range\(|sorted\(FiniteSet", p["check"]):   # a small Python list or count
            got = eval(p["check"].replace("^", "**"), {**{q: getattr(sp, q) for q in ("FiniteSet", "divisors", "isprime", "Rational")}})
            p["check"] = str(got) if isinstance(got, list) else str(sp.nsimplify(got))
        A = p["answer"].split(sep) if sep else [p["answer"]]; B = p["check"].split(sep) if sep and not re.search(r"\[|solve|list\(", p["check"]) else [p["check"]]
        if len(B) == 1 and sep: B = [str(x) for x in sp.sympify(p["check"], rational=True, locals=L)]
        fix = lambda s: sp.sympify(re.sub(r"^(-?)(\d+) (\d+)/(\d+)$", r"\1(\2+\3/\4)", s.strip()).replace("^", "**").replace("%", "/100"), rational=True, locals=L)
        try:
            a, b = [fix(typed(x) if "expr" in k else x) for x in A], [fix(x) for x in B]
            if "set" in k: a, b = sorted(a), sorted(b)
            if "ratio" in k: a, b = [a[0] / x for x in a], [b[0] / x for x in b]
            good = len(a) == len(b) and all(abs(sp.N(x - y, 20)) <= (float(tol) if tol else 1e-15) if not (x - y).free_symbols else sp.simplify(x - y) == 0 for x, y in zip(a, b))
        except Exception as q: good = False; print(i, q)
        if not good: bad(i, f"answer {p['answer']} is not equal to {p['check']}")
    if pa and not e["hint"] and not e["own"] and not i.startswith("exam") and not re.search(r"-25-", i) and not any("P" == x for x in e): 
        l = next((x for x in lessons if re.search(rf"ch0?{i.split('-')[0]}/0?{int(i.split('-')[1])}-", x)), "") if i[0] != "p" else ""
        if l and "exam: true" not in read(l): bad(i, "no hint")
    for w in e["wrong"]:
        for p in pa[:1]:
            ls = " ".join(f[1:] for f in p["flags"] if f in ("!list", "!set")); ask.append([i, w, p["answer"], ls, next((f[2:] for f in p["flags"] if f.startswith("!~")), "") if ls else "", "", False])
js = """const A=require('./docs/assets/js/answer.js');const q=JSON.parse(require('fs').readFileSync(0));
console.log(JSON.stringify(q.map(x=>A.check(x[1],x[2],x[3],x[4],x[5]).ok===x[6]&&!A.check('',x[2],x[3],x[4],x[5]).ok&&(x[6]||A.check(x[1],x[1],x[3],x[4],'').ok))))"""
# Right value, wrong form; and right answers in another form. Every line was once a mistake in this book.
for typed_, want, k, ok_, *tol_ in [("1 5/4", "9/4", "mixed", 0), ("2 1/4", "9/4", "mixed", 1), ("2¼", "9/4", "mixed", 1), ("0:0", "3:4", "ratio", 0), ("19683", "3^9", "power", 0), ("3^9", "3^9", "power", 1), ("3⁹", "3^9", "power", 1), ("27^3", "3^9", "power", 0), ("3^4*3^5", "3^9", "power", 0),
        ("-2(a-6)", "-2a+12", "expr expanded", 0), ("12-2a", "-2a+12", "expr expanded", 1), ("7x-3(x-2)", "4x+6", "expr expanded", 0), ("7x-3x+6", "4x+6", "expr expanded", 0), ("6 + 4x", "4x+6", "expr expanded", 1), ("(-2p)(7q)", "-14pq", "expr expanded", 0), ("-14qp", "-14pq", "expr expanded", 1), ("-2a-1", "-1-2a", "expr expanded", 1), ("5x−2x²", "-2x^2+5x", "expr expanded", 1), ("y=3x+2", "3x+2", "expr expanded", 1), ("7-1k", "7-k", "expr expanded", 1),
        ("{1,1,2,3,4}", "1, 2, 3, 4", "set", 1), ("1,2,3", "1, 2, 3, 4", "set", 0), ("{5}", "5", "set", 1), ("1,1,2", "1, 2", "list", 0), ("3.5!", "6", "", 0), ("(-1)!", "1", "", 0), ("4!", "24", "", 1),
        ("89 > 98 > 809", "89, 98, 809", "list", 0), ("89 < 98 < 809", "89, 98, 809", "list", 1), ("89, 98, 809", "89, 98, 809", "list", 1), ("7 × 10^5", "7*10^5", "sci", 1), ("7 x 10^5", "7*10^5", "sci", 1), ("70 × 10^4", "7*10^5", "sci", 0), ("2/9", "0.2222222222", "decimal", 0), ("3/4, 1/4", "0.75, 0.25", "list decimal", 0), ("0.75, 0.25", "0.75, 0.25", "list decimal", 1), (".1", "1|0", "any", 0), ("1.0", "1|0", "any", 1), ("0", "1|0", "any", 1), ("0.25", "1/4", "", 1), ("66.7%", "66.7", "decimal", 0), ("75%, 25%", "0.75, 0.25", "list decimal", 0), ("3÷4, 1÷4", "0.75, 0.25", "list decimal", 0), ("¾, ¼", "0.75, 0.25", "list decimal", 0), ("(0.75, 0.25)", "0.75, 0.25", "list decimal", 1), ("-.5, +2", "-0.5, 2", "list decimal", 1), ("36%", "0.36", "decimal", 0), (".36", "0.36", "decimal", 1), ("−0.5", "-0.5", "decimal", 1), ("1,102.5", "1102.5", "decimal", 1),
        ("46/60", "23/30", "fraction", 1), ("23/30", "23/30", "fraction", 1), ("-44/6", "-22/3", "fraction", 1), ("−22/3", "-22/3", "fraction", 1), ("1/2+1/4+1/8+1/16", "15/16", "fraction", 0), ("4*(3/4)^3", "27/16", "fraction", 0), ("1.6875", "27/16", "fraction", 0), ("1 11/16", "27/16", "fraction", 1), ("10%", "1/10", "fraction", 0), ("13.33333333", "40/3", "fraction", 0), ("¼", "1/4", "fraction", 1), ("1÷4", "1/4", "fraction", 1), ("62/10", "31/5", "fraction", 1), ("3 2/5", "17/5", "fraction single", 0), ("34/10", "17/5", "fraction single", 1), ("36/48", "3/4", "simplest", 0), ("¾", "3/4", "simplest", 1),
        ("20-2x-2y", "10-x-y", "expr scale", 1), ("g = 5-x/2-y/2", "10-x-y", "expr scale", 1), ("10-x-y", "10-x-y", "expr scale", 1), ("x+y-10", "10-x-y", "expr scale", 0), ("20-x-y", "10-x-y", "expr scale", 0), ("10-x-2y", "10-x-y", "expr scale", 0), ("0", "10-x-y", "expr scale", 0), ("20-2x-2y", "10-x-y", "expr", 0),
        ("1/sqrt(5)", "0.447", "", 1, "0.0006"), ("-2/sqrt(5)", "-0.894", "", 1, "0.0006"), ("9/4", "2.25", "", 1), ("0.222", "0.222", "decimal round3", 1, "0.0005"), (".222", "0.222", "decimal round3", 1, "0.0005"), ("0.2224", "0.222", "decimal round3", 0, "0.0005"), ("22.2%", "0.222", "decimal round3", 0, "0.0005")]:
    got_ = json.loads(subprocess.run(["node", "-e", "const A=require('./docs/assets/js/answer.js');console.log(JSON.stringify(A.check(...JSON.parse(process.argv[1]))))", json.dumps([typed_, want, k, *(tol_ or [""]), ""])], capture_output=True, text=True, check=True).stdout)
    if bool(got_["ok"]) != bool(ok_): bad("answer.js", f"{typed_} for {want} ({k}) should be {'accepted' if ok_ else 'refused'}")
for e in ex:   # a fraction may be demanded only if the question says so
    for p in e["parts"]:
        ask_ = e["q"] + " " + p.get("label", "")
        if "!simplest" in p["flags"] and "simplest" not in ask_: bad(e["id"], "demands the simplest form, but does not say so")
        if "!fraction" in p["flags"] and not re.search("[Ff]raction", ask_): bad(e["id"], "demands a fraction, but does not say so")
        if re.search("[Ff]raction", ask_) and re.fullmatch(r"-?\d+/\d+", p["answer"]) and not {"!simplest", "!fraction"} & set(p["flags"]) and p.get("label", "").strip() != "missing": bad(e["id"], "asks for a fraction, but does not check it (!fraction or !simplest)")
for e in ex:   # digits after the point, or a decimal number: at least one field must check it, and each field says so itself
    q_ = e["q"] + " ".join(p["label"] for p in e["parts"])
    if e["parts"] and re.search(r"(digits|one digit) after the point|as (a|an ordinary) decimal|as decimal", q_) and "type a root" not in q_ and not any("!decimal" in p["flags"] or "!mixed" in p["flags"] or "!simplest" in p["flags"] or "!fraction" in p["flags"] for p in e["parts"]): bad(e["id"], "asks for a decimal number, but no field checks it (!decimal)")
for e in ex:   # an exercise that says "simplify" or "expand" must check the form
    if re.match(r"\**(Simplify|Expand)\b", e["q"].strip()) and "$" in e["q"] and any(re.search("[a-z]", p["answer"]) and "!expanded" not in p["flags"] for p in e["parts"]): bad(e["id"], "asks for a short form, but does not check the form (!expanded)")
res = json.loads(subprocess.run(["node", "-e", js], input=json.dumps(ask), capture_output=True, text=True, check=True).stdout)
for q, good in zip(ask, res):
    if not good: bad(q[0], f"the page would {'refuse the right' if q[6] else 'accept or not read the wrong'} answer {q[1]}")

# ---------- the finished pages ----------
sims = set(re.findall(r"^SIMS\.(\w+)", "\n".join(read(f) for f in glob.glob("docs/assets/js/*.js")), re.M)); ids = {}
pages = [p for p in glob.glob("site/**/*.html", recursive=True) if not p.endswith("404.html")]
for p in pages: ids[os.path.normpath(p)] = re.findall(r'\sid="([^"]+)"', read(p))
for p in pages:
    h = read(p); n = os.path.relpath(p, "site"); m = h[h.index("<article"):h.index("</article>")] if "<article" in h else h
    for k, c in Counter(ids[os.path.normpath(p)]).items():
        if c > 1 and not k.startswith("__"): bad(n, f"the id {k} is used {c} times")
    for s in re.findall(r'data-sim="(\w+)"', m):
        if s not in sims: bad(n, f"no experiment called {s}")
    for i in re.findall(r"<img [^>]*>", m):
        if not re.search(r'alt="[^"]+"', i): bad(n, "a picture without a description")
    for u in re.findall(r'(?:href|src)="([^"]+)"', h):
        u = html.unescape(u)
        if re.match(r"(https?:|mailto:|data:|javascript:)", u): continue
        path, _, a = u.partition("#"); path = path.split("?")[0]
        f = os.path.normpath(os.path.join("site", path[len("/mathematics-for-machine-learning/"):]) if path.startswith("/") else os.path.join(os.path.dirname(p), path)) if path else os.path.normpath(p)
        if os.path.isdir(f): f = os.path.join(f, "index.html")
        if not os.path.exists(f): bad(n, f"broken link: {u}")
        elif a and f in ids and a not in ids[f] and not a.startswith("__"): bad(n, f"broken anchor: {u}")
    v = re.sub(r"<(script|style|annotation|code|textarea)\b.*?</\1>|<[^>]+>", " ", re.sub(r'<span class="katex-html".*?(?=</span></span></span>)', " ", m), flags=re.S); v = html.unescape(v)
    for x in re.finditer(r"\{\{|\}\}|\*\*|:::|MATHX|BLOCKX|\[\[|\]\]|^#+ |\bundefined\b|\bNaN\b|:=|\|\||(?<!\S)!(u|~)", v): bad(n, f"leftover mark: “{v[max(0,x.start()-25):x.end()+25].strip()}”")
if ERR:
    print("\n".join(ERR)); sys.exit(f"\n{len(ERR)} problems. The book is not published.")
print(f"All good: {len(pages)} pages, {len(seen)} lessons, {len(ex)} exercises, {len(ask)} answers tried, {SUMS} sums and {CLAIMS} other claims worked out again.")
