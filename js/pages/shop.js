/* Shop page: hero, search, filters (category, type, occasion, colour, sort), layout toggle, card mosaic/grid.
   State lives in the URL (?q=&cat=&type=&occ=&color=&sort=&view=) so searches and filters can be shared. */
(() => {
  const loaderOn = CG.Loader.mount();
  const { mount, each, site, shop: d } = CG;
  const ALL = "All";
  mount("header", CG.Header({ links: site.nav, active: "shop", home: site.pages.home }));
  mount("hero", CG.Hero(d.hero));

  const sel = (id, label, first, opts) => CG.Select({ id, label, options: [["", first], ...opts] });
  mount("bar", `
    <div class="shop__top">${CG.Search.html({ id: "shop-search", placeholder: "Search gifts: balloons, roses, hampers...", mode: "inline" })}
      <div class="view" role="group" aria-label="Card layout"><button type="button" data-view="mosaic" aria-pressed="true">Mosaic</button><button type="button" data-view="grid" aria-pressed="false">Grid</button></div></div>
    <div class="shop__chips" role="group" aria-label="Category">${CG.Chip({ label: ALL, on: true })}${each(d.categories, c => CG.Chip({ label: c }))}</div>
    <div class="shop__selects">
      ${sel("f-type", "Type", "All types", d.types.map(t => [t, t]))}
      ${sel("f-occ", "Occasion", "Any occasion", d.occasions.map(o => [o, o]))}
      ${sel("f-color", "Colour", "Any colour", d.colors.map(([c]) => [c, c[0].toUpperCase() + c.slice(1)]))}
      ${CG.Select({ id: "f-sort", label: "Sort", options: d.sorts })}
    </div>
    <div class="shop__status" id="status" aria-live="polite"></div>`);

  const P = new URLSearchParams(location.search);
  const st = { q: P.get("q") || "", cat: P.get("cat") || ALL, type: P.get("type") || "", occ: P.get("occ") || "", color: P.get("color") || "", sort: P.get("sort") || "featured", view: P.get("view") === "grid" ? "grid" : "mosaic" };
  const grid = CG.$("grid"), status = CG.$("status");
  const search = CG.Search.init("shop-search", { mode: "inline", onQuery: q => { st.q = q; render(); } });

  const list = () => {
    let l = d.products.slice();
    if (st.cat !== ALL) l = l.filter(p => p.cat === st.cat);
    if (st.type) l = l.filter(p => p.type === st.type);
    if (st.occ) l = l.filter(p => p.occasions.includes(st.occ));
    if (st.color) l = l.filter(p => p.colors.includes(st.color));
    if (st.q) { const r = new Map(CG.Search.rank(st.q).map(x => [x.p, x.s])); l = l.filter(p => r.has(p)); if (st.sort === "featured") l.sort((a, b) => r.get(b) - r.get(a)); }
    if (st.sort === "low") l.sort((a, b) => a.price - b.price);
    if (st.sort === "high") l.sort((a, b) => b.price - a.price);
    if (st.sort === "az") l.sort((a, b) => a.title.localeCompare(b.title));
    return l;
  };

  function render() {
    const l = list();
    grid.dataset.view = st.view;
    grid.innerHTML = l.length ? each(l, (p, i) => CG.Card({ ...p, reveal: false, i, layout: st.view === "grid" ? "std" : p.layout })) :
      `<div class="shop__empty"><h3 class="sc">No exact match${st.q ? ` for \u201c${st.q.replace(/</g, "&lt;")}\u201d` : ""}</h3><p>Try fewer filters, or tell us what you have in mind and we will design it for you.</p>
        ${CG.Button({ label: "Ask us for a custom gift", href: `${site.pages.contact}${st.q ? `?gift=${encodeURIComponent(st.q)}` : ""}#form`, variant: "pink" })}</div>`;
    CG.qa(".shop__chips .chip").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.filter === st.cat)));
    CG.qa(".view button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === st.view)));
    CG.$("f-type").value = st.type; CG.$("f-occ").value = st.occ; CG.$("f-color").value = st.color; CG.$("f-sort").value = st.sort;
    if (search.set) search.set(st.q);
    const active = (st.q ? 1 : 0) + (st.cat !== ALL) + !!st.type + !!st.occ + !!st.color;
    status.innerHTML = `<span><b>${l.length}</b> ${l.length === 1 ? "gift" : "gifts"}${st.q ? ` for \u201c${st.q.replace(/</g, "&lt;")}\u201d` : ""}</span>${active ? '<button type="button" id="clear">Clear filters</button>' : ""}`;
    const u = new URLSearchParams(); [["q", st.q], ["cat", st.cat === ALL ? "" : st.cat], ["type", st.type], ["occ", st.occ], ["color", st.color], ["sort", st.sort === "featured" ? "" : st.sort], ["view", st.view === "mosaic" ? "" : st.view]].forEach(([k, v]) => v && u.set(k, v));
    history.replaceState(null, "", u.toString() ? `?${u}` : location.pathname);
    CG.watchImages(grid);
  }

  CG.qa(".shop__chips .chip").forEach(c => c.addEventListener("click", () => { st.cat = c.dataset.filter; render(); }));
  CG.qa(".view button").forEach(b => b.addEventListener("click", () => { st.view = b.dataset.view; render(); }));
  [["f-type", "type"], ["f-occ", "occ"], ["f-color", "color"], ["f-sort", "sort"]].forEach(([id, k]) => CG.$(id).addEventListener("change", e => { st[k] = e.target.value; render(); }));
  status.addEventListener("click", e => { if (e.target.id === "clear") { Object.assign(st, { q: "", cat: ALL, type: "", occ: "", color: "", sort: "featured" }); render(); } });

  mount("custom", `<h2 class="sc">${d.custom.title}</h2><p class="serif">${d.custom.text}</p>${CG.Button({ label: d.custom.cta.label, href: d.custom.cta.href, variant: "pink" })}`);
  mount("footer", CG.Footer(site.footer));
  render();

  CG.mountFab();
  CG.initChrome();
  if (loaderOn) CG.Loader.run();
})();
