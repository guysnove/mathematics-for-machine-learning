"""Turns the lesson files into pages. The marks used in the lessons are explained in README.md."""
import glob, html, json, os, re, subprocess
import markdown, yaml

ROOT = os.path.dirname(os.path.abspath(__file__))
DOCS = os.path.join(ROOT, "docs")
TOK = {}          # token -> (tex, display)
OUT = {}          # (tex, display) -> html
CH = yaml.safe_load(open(f"{ROOT}/data/chapters.yml", encoding="utf-8"))
SIMSEEN = {}
ANSWERS = []      # every exercise, for tools/check.py


def front(path):
    t = open(path, encoding="utf-8").read()
    m = re.match(r"---\n(.*?)\n---\n", t, re.S)
    return (yaml.safe_load(m[1]) if m else {}), t[m.end():] if m else t


def lessons():
    """All lessons in order: chapter number, lesson number, file, front matter."""
    r = []
    for c in CH:
        fs = sorted(glob.glob(f"{DOCS}/chapters/ch{c['n']:02d}/[0-9]*.md"), key=lambda p: int(re.match(r"\d+", os.path.basename(p))[0]))
        for f in fs:
            meta, _ = front(f)
            r.append(dict(ch=c["n"], n=int(re.match(r"\d+", os.path.basename(f))[0]), src=os.path.relpath(f, DOCS), **meta))
    return r


LESSONS = lessons()
BY = {f"{l['ch']}.{l['n']}": l for l in LESSONS}


def on_config(config):
    nav = [{"Home": "index.md"}]
    book = []
    for c in CH:
        ls = [l for l in LESSONS if l["ch"] == c["n"]]
        if not ls: continue
        book.append({f"{c['n']}. {c['title']}": [f"chapters/ch{c['n']:02d}/index.md"] + [{f"{l['ch']}.{l['n']} {l['title']}": l["src"]} for l in ls]})
    nav += [{"The book": book}, {"Learning graph": "learning-graph.md"}, {"Experiments": "experiments.md"}, {"Words": "words.md"}, {"Read next": "next.md"}, {"About": "about.md"}]
    config["nav"] = nav
    TOK.clear(); ANSWERS.clear(); SIMSEEN.clear()
    return config


# ---------- formulas ----------
def tok(tex, display):
    k = f"MATHX{len(TOK):05d}X"
    TOK[k] = (tex.strip().replace("\u0001", r"\$"), display)
    return k


def take_math(t):
    t = t.replace(r"\$", "\u0001")
    t = re.sub(r"\$\$(.+?)\$\$", lambda m: tok(m[1], True), t, flags=re.S)
    t = re.sub(r"\$([^$\n]+?)\$", lambda m: tok(m[1], False), t)
    if "$" in t:
        raise SystemExit("A formula is not closed near: " + t[max(0, t.index("$") - 60):t.index("$") + 60])
    return t.replace("\u0001", "&#36;")


def render(keys):
    todo = [v for v in {TOK[k] for k in keys} if v not in OUT]
    if not todo: return
    r = subprocess.run(["node", f"{ROOT}/tools/tex.js"], input=json.dumps(todo), capture_output=True, text=True)
    if r.returncode: raise SystemExit("A formula can't be read: " + r.stderr[-900:])
    OUT.update(zip(todo, json.loads(r.stdout)))


def put_math(h):
    keys = re.findall(r"MATHX\d{5}X", h)
    render(keys)
    return re.sub(r"MATHX\d{5}X", lambda m: OUT[TOK[m[0]]], h)


# ---------- blocks ----------
def md(t):
    return markdown.markdown(t.strip(), extensions=["tables", "attr_list", "smarty"])


def line(t):
    h = md(t)
    return h[3:-4] if h.startswith("<p>") and h.count("<p>") == 1 else h


def esc(t): return html.escape(t, quote=True)


def fields(body):
    """Q:/A:/H:/S:/W:/P: lines; a line without a mark belongs to the one before."""
    out = []
    for l in body.strip("\n").split("\n"):
        m = re.match(r"([QAHSWPT]): ?(.*)", l)
        if m: out.append([m[1], m[2]])
        elif out: out[-1][1] += "\n" + l
    return out


