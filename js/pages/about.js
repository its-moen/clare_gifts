/* About page: composes shared components with data from CG.about. */
(() => {
  const { mount, each, img, site, about: d } = CG;
  mount("header", CG.Header({ links: site.nav, active: "contact", home: site.pages.home }));
  mount("hero", CG.Hero({ ...d.hero, cta: { ...d.hero.cta, variant: "shop", icon: "arrow" } }));
  mount("qa-title", d.qa.title);

  const y0 = d.qa.y0;
  mount("qa-stage", `<svg class="wave" viewBox="0 ${y0} 1440 790" aria-hidden="true">
      <path d="${CG.wavePath}" transform="translate(0,48)" fill="none" stroke="#D9D9D9" stroke-opacity=".55" stroke-width="70" style="filter:blur(9px)"/>
      <path d="${CG.wavePath}" fill="none" stroke="#4A1942" stroke-width="2"/>
      <line x1="-6" y1="1650" x2="44" y2="1692" stroke="#FFBE0C" stroke-width="10" stroke-linecap="round"/></svg>` +
    each(d.qa.steps, s => CG.Step(s, y0)));

  mount("rule-top", CG.Rule("boxes"));
  mount("intro", `<div class="intro__card"><h2>${d.intro.title}</h2></div><div class="intro__copy"><p>${d.intro.copy}</p>${CG.Button({ label: d.intro.cta.label, href: d.intro.cta.href, variant: "dark" })}</div>`);
  mount("stats", each(d.stats, CG.Stat));
  mount("rule-bottom", CG.Rule("boxes"));

  const m = d.moment;
  mount("moment", `<img class="moment__bg" src="${img(m.bg)}" alt="">
    <div class="moment__fan">${each(m.fan, (k, i) => `<img class="c${i + 1}" src="${img(k)}" alt="">`)}</div>
    <div class="moment__cap">${m.caption}</div>${each(m.texts, CG.MomentText)}`);

  mount("eng", `<div class="eng__wm" aria-hidden="true">${d.eng.watermark}</div><h2>${d.eng.title}</h2>${each(d.eng.cols, CG.EngCol)}`);
  mount("footer", CG.Footer(site.footer, { legal: true }));

  /* Scale the 1440px wave diagram to the viewport on wide screens. */
  const fit = () => { const w = Math.min(document.documentElement.clientWidth, 1440); document.documentElement.style.setProperty("--s", w >= 1024 ? w / 1440 : 1); };
  addEventListener("resize", fit); fit();
})();
