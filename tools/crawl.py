"""Opens every page in a real browser: phone width, JavaScript errors, all sliders and buttons, all exercises.
Usage: python tools/crawl.py http://localhost:8400/mathematics-for-machine-learning/ (needs Playwright; not part of publishing)"""
import glob, json, os, re, sys
from playwright.sync_api import sync_playwright
U = sys.argv[1]; ONLY = sys.argv[2] if len(sys.argv) > 2 else ""; ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); bad = []
ex = {e["id"]: e for e in json.load(open(f"{ROOT}/tools/answers.json", encoding="utf-8"))}
pages = sorted(os.path.relpath(os.path.dirname(p), f"{ROOT}/site") for p in glob.glob(f"{ROOT}/site/**/index.html", recursive=True))
if ONLY: pages = [q for q in pages if ONLY in q]
SIM = r"""() => { const bad=[]; const look=(s,w)=>{ const t=s.txt.textContent; if(/NaN|undefined|Infinity|span|class|object/.test(t)||/\$/.test(t.replace(/\$\d/g,''))) bad.push(w+': '+t.slice(0,120)); if(s.txt.querySelector('.katex-error')) bad.push(w+': formula error '+s.txt.querySelector('.katex-error').title);
 const H=s.svg.clientHeight,W=s.svg.clientWidth; s.svg.querySelectorAll('text:not([transform])').forEach(e=>{const b=e.getBBox(); if(b.width&&(b.x<-1||b.x+b.width>W+1||b.y<-2||b.y+b.height>H+4)) bad.push(w+': text outside: '+e.textContent+' '+[b.x|0,b.y|0,b.width|0].join(','))}); if(/NaN/.test(s.svg.innerHTML)) bad.push(w+': NaN in drawing')};
 document.querySelectorAll('.stage').forEach(el=>{const s=el._s,n=el.dataset.sim; if(!s){bad.push(n+': did not start');return} look(s,n+' start');
  const ins=[...el.querySelectorAll('input[type=range]')];
  ins.forEach(i=>{const v=i.value; for(const k of [0,.13,.37,.5,.74,1]){ i.value=+i.min+(+i.max-i.min)*k; i.oninput(); look(s,n+' '+JSON.stringify(s.v)); } i.value=v; i.oninput(); });
  for(let q=0;q<60;q++){ ins.forEach(i=>{i.value=+i.min+(+i.max-i.min)*Math.random(); i.oninput()}); look(s,n+' '+JSON.stringify(s.v)); }
  el.querySelectorAll('select').forEach(c=>{for(let k=0;k<c.options.length;k++){c.value=k;c.onchange();look(s,n+' choice '+k)}});
  for(let r=0;r<14;r++) el.querySelectorAll('.ctl button').forEach(b=>{if(!/again|Undo|out/.test(b.textContent)){b.onclick();look(s,n+' button '+b.textContent)}});
 }); return [...new Set(bad)].slice(0,12)}"""
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for w in (360, 1280):
        for dark in (False, True) if w == 360 else (False,):
            c = b.new_context(viewport={"width": w, "height": 800}, color_scheme="dark" if dark else "light"); p = c.new_page(); cur = [""]
            p.on("pageerror", lambda e: bad.append(f"{cur[0]}: {e}")); p.on("console", lambda m: m.type == "error" and "Failed to load" not in m.text and bad.append(f"{cur[0]}: {m.text}")); p.on("response", lambda r: r.status >= 400 and "api.github" not in r.url and bad.append(f"{cur[0]}: {r.status} {r.url}"))
            for q in pages:
                cur[0] = f"{q} at {w}"; p.goto(U + ("" if q == "." else q + "/")); p.wait_for_load_state("load")
                x = p.evaluate("document.documentElement.scrollWidth-innerWidth")
                if x > 0: bad.append(f"{cur[0]}: {x} pixels too wide")
                if dark: continue
                bad += [f"{cur[0]}: {m}" for m in p.evaluate(SIM)]
                for e in p.query_selector_all(".ex"):
                    r = ex[e.get_attribute("id")]
                    for i, a in zip(e.query_selector_all(".ins input"), r["parts"]): i.fill(a["answer"].split("|")[0])
                    if r["choices"]: e.query_selector_all(".opts input")[[k["ok"] for k in r["choices"]].index(True)].check()
                    if r["parts"] or r["choices"]:
                        e.evaluate("e=>e.querySelector('.go').onclick()")
                        if e.query_selector(".res").inner_text() != "Correct.": bad.append(f"{cur[0]}: exercise {r['id']} says {e.query_selector('.res').inner_text()}")
                if p.query_selector_all(".exam"):   # one score for the whole exam: empty, half empty, complete, changed
                    r = p.evaluate("""() => { const P=[...document.querySelectorAll('.exam')], X=P.map(b=>[...b.querySelectorAll('.ex')]), B=document.querySelectorAll('.exam .score button'), T=document.querySelector('.exam .score .res'), sum=a=>a.reduce((s,e)=>s+ +e.dataset.points,0);
                      const set=(e,on)=>{e.querySelectorAll('.ins input').forEach(i=>{i.value=on?i.dataset.a.split('|')[0]:'';});e.querySelectorAll('.opts input').forEach(i=>i.checked=on&&i.hasAttribute('data-ok'))}, run=f=>{X.forEach((x,k)=>x.forEach(e=>set(e,f(k))));B[0].click();return T.textContent};
                      const all=sum(X.flat()), a=sum(X[0]); const none=run(()=>false), half=run(k=>k===0), full=run(()=>true); const i=document.querySelector('.exam .ins input'); i.value='7777'; i.dispatchEvent(new Event('input',{bubbles:true}));
                      return {n:B.length, none, half, full, again:T.textContent, all, a, last:P[0].hasAttribute('data-last')}; }""")
                    good = r["n"] == 1 and f"0 of {r['all']} points (0%)" in r["none"] and f"{r['a']} of {r['all']} points ({100 * r['a'] // r['all']}%)" in r["half"] and "no answer yet" in r["half"] and "ready" not in r["half"] and f"{r['all']} of {r['all']} points (100%)" in r["full"] and ("finished the book" if r["last"] else "next chapter") in r["full"] and "again" in r["again"]
                    if not good: bad.append(f"{cur[0]}: the exam score is wrong: {r}")
                    print(cur[0], r["half"][:40], "|", r["full"][:80])
                for e in p.query_selector_all(".tell"):   # first your own words, then the points; all ticked = done
                    if p.query_selector(".score button"):   # in an exam the points stay closed until the exam is checked
                        if not e.evaluate("e=>{e.querySelector('textarea').value='x';e.querySelector('.cmp').onclick();const r=e.querySelector('.pts').hidden;e.querySelector('textarea').value='';return r}"): bad.append(f"{cur[0]}: the proof gives away an answer of the exam")
                        p.evaluate("document.querySelector('.score button').onclick()")
                    r = e.evaluate('''e=>{const b=e.querySelector('.cmp'),q=e.querySelector('.pts'),s=e.querySelector('.res');b.onclick();const a=q.hidden&&/first/.test(s.textContent);e.querySelector('textarea').value='x';b.onclick();const o=!q.hidden;const c=[...q.querySelectorAll('input')];c[0].checked=true;c[0].onchange();const h=/^1 of/.test(s.textContent);c.forEach(i=>{i.checked=true;i.onchange()});return a&&o&&h&&/understood/.test(s.textContent)}''')
                    if not r: bad.append(f"{cur[0]}: the question to explain yourself does not work")
                for e in p.query_selector_all(".example"): e.evaluate("e=>{const n=e.querySelector('.next');for(let k=0;k<20&&n.textContent!=='Start again';k++)n.onclick()}")
                if p.query_selector_all(".example .an[hidden]"): bad.append(f"{cur[0]}: an example never shows its answer")
    b.close()
print("\n".join(dict.fromkeys(bad)) or "", f"\n{len(pages)} pages opened, {len(set(bad))} problems"); sys.exit(bool(bad))