def exercise(fs, pid, exam=False, own=False):
    q = [v for k, v in fs if k == "Q"][0]
    a = [v.strip() for k, v in fs if k == "A"]
    hint = [v for k, v in fs if k == "H"]; steps = [v for k, v in fs if k == "S"]; wrong = [v for k, v in fs if k == "W"]; pts = [v for k, v in fs if k == "P"]
    rec = dict(id=pid, q=q, parts=[], choices=[], steps=len(steps), hint=len(hint), wrong=[], own=own)
    h = [f'<div class="ex" id="{pid}"' + (f' data-points="{pts[0]}"' if pts else "") + '>', f'<div class="q">{md(take_math(q))}</div>']
    if a and re.match(r"\[[x ]\]", a[0]):
        h.append('<div class="opts" role="radiogroup">')
        for i, o in enumerate(a):
            m = re.match(r"\[([x ])\] (.*?)(?: :: (.*))?$", o, re.S)
            rec["choices"].append(dict(ok=m[1] == "x", text=m[2], why=m[3] or ""))
            h.append(f'<label><input type="radio" name="{pid}"{" data-ok" if m[1] == "x" else ""}><span>{line(take_math(m[2]))}</span></label><p class="fb" hidden>{line(take_math(m[3] or ""))}</p>')
        h.append("</div>")
    elif a:
        h.append('<div class="ins">')
        for o in a:
            lab, rest = (o.split("||", 1) + [None])[:2] if "||" in o else ("", o)
            m = re.match(r"\s*(.*?)\s*(?::=\s*(.*?))?\s*((?:!\S+\s*)*)$", rest, re.S)
            flags = m[3].split()
            unit = next((f[2:].replace("_", " ") for f in flags if f.startswith("!u")), "")
            tol = next((f[2:] for f in flags if f.startswith("!~")), "")
            kind = " ".join(f[1:] for f in flags if not f.startswith(("!u", "!~")))
            rec["parts"].append(dict(label=lab, answer=m[1], check=m[2], flags=flags))
            label = line(take_math(lab.strip())) if lab.strip() else ""
            h.append(f'<label class="in">{f"<span>{label}</span>" if label else ""}<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="text" data-a="{esc(m[1])}" data-k="{esc(kind)}" data-tol="{esc(tol)}"{"" if label else " aria-label=\"Your answer\""}>{f"<i>{esc(unit)}</i>" if unit else ""}</label>')
        for w in wrong:
            m = re.match(r"(.*?) :: (.*)$", w, re.S); rec["wrong"].append(m[1])
            h.append(f'<p class="trap" data-w="{esc(m[1])}" hidden>{line(take_math(m[2]))}</p>')
        h.append("</div>")
    btn = "" if not a else '<button type="button" class="go">Check</button>'
    if hint and not exam: btn += '<button type="button" class="alt hint">Hint</button>'
    if steps: btn += f'<button type="button" class="alt sol">{"Show the solution" if a else "Compare with an answer"}</button>'
    h.append(f'<div class="btns">{btn}</div><p class="res" role="status"></p>')
    if hint and not exam: h.append(f'<div class="h" hidden>{md(take_math(hint[0]))}</div>')
    if steps: h.append('<ol class="s" hidden>' + "".join(f"<li>{line(take_math(s))}</li>" for s in steps) + "</ol>")
    ANSWERS.append(rec)
    return "".join(h) + "</div>"


OWN = "This problem is new. No example above shows how to solve it, and there is no hint. Take your time, and use paper."
LEVELS = ["Easy", "Medium", "Challenging"]


