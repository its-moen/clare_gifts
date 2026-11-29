/* Gift search with LLM-style suggestions, no network needed.
   It reads what you type (gift type, occasion, recipient, colour; words from data/search.js), scores the products,
   explains what it understood, suggests matches and ways to refine, and falls back to "ask us for a custom gift".
   Search.html({ id, placeholder, mode }) + Search.init(id, { mode, onQuery }). mode: "navigate" (to shop.html?q=) or "inline". */
CG.Search = {
  STOP: new Set("a an the for of to and or with in on my our me some something someone gift gifts present want need looking find get give i is it".split(" ")),
  norm: s => (s || "").toLowerCase().replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim(),

  parse(q) {
    const toks = this.norm(q).split(" ").filter(t => t && !this.STOP.has(t));
    const hit = { type: new Set(), occasion: new Set(), recipient: new Set(), color: new Set() };
    toks.forEach(t => CG.search.vocab.forEach(v => { if (v.words.some(w => w === t || (t.length >= 4 && (w.startsWith(t) || t.startsWith(w))))) hit[v.kind].add(v.key); }));
    return { toks, hit };
  },
  score(p, { toks, hit }) {
    const hay = this.norm([p.title, p.desc, p.cat, p.type, p.occasions.join(" "), p.colors.join(" "), p.for.join(" ")].join(" "));
    let s = 0;
    toks.forEach(t => { if (t.length >= 3 && hay.includes(t)) s += 1; });
    if (hit.type.has(p.type)) s += 4;
    if (p.occasions.some(o => hit.occasion.has(o))) s += 3;
    if (p.colors.some(c => hit.color.has(c))) s += 2;
    if (p.for.some(f => hit.recipient.has(f))) s += 2;
    return s;
  },
  rank(q) {
    const parsed = this.parse(q);
    const all = CG.shop.products.map(p => ({ p, s: this.score(p, parsed) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s);
    const top = all.length ? all[0].s : 0;
    return all.filter(x => x.s >= Math.max(1, top * 0.5));
  },
  /* A plain-English reading of the query, e.g. "a Balloon for a Birthday, for her". */
  describe(h) {
    const part = k => [...h[k]];
    const t = part("type"), o = part("occasion"), r = part("recipient"), c = part("color");
    if (!t.length && !o.length && !r.length && !c.length) return "";
    return [c.join(" or "), t.length ? t.join(" or ").toLowerCase() : "gift", o.length ? `for ${o.join(" or ")}` : "", r.length ? `for ${r.join(" or ")}` : ""].filter(Boolean).join(" ");
  },
  refine(parsed) {
    const out = [], v = k => CG.search.vocab.filter(x => x.kind === k);
    if (!parsed.hit.type.size) out.push(...v("type").slice(0, 3).map(x => [x.key.toLowerCase(), x.key]));
    if (!parsed.hit.occasion.size) out.push(...v("occasion").slice(0, 3).map(x => [x.key.toLowerCase(), x.key]));
    if (!parsed.hit.color.size) out.push(["red", "red"], ["purple", "purple"], ["white", "white"]);
    if (!parsed.hit.recipient.size) out.push(["for her", "for her"], ["for him", "for him"]);
    return out.slice(0, 8);
  },

  html({ id, placeholder = "Search gifts", mode = "navigate" }) {
    return `<form class="search" id="${id}" role="search" autocomplete="off" data-mode="${mode}">
      <div class="search__box">${CG.Icon("search")}
        <input id="${id}-input" type="search" role="combobox" aria-expanded="false" aria-controls="${id}-panel" aria-autocomplete="list" aria-label="Search gifts" placeholder="${placeholder}" enterkeyhint="search">
        <button class="search__go" type="submit" aria-label="Search">${CG.Icon("arrow")}</button></div>
      <div class="search__panel" id="${id}-panel" role="listbox" hidden></div></form>`;
  },

  init(id, { onQuery } = {}) {
    const form = CG.$(id); if (!form) return {};
    const input = CG.$(`${id}-input`), panel = CG.$(`${id}-panel`), mode = form.dataset.mode;
    let items = [], sel = -1, typing;
    const go = q => { q = q.trim(); if (mode === "navigate") location.href = `${CG.site.pages.shop}${q ? `?q=${encodeURIComponent(q)}` : ""}`; else { onQuery && onQuery(q); close(); } };
    const close = () => { panel.hidden = true; input.setAttribute("aria-expanded", "false"); sel = -1; };
    const open = () => { panel.hidden = false; input.setAttribute("aria-expanded", "true"); };

    const build = q => {
      const parsed = this.parse(q), ranked = q ? this.rank(q) : [];
      let h = "";
      if (!q.trim()) {
        h += `<div class="search__label">Popular searches</div>${CG.each(CG.search.popular, s => `<button type="button" class="search__item" role="option" data-q="${s.q}"><span class="search__spark">\u2726</span><span><b>${s.label}</b></span></button>`)}
              <div class="search__label">Or tell us the moment</div><div class="search__refine">${CG.each(["birthday","anniversary","graduation","mother's day"], t => `<button type="button" data-add="${t}">${t}</button>`)}</div>`;
      } else {
        const read = this.describe(parsed.hit);
        h += `<button type="button" class="search__item" role="option" data-q="${q.replace(/"/g, "&quot;")}"><span class="search__spark">\u2726</span><span><b>${ranked.length ? `Show ${ranked.length} match${ranked.length > 1 ? "es" : ""}` : "Search the shop"} for \u201c${q.replace(/</g, "&lt;")}\u201d</b>${read ? `<small>Looks like: ${read}</small>` : ""}</span></button>`;
        h += CG.each(ranked.slice(0, 3), ({ p }) => `<button type="button" class="search__item" role="option" data-q="${p.title}"><img src="${CG.img(p.img)}" alt=""><span><b>${p.title}</b><small>${p.cat} \u00b7 ${CG.shop.fmt(p.price)}</small></span></button>`);
        const ref = this.refine(parsed);
        if (ref.length) h += `<div class="search__label">Narrow it down</div><div class="search__refine">${CG.each(ref, ([w, t]) => `<button type="button" data-add="${w}">${t}</button>`)}</div>`;
        if (!ranked.length) h += `<a class="search__item" role="option" href="${CG.site.pages.contact}?gift=${encodeURIComponent(q)}#form"><span class="search__spark">\u270E</span><span><b>Not finding it? Ask us for \u201c${q.replace(/</g, "&lt;")}\u201d</b><small>We design custom gifts</small></span></a>`;
      }
      panel.innerHTML = h;
      items = CG.qa('[role="option"]', panel); sel = -1;
    };
    const mark = n => { items.forEach((el, i) => el.setAttribute("aria-selected", String(i === n))); if (items[n]) items[n].scrollIntoView({ block: "nearest" }); };

    input.addEventListener("input", () => { build(input.value); open(); });
    input.addEventListener("focus", () => { build(input.value); open(); });
    input.addEventListener("keydown", e => {
      if (e.key === "ArrowDown") { e.preventDefault(); if (panel.hidden) { build(input.value); open(); } sel = Math.min(items.length - 1, sel + 1); mark(sel); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(0, sel - 1); mark(sel); }
      else if (e.key === "Escape") close();
      else if (e.key === "Enter" && sel >= 0) { e.preventDefault(); items[sel].click(); }
    });
    panel.addEventListener("mousedown", e => e.preventDefault());
    panel.addEventListener("click", e => {
      const add = e.target.closest("[data-add]"), pick = e.target.closest("[data-q]");
      if (add) { input.value = (input.value.trim() + " " + add.dataset.add).trim(); build(input.value); input.focus(); }
      else if (pick) { input.value = pick.dataset.q; go(pick.dataset.q); }
    });
    form.addEventListener("submit", e => { e.preventDefault(); go(input.value); });
    document.addEventListener("click", e => { if (!form.contains(e.target)) close(); });

    /* Typewriter placeholder while idle */
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const base = input.placeholder, phrases = CG.search.placeholders; let pi = 0, ci = 0, del = false;
      typing = setInterval(() => {
        if (document.activeElement === input || input.value) { input.placeholder = base; return; }
        const full = phrases[pi]; ci += del ? -1 : 1; input.placeholder = `Try \u201c${full.slice(0, ci)}\u201d`;
        if (!del && ci === full.length) { del = true; ci += 14; } else if (del && ci <= 0) { del = false; pi = (pi + 1) % phrases.length; ci = 0; }
      }, 70);
    }
    return { input, set: v => { input.value = v; } };
  }
};
