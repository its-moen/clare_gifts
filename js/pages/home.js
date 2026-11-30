/* Home page: composes shared components with data from CG.home. */
(() => {
  const loaderOn = CG.Loader.mount();
  const { mount, each, img, site, home: d } = CG;
  const sparks = n => Array.from({ length: n }, (_, i) => `<span style="left:${(i * 37) % 88 + 6}%;top:${(i * 53) % 78 + 8}%;animation-delay:${((i * 0.63) % 4).toFixed(2)}s"></span>`).join("");

  mount("header", CG.Header({ links: site.nav, active: "home", home: site.pages.home }));
  mount("hero", CG.Hero(d.hero));

  mount("respect", `
    <div><div class="tag sc">${d.respect.tag}</div>
      <div class="ribbon-card skel"><img src="${img(d.respect.img)}" alt="${d.respect.alt}"><p>${d.respect.note}</p></div></div>
    <div class="lux" data-reveal><div class="lux__sparks" aria-hidden="true">${sparks(d.lux.sparks)}</div>
      <img class="lux__img" src="${img(d.lux.img)}" alt="${d.lux.alt}">
      <h2 class="sc lux__title">${d.lux.title}</h2><div class="lux__orn" aria-hidden="true"><i></i></div><p class="lux__sub">${d.lux.sub}</p></div>`);

  mount("showcase", CG.Showcase.html(d.showcase));

  const remember = CG.shop.pick(d.remember.picks), moment = CG.shop.pick(d.moment.picks);
  mount("stage", `
    <img class="stage__bg" src="${img("rosesBg")}" alt="" data-parallax="0.06">
    <div class="row row--remember"><div class="panel panel--remember">
      <h3 class="serif">${d.remember.title}</h3>
      <div class="fan">${each(remember, (p, i) => CG.Card({ ...p, layout: "std", size: "sm", i }))}</div>
      <p class="serif cap copy">${d.remember.copy}</p></div></div>
    <div class="row row--moment">
      <div class="tall skel" style="border-radius:20px;overflow:hidden"><img class="tall" src="${img(d.moment.img)}" alt="${d.moment.alt}"></div>
      <div><h3 class="serif cap lead">${d.moment.lead}</h3>
        <div class="box"><h3 class="sc">${d.moment.title}</h3><div class="pair">${each(moment, (p, i) => CG.Card({ ...p, layout: i ? "std" : "tall", size: "lg", i }))}</div></div></div>
    </div>`);

  mount("finder", `<h2 class="serif" data-reveal>${d.finder.title}</h2><p data-reveal>${d.finder.text}</p>${CG.Search.html({ id: "finder-search", placeholder: d.finder.placeholder, mode: "navigate" })}
    <div class="chips" data-reveal>${each(CG.search.popular, s => `<a href="${site.pages.shop}?q=${encodeURIComponent(s.q)}">${s.label}</a>`)}</div>`);

  const t = d.trust;
  mount("trust", `<img class="trust__media" src="${img(t.bg)}" alt="${t.alt}"><h2 class="sc trust__title">${t.title}</h2><p class="serif cap trust__left">${t.left}</p><h3 class="sc trust__word">${t.word}</h3><p class="serif cap trust__right">${t.right}</p><p class="serif cap trust__end">${t.end}</p>`);
  mount("promise", each(site.promise, CG.PromiseCol));

  mount("process", CG.Process.html(d.process));
  mount("rule-top", CG.Rule("boxes"));
  mount("intro", `<div class="intro__card" data-reveal><h2>${d.intro.title}</h2></div><div class="intro__copy" data-reveal><p>${d.intro.copy}</p></div>`);
  mount("stats", each(d.stats, CG.Stat));
  mount("rule-bottom", CG.Rule("boxes"));
  mount("eng", CG.Eng(d.eng));
  mount("footer", CG.Footer(site.footer, { legal: true }));

  CG.mountFab();
  CG.Process.init();
  CG.Showcase.init();
  CG.Search.init("finder-search");
  CG.Hero.initVideo();
  CG.initChrome();
  if (loaderOn) CG.Loader.run();
})();