def block(kind, arg, body, key, count, level=""):
    if kind == "practice" or kind == "exam":
        parts = [p for p in re.split(r"\n(?=Q: )", "\n" + body.strip("\n")) if p.strip()]
        r = []
        for p in parts:
            count[0] += 1; r.append(exercise(fields(p), f"{key}-{count[0]}", kind == "exam"))
        last = " data-last" if kind == "exam" and key.split("-")[0] == str(len(CH)) else ""
        return f'<div class="{kind}"{last}>' + "".join(r) + "</div>"
    if kind == "ask":
        count[0] += 1
        return f'<div class="ask"><p class="tag">Try it</p>{exercise(fields(body), f"{key}-{count[0]}")}</div>'
    if kind == "example":
        fs = fields(body)
        p = [v for k, v in fs if k == "Q"][0]; st = [v for k, v in fs if k == "S"]; an = [v for k, v in fs if k == "A"][0]
        return (f'<div class="example"><p class="tag">{level}</p><h4>{line(take_math(arg))}</h4>{md(take_math(p))}<ol class="s">' + "".join(f"<li hidden>{line(take_math(s))}</li>" for s in st)
                + f'</ol><p class="an" hidden><b>Answer:</b> {line(take_math(an))}</p><div class="btns"><button type="button" class="next">First step</button><button type="button" class="alt all">Show all</button></div></div>')
    if kind == "own":
        count[0] += 1
        return f'<div class="own"><p>{OWN}</p>{exercise(fields(body), f"{key}-{count[0]}", own=True)}</div>'
    if kind == "tell":
        fs = fields(body); q = [v for k, v in fs if k == "Q"][0]; st = [v for k, v in fs if k == "S"]
        pts = "".join(f'<label><input type="checkbox"><span>{line(take_math(s))}</span></label>' for s in st)
        return (f'<div class="tell"><div class="q">{md(take_math(q))}</div><textarea rows="4" aria-label="Your explanation" placeholder="Write two or three sentences, as if you explain it to a friend."></textarea>'
                f'<div class="btns"><button type="button" class="cmp">Compare</button></div><div class="pts" hidden><p><b>A good explanation says this.</b> Tick what you also said.</p>{pts}</div><p class="res" role="status"></p></div>')
    if kind == "why":
        return f'<div class="why"><h4>{"W" + line(take_math(arg))[1:] if arg.startswith("why ") else "Why it works: " + line(take_math(arg))}</h4>{md(take_math(body))}</div>'
    if kind == "mistakes":
        r = "".join(f'<div><p class="no">{line(take_math(a))}</p><p class="yes">{line(take_math(b))}</p></div>' for a, b in (l.split(" => ") for l in body.strip().split("\n")))
        return f'<div class="mistakes">{r}</div>'
    if kind in ("rule", "note"):
        return f'<div class="{kind}">{f"<h4>{line(take_math(arg))}</h4>" if arg else ""}{md(take_math(body))}</div>'
    if kind == "sim":
        name, _, opt = arg.partition(" ")
        title, _, text = body.strip().partition("\n")
        json.loads(opt or "{}")
        SIMSEEN[key + name] = SIMSEEN.get(key + name, 0) + 1
        num = "" if SIMSEEN[key + name] == 1 else f"-{SIMSEEN[key + name]}"
        return f'<div class="sim" id="sim-{name}{num}"><p class="tag">Experiment</p><h3>{line(take_math(title))}</h3>{md(take_math(text))}<div class="stage" data-sim="{name}" data-opt="{esc(opt or "{}")}"></div></div>'
    if kind == "fig":
        name, _, opt = arg.partition(" ")
        json.loads(opt or "{}")
        cap = f"<figcaption>{line(take_math(body))}</figcaption>" if body.strip() else ""
        return f'<figure class="fig"><div class="stage" data-sim="{name}" data-opt="{esc(opt or "{}")}"></div>{cap}</figure>'
    raise SystemExit("Unknown block: " + kind)


def refs(t, depth):
    def one(m):
        k = m[1]
        c, n = k.split(".")
        if k in BY: return f"[Lesson {k}]({'../' * depth}chapters/{os.path.basename(os.path.dirname(BY[k]['src']))}/{os.path.basename(BY[k]['src'])})"
        if int(c) <= len(CH) and int(n) <= CH[int(c) - 1]["lessons"]: return f"Lesson {k}"
        raise SystemExit(f"There is no lesson {k}")
    return re.sub(r"\[\[(\d+\.\d+)\]\]", one, t)


