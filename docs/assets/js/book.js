/* Exercises, step-by-step examples, progress, the word list and the learning graph. */
(function () {
  const $$ = (q, e) => [...(e || document).querySelectorAll(q)], $ = (q, e) => (e || document).querySelector(q);
  const KEY = "mml-done";
  const load = () => { try { return move(JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return {}; } };
  // Lessons were added in the middle of Chapters 5 and 6. Move old ticks to the new numbers, once.
  const move = d => { if (d.v || !Object.keys(d).length) return d; const r = { v: 2 }; for (const k in d) { let [c, n] = k.split("-").map(Number); if (c === 5 && n > 15) n++; if (c === 6 && n > 6) n += n > 9 ? 2 : 1; r[c + "-" + n] = 1; } return r; };
  const save = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { } };
  const say = (ex, t, ok) => { const r = $(".res", ex); r.textContent = t; r.className = "res " + (ok ? "ok" : "no"); };

  function check(ex) {
    const inputs = $$(".ins input", ex);
    $$(".trap", ex).forEach(t => t.hidden = true);
    if (inputs.length) {
      let good = 0, note = "", msg = "", near = false, empty = 0;
      inputs.forEach(i => {
        const unit = i.nextElementSibling ? i.nextElementSibling.textContent : "";
        const r = Answer.check(i.value, i.dataset.a, i.dataset.k, i.dataset.tol, unit);
        i.className = r.ok ? "ok" : r.empty ? "" : "no"; i.setAttribute("aria-invalid", !r.ok);
        if (r.ok) { good++; note = note || r.note || ""; } else { if (r.empty) empty++; else msg = msg || r.msg; near = near || r.near; }
        if (!r.ok && !r.empty) $$(".trap", ex).forEach(t => { if (/list|set/.test(i.dataset.k) ? Answer.check(i.value, t.dataset.w, i.dataset.k.replace("decimal", ""), i.dataset.tol).ok : Answer.same(Answer.value(i.value), Answer.value(t.dataset.w))) { t.hidden = false; msg = " "; } });
      });
      const all = good === inputs.length;
      if (all) say(ex, ("Correct. " + note).trim(), true);
      else if (empty === inputs.length) say(ex, "Type an answer first.", false);
      else say(ex, inputs.length > 1 ? `${good} of ${inputs.length} correct. ${msg.trim()}` : near ? msg : ("Not yet. " + msg.trim()).trim(), false);
      return all;
    }
    const pick = $(".opts input:checked", ex);
    if (!pick) { say(ex, "Choose an answer first.", false); return false; }
    $$(".opts label", ex).forEach(l => { l.className = ""; l.nextElementSibling.hidden = true; });
    const l = pick.closest("label"), ok = pick.hasAttribute("data-ok");
    l.className = ok ? "ok" : "no"; l.nextElementSibling.hidden = false;
    say(ex, ok ? "Correct." : "Not this one. Read why, then try again.", ok);
    return ok;
  }

  $$(".ex").forEach(ex => {
    const go = $(".go", ex), hint = $(".hint", ex), sol = $(".sol", ex);
    if (go) go.onclick = () => check(ex);
    $$(".ins input", ex).forEach(i => i.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); if (!go || !go.hidden) check(ex); } }));
    if (hint) hint.onclick = () => { const h = $(".h", ex); h.hidden = !h.hidden; hint.textContent = h.hidden ? "Hint" : "Hide the hint"; };
    if (sol) { const first = sol.textContent; sol.onclick = () => { const s = $("ol.s", ex); s.hidden = !s.hidden; sol.textContent = s.hidden ? first : "Hide the solution"; }; }
  });

  // One score for the whole exam: all parts together, one button after the last part.
  const parts = $$(".exam"); let graded = false;
  if (parts.length) {
    const exs = parts.flatMap(b => $$(".ex", b)), total = exs.reduce((n, e) => n + +e.dataset.points, 0); let checked = false;
    exs.forEach(e => { $(".q", e).dataset.p = e.dataset.points; $(".go", e).hidden = true; $(".sol", e).hidden = true; });
    const end = document.createElement("div"); end.className = "score"; end.innerHTML = '<div class="btns"><button type="button">Check the whole exam</button></div><p class="res" role="status"></p>'; parts[parts.length - 1].append(end);
    const filled = e => $$(".ins input", e).some(i => i.value.trim()) || !!$(".opts input:checked", e);
    $("button", end).onclick = () => {
      let got = 0; const open = exs.filter(e => !filled(e)).length;
      exs.forEach(e => {
        const n = $$(".ins input", e).length, all = check(e), ok = $$(".ins input.ok", e).length;
        got += all ? +e.dataset.points : n ? Math.floor(+e.dataset.points * ok / n) : 0;
        $(".go", e).hidden = false; $(".sol", e).hidden = false;
      });
      checked = graded = true;
      const p = Math.floor(100 * got / total), last = parts[0].hasAttribute("data-last");
      say(end, `You have ${got} of ${total} points (${p}%). ` + (open ? `${open} of ${exs.length} questions have no answer yet. ` : "")
        + (p >= 80 ? last ? "You have finished the book. Well done!" : "You are ready for the next chapter." : p >= 60 ? "Good. Go back to the lessons of the questions you missed, then try those questions again." : "Do the review lesson again, and the practice of the lessons you missed. Then come back."), p >= 60);
    };
    exs.forEach(e => e.addEventListener("input", () => { if (checked) say(end, "You changed an answer. Press “Check the whole exam” again to see your new score.", false); }));
  }

  $$(".tell").forEach(x => {
    const box = $("textarea", x), pts = $(".pts", x), go = $(".cmp", x), all = $$("input", pts); let asked = false;
    go.onclick = () => {
      if (parts.length && !graded) { say(x, "First press “Check the whole exam” above. The answer here would give away a question.", false); return; }
      if (pts.hidden && !box.value.trim() && !asked) { asked = true; say(x, "Write your own explanation first. If you said it out loud, press Compare again.", false); box.focus(); return; }
      pts.hidden = !pts.hidden; go.textContent = pts.hidden ? "Compare" : "Hide the answer"; say(x, "", true);
    };
    all.forEach(c => c.onchange = () => { const n = all.filter(c => c.checked).length; say(x, n === all.length ? "Good. If you really said all of this in your own words, you have understood it. One more test: invent your own example, and explain it to somebody." : `${n} of ${all.length}. Read the missing part of the lesson again. Then explain it once more, without looking.`, n === all.length); });
  });

  $$(".example").forEach(x => {
    const steps = $$("ol.s > li", x), an = $(".an", x), nx = $(".next", x), all = $(".all", x); let k = 0;
    const show = n => { steps.forEach((s, i) => s.hidden = i >= n); an.hidden = n <= steps.length; k = n; nx.textContent = n > steps.length ? "Start again" : n === steps.length ? "Show the answer" : n ? "Next step" : "First step"; all.hidden = n > steps.length; };
    nx.onclick = () => show(k > steps.length ? 0 : k + 1); all.onclick = () => show(steps.length + 1);
  });

  const done = load(); if (done.v) save(done);
  $$("[data-lesson]").forEach(c => { c.checked = !!done[c.dataset.lesson]; c.onchange = () => { const d = load(); d.v = 2; if (c.checked) d[c.dataset.lesson] = 1; else delete d[c.dataset.lesson]; save(d); }; });
  $$("[data-l]").forEach(l => l.classList.toggle("done", !!done[l.dataset.l]));

  const find = $("#find-word");
  if (find) find.oninput = () => { const q = find.value.toLowerCase(); $$(".words > div").forEach(d => d.hidden = !d.textContent.toLowerCase().includes(q)); };

  const g = $("#graph");
  if (g) {
    const L = JSON.parse(g.dataset.g), by = Object.fromEntries(L.map(l => [l.id, l]));
    const depth = {}; const dep = id => depth[id] ?? (depth[id] = by[id].n.length ? 1 + Math.max(...by[id].n.map(dep)) : 0); L.forEach(l => dep(l.id));
    const above = (id, s = new Set()) => { by[id].n.forEach(n => { if (!s.has(n)) { s.add(n); above(n, s); } }); return s; };
    const info = document.createElement("div"); info.className = "info"; info.setAttribute("role", "status"); info.innerHTML = "<p>Choose a lesson.</p>"; g.append(info);
    const btn = {};
    for (let d = 0; d <= Math.max(...Object.values(depth)); d++) {
      const r = document.createElement("div"); r.className = "row";
      L.filter(l => depth[l.id] === d).forEach(l => { const b = document.createElement("button"); b.type = "button"; b.textContent = l.id + " " + l.t; btn[l.id] = b; b.onclick = () => pick(l.id); r.append(b); });
      g.append(r);
    }
    const names = a => a.length ? a.map(i => `<a href="${by[i].u}">${i} ${by[i].t}</a>`).join(", ") : "nothing";
    const pick = id => {
      const pre = above(id), post = L.filter(l => above(l.id).has(id)).map(l => l.id);
      g.classList.add("pick");
      for (const k in btn) btn[k].className = k === id ? "on" : pre.has(k) ? "pre" : post.includes(k) ? "post" : "";
      const l = by[id];
      info.innerHTML = `<p><a href="${l.u}"><b>${id} ${l.t}</b></a></p><p>${l.i}</p><p>Read first: ${names(l.n)}.</p><p>Opens the way to: ${names(L.filter(x => x.n.includes(id)).map(x => x.id))}.</p>`;
    };
  }
})();
