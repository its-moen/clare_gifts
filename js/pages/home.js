/* Home page: composes shared components with data from CG.home. */
(() => {
  const { mount, each, img, site, home: d } = CG;
  mount("header", CG.Header({ links: site.nav, active: "home", home: site.pages.home }));
  mount("hero", CG.Hero({ ...d.hero, cta: { ...d.hero.cta, variant: "get" } }));
  mount("chat", `<img src="${img(d.chat.img)}" alt="${d.chat.label}">`).href = d.chat.href;

  mount("stage", `
    <img class="stage__bg" src="${img("rosesBg")}" alt="">
    <div class="row row--respect">
      <div><div class="tag sc">${d.respect.tag}</div>
        <div class="ribbon-card"><img src="${img(d.respect.img)}" alt="${d.respect.alt}"><p>${d.respect.note}</p></div></div>
      <div class="panel panel--lux"><img src="${img(d.lux.img)}" alt="${d.lux.alt}"><h2 class="sc">${d.lux.title}</h2><p class="serif">${d.lux.sub}</p></div>
    </div>
    <div class="row row--remember"><div class="panel panel--remember">
      <h3 class="serif">${d.remember.title}</h3>
      <div class="fan">${each(d.remember.cards, c => CG.Card({ ...c, size: "sm" }))}</div>
      <p class="serif cap copy">${d.remember.copy}</p></div></div>
    <div class="row row--moment">
      <img class="tall" src="${img(d.moment.img)}" alt="${d.moment.alt}">
      <div><h3 class="serif cap lead">${d.moment.lead}</h3>
        <div class="box"><h3 class="sc">${d.moment.title}</h3><div class="pair">${each(d.moment.cards, c => CG.Card({ ...c, size: "lg" }))}</div></div></div>
    </div>`);

  const t = d.trust;
  CG.$("trust").style.backgroundImage = `url(${img(t.bg)})`;
  mount("trust", `<h2 class="sc trust__title">${t.title}</h2><p class="serif cap trust__left">${t.left}</p><h3 class="sc trust__word">${t.word}</h3><p class="serif cap trust__right">${t.right}</p><p class="serif cap trust__end">${t.end}</p>`);
  mount("promise", each(d.promise, CG.PromiseCol));
  mount("footer", CG.Footer(site.footer));
})();