def on_page_markdown(t, page, config, files):
    src = page.file.src_path.replace("\\", "/")
    m = re.match(r"chapters/ch(\d+)/(\d+)-", src)
    c = re.match(r"chapters/ch(\d+)/index.md", src)
    key = f"{int(m[1])}-{m[2]}" if m else "p"
    t = re.sub(r"^%% .*\n", "", t, flags=re.M)   # second calculations, only for tools/check.py
    t = refs(t, src.count("/"))
    keep = {}
    count = [0]
    nex = len(re.findall(r"^::: example ", t, re.M)); cur = [0]

    def do(mm):
        k = f"BLOCKX{len(keep):03d}X"
        level = ""
        if mm[1] == "example":
            cur[0] += 1; level = LEVELS[0 if cur[0] == 1 else 2 if cur[0] == nex else 1]
        keep[k] = block(mm[1], (mm[2] or "").strip(), mm[3], key, count, level)
        return f"\n\n{k}\n\n"
    t = re.sub(r"^::: (\w+)(?: ([^\n]*))?\n(.*?)^:::[ ]*$", do, t, flags=re.S | re.M)
    if ":::" in t: raise SystemExit(f"{src}: a block is not closed")
    t = take_math(t)
    page._keep = keep
    if m:
        l = BY[f"{int(m[1])}.{int(m[2])}"]
        n = "".join(f'<li><a href="../../{BY[str(x)]["src"][9:-3]}/">{x} {BY[str(x)]["title"]}</a><br>{line(take_math(BY[str(x)]["idea"]))}</li>' for x in l.get("needs", []))
        n = "" if l.get("exam") else f'<div class="need"><p class="tag">What you need first</p>' + (f"<ul>{n}</ul>" if n else "<p>Counting, and adding and taking away small numbers. Nothing else.</p>") + "</div>"
        t = (f'<p class="where"><a href="../">Chapter {l["ch"]}: {CH[l["ch"] - 1]["title"]}</a></p>\n\n# {l["ch"]}.{l["n"]} {l["title"]}\n\n' + (f"{n}\n\n" if n else "") + t
             + f'\n\n<div class="finish"><label><input type="checkbox" data-lesson="{key}"> I have finished this lesson</label></div>\n')
        page.title = page.title or l["title"]
    if c:
        ls = [l for l in LESSONS if l["ch"] == int(c[1])]
        t = t.replace("{{lessons}}", '<ol class="lessons">' + "".join(f'<li data-l="{l["ch"]}-{l["n"]}"><a href="{os.path.basename(l["src"])[:-3]}/"><b>{l["ch"]}.{l["n"]}</b> {l["title"]}</a><span>{line(take_math(l["idea"]))}</span></li>' for l in ls) + "</ol>")
    if "{{contents}}" in t:
        h = ""
        for x in CH:
            ls = [l for l in LESSONS if l["ch"] == x["n"]]
            head = f'<a href="chapters/ch{x["n"]:02d}/">{x["title"]}</a>' if ls else x["title"]
            h += f'<li><h3>{head}</h3><p>{x["about"]}</p><p class="small">{x["lessons"]} lessons{"" if ls else ", coming later"}</p></li>'
        t = t.replace("{{contents}}", f'<ol class="toc6">{h}</ol>')
    if "{{words}}" in t:
        ws = sorted(((w, d, l) for l in LESSONS for w, d in (l.get("terms") or {}).items()), key=lambda x: x[0].lower())
        t = t.replace("{{words}}", '<dl class="words">' + "".join(f'<div id="{re.sub(r"[^a-z0-9]+", "-", w.lower()).strip("-")}"><dt>{w}</dt><dd>{line(take_math(d))} <a href="../{l["src"][:-3]}/">Lesson {l["ch"]}.{l["n"]}</a></dd></div>' for w, d, l in ws) + "</dl>")
    if "{{sims}}" in t:
        h = ""
        for x in CH:
            items = ""
            for l in (l for l in LESSONS if l["ch"] == x["n"]):
                n = {}
                for q in re.finditer(r"^::: sim (\w+)[^\n]*\n([^\n]+)", open(os.path.join(DOCS, l["src"]), encoding="utf-8").read(), re.M):
                    n[q[1]] = n.get(q[1], 0) + 1
                    items += f'<li><a href="../{l["src"][:-3]}/#sim-{q[1]}{"" if n[q[1]] == 1 else "-" + str(n[q[1]])}">{line(take_math(q[2]))}</a> <span>{l["ch"]}.{l["n"]} {l["title"]}</span></li>'
            if items: h += f'<h2 id="chapter-{x["n"]}">{x["title"]}</h2><ul class="simlist">{items}</ul>'
        t = t.replace("{{sims}}", h)
    if "{{graph}}" in t:
        g = [dict(id=k, t=l["title"], i=line(l["idea"]) if "$" not in l["idea"] else re.sub(r"[$\\{}]", "", l["idea"]), n=l.get("needs", []), u="../" + l["src"][:-3] + "/") for k, l in BY.items()]
        t = t.replace("{{graph}}", f'<div id="graph" data-g="{esc(json.dumps(g, ensure_ascii=False))}"></div>')
    return t


def on_page_content(h, page, config, files):
    for k, v in getattr(page, "_keep", {}).items():
        assert h.count(k) == 1, (page.file.src_path, k)
        up = "" if page.file.src_path.endswith("index.md") else "../"
        v = re.sub(r'href="(?!http)([^"]+)\.md"', lambda q: f'href="{up}{q[1]}/"', v)
        h = h.replace(f"<p>{k}</p>", v).replace(k, v)
    h = put_math(h)
    return f'<div class="page{" mid" if page.file.src_path in ("index.md", "about.md") else ""}">{h}</div>'


# Lessons that got a new number when others were added before them: the old address leads to the new one.
MOVED = {"ch05": {"16-positive-definite": 17, "17-svd": 18, "18-pca": 19, "19-qr-pseudoinverse": 20, "20-matrix-calculus": 21, "21-tensors": 22, "22-review": 23, "23-exam": 24},
         "ch06": {"07-stochastic": 8, "08-adam": 9, "09-lagrange": 10, "10-regularization": 12, "11-review": 13, "12-exam": 14}}


def on_post_build(config):
    for c, m in MOVED.items():
        for old, n in m.items():
            new = f"{n:02d}{old[2:]}"
            assert os.path.exists(f"{config['site_dir']}/chapters/{c}/{new}/index.html"), new
            os.makedirs(f"{config['site_dir']}/chapters/{c}/{old}", exist_ok=True)
            open(f"{config['site_dir']}/chapters/{c}/{old}/index.html", "w", encoding="utf-8").write(f'<!doctype html><html lang="en"><meta charset="utf-8"><title>This lesson has moved</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=../{new}/"><p>This lesson has moved: <a href="../{new}/">go to the lesson</a></p></html>')
    json.dump(ANSWERS, open(f"{ROOT}/tools/answers.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
