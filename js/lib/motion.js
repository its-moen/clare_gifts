/* Behaviour shared by every page. Call CG.initChrome() once, after the page has rendered.
   - header: shrinks on scroll; dims while scrolling down; returns on hover, press/tap, focus or scroll up
   - scroll progress bar, back-to-top, parallax ([data-parallax="speed"]), scroll reveal ([data-reveal])
   - skeleton shimmer: CG.watchImages() marks each .skel box ready when its images have loaded */
CG.watchImages = (root = document) => CG.qa(".skel", root).forEach(box => {
  if (box.dataset.watched) return; box.dataset.watched = "1";
  const imgs = CG.qa("img", box); let n = imgs.length;
  const done = () => box.classList.add("is-ready");
  if (!n) return done();
  imgs.forEach(im => { const fin = () => { if (--n <= 0) done(); }; im.complete ? fin() : (im.addEventListener("load", fin, { once: true }), im.addEventListener("error", fin, { once: true })); });
});

CG.reveal = (root = document) => {
  const els = CG.qa("[data-reveal]", root);
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { els.forEach(el => el.removeAttribute("data-reveal")); return; }
  document.documentElement.classList.add("has-motion");
  els.forEach(el => el.style.setProperty("--d", ([...el.parentElement.children].indexOf(el) % 6) * 70 + "ms"));
  const io = new IntersectionObserver(entries => entries.forEach(({ target: el, isIntersecting }) => {
    if (isIntersecting) {
      el.classList.add("is-in");
      if (el.dataset.reveal !== "repeat") { io.unobserve(el); setTimeout(() => { el.removeAttribute("data-reveal"); el.classList.remove("is-in"); el.style.removeProperty("--d"); }, 1200); }
    } else if (el.dataset.reveal === "repeat") el.classList.remove("is-in");
  }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
  els.forEach(el => io.observe(el));
};

CG.initChrome = () => {
  const root = document.documentElement, header = CG.q(".header"), fab = CG.q(".fab");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.body.insertAdjacentHTML("beforeend", '<div class="progress" aria-hidden="true"></div>');
  const bar = CG.q(".progress"), par = CG.qa("[data-parallax]");
  let last = scrollY, queued = false;

  const frame = () => {
    queued = false;
    const y = scrollY, dy = y - last;
    if (header) {
      header.classList.toggle("is-scrolled", y > 24);
      if (y < 80) header.classList.remove("is-dim");
      else if (dy > 6) header.classList.add("is-dim");        // scrolling down: fade back
      else if (dy < -6) header.classList.remove("is-dim");    // scrolling up: return
    }
    if (Math.abs(dy) > 6) last = y;
    if (fab) fab.classList.toggle("is-top", y > 600);
    bar.style.setProperty("--sp", Math.min(1, y / Math.max(1, root.scrollHeight - innerHeight)).toFixed(4));
    if (!reduce) par.forEach(el => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom > -200 && r.top < innerHeight + 200) el.style.transform = `translate3d(0,${(-r.top * parseFloat(el.dataset.parallax)).toFixed(1)}px,0)`; });
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener("resize", frame);
  frame();

  if (header) ["pointerdown", "touchstart", "keydown"].forEach(ev => header.addEventListener(ev, () => header.classList.remove("is-dim"), { passive: true }));
  const top = CG.q(".fab__top");
  if (top) top.addEventListener("click", () => scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }));

  CG.watchImages();
  CG.reveal();
};
