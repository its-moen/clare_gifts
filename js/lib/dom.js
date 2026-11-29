/* Tiny helpers shared by every page. Classic script (no modules) so the site also works from file://. */
window.CG = window.CG || {};
CG.$ = id => document.getElementById(id);
CG.q = (sel, root = document) => root.querySelector(sel);
CG.qa = (sel, root = document) => [...root.querySelectorAll(sel)];
CG.mount = (id, html) => { const el = CG.$(id); if (el) el.innerHTML = html; return el; };
CG.each = (items, fn) => items.map(fn).join("");
CG.img = key => CG.site.images[key];
