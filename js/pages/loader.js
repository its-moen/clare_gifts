/* Loader screen: static, links through to Home. */
(() => {
  const d = { brand:"CLARE", tagline:"Gifts & Deco Hub", next: CG.site.pages.home };
  const el = CG.mount("loader", `<div class="loader__mark"><svg viewBox="660 356 118 106" aria-hidden="true">${CG.logoShapes}</svg></div>
    <span class="loader__rule loader__rule--l"></span><span class="loader__rule loader__rule--r"></span>
    <h1 class="loader__brand">${d.brand}</h1><p class="loader__tag">${d.tagline}</p>`);
  el.href = d.next;
})();
