/* Process: the curve with four steps, driven by scroll.
   >=1200px: the section pins; the line draws left to right, a gold marker travels along it and each step appears (with a little 3D depth)
   when the marker reaches its node. Pointer movement tilts the scene.
   Below 1200px: the same idea running top to bottom: a vertical wave in the left gutter that bends towards each step, drawn as you scroll,
   with the marker and steps appearing one at a time. */
CG.Process = {
  html(d) {
    return `<h2 class="sc process__title" data-reveal>${d.title}</h2>
    <div class="process__track" id="process-track"><div class="process__pin"><div class="process__fit"><div class="process__scale">
      <div class="process__stage" id="process-stage">
        <svg class="wave" viewBox="0 ${d.y0} 1440 790" aria-hidden="true">
          <path class="wave__ghost" d="${CG.wavePath}"/>
          <path class="wave__band" id="wave-band" d="${CG.wavePath}" transform="translate(0,48)"/>
          <path class="wave__line" id="wave-line" d="${CG.wavePath}"/>
          <circle class="wave__marker" id="wave-marker" r="9" cx="-40" cy="${d.y0 + 900}"/>
        </svg>
        <svg class="wavev" id="wavev" aria-hidden="true"><path class="wavev__ghost" id="wavev-ghost"/><path class="wavev__line" id="wavev-line"/><circle class="wave__marker" id="wavev-marker" r="8" cx="-40" cy="-40"/></svg>
        ${CG.each(d.steps, (s, i) => CG.Step(s, d.y0, i))}
      </div></div></div></div></div>`;
  },
  init() {
    const track = CG.$("process-track"); if (!track) return;
    const root = document.documentElement, stage = CG.$("process-stage");
    const steps = CG.qa(".step", stage), nodes = CG.qa(".step__node", stage);
    const wide = matchMedia("(min-width:1200px)"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const H = { line: CG.$("wave-line"), band: CG.$("wave-band"), marker: CG.$("wave-marker") };       // horizontal (wide)
    const V = { svg: CG.$("wavev"), line: CG.$("wavev-line"), ghost: CG.$("wavev-ghost"), marker: CG.$("wavev-marker") }; // vertical (narrow)
    let L = 0, stops = [];

    const nearest = (line, cx, cy) => { let best = 0, bd = Infinity; for (let l = 0; l <= L; l += 3) { const p = line.getPointAtLength(l), d = (p.x - cx) ** 2 + (p.y - cy) ** 2; if (d < bd) { bd = d; best = l; } } return best; };
    const fit = () => root.style.setProperty("--ps", Math.max(.45, Math.min(1, innerWidth / 1440, (innerHeight - 120) / 790)));

    const measureWide = () => {
      try { L = H.line.getTotalLength(); } catch { L = 0; }
      stops = steps.map(s => nearest(H.line, +s.dataset.cx, +s.dataset.cy));
      [H.line, H.band].forEach(p => { p.style.strokeDasharray = L; });
    };

    /* Vertical wave: starts centred in the gutter, then swings left and right through each step's node. */
    const buildTall = () => {
      const gutter = parseFloat(getComputedStyle(stage).paddingLeft) || 80, w = stage.clientWidth, h = stage.clientHeight;
      const cx = gutter / 2, A = Math.max(10, gutter / 2 - 18);
      const pts = [[cx, 0]];
      steps.forEach((s, i) => {
        const title = s.querySelector(".step__title"), x = cx + (i % 2 ? A : -A), y = s.offsetTop + (title ? title.offsetHeight / 2 + 2 : 14);
        pts.push([x, y]); nodes[i].style.setProperty("--nx", x.toFixed(1)); nodes[i].style.setProperty("--ny", y.toFixed(1));
      });
      pts.push([cx + (steps.length % 2 ? A : -A) * -0.6, h]);
      let d = `M${pts[0][0]} ${pts[0][1]}`;
      for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], my = (ay + by) / 2; d += ` C${ax} ${my} ${bx} ${my} ${bx} ${by}`; }
      V.svg.setAttribute("viewBox", `0 0 ${w} ${h}`); V.svg.style.width = w + "px"; V.svg.style.height = h + "px";
      V.line.setAttribute("d", d); V.ghost.setAttribute("d", d);
      try { L = V.line.getTotalLength(); } catch { L = 0; }
      V.line.style.strokeDasharray = L;
      stops = nodes.map((n, i) => nearest(V.line, +n.style.getPropertyValue("--nx"), +n.style.getPropertyValue("--ny")));
    };

    const update = () => {
      if (!L) return;
      if (wide.matches) {
        const top = parseFloat(getComputedStyle(root).getPropertyValue("--header-h-s")) || 56;
        const r = track.getBoundingClientRect(), total = r.height - (innerHeight - top);
        const drawn = L * clamp(clamp((top - r.top) / total, 0, 1) / 0.94, 0, 1);
        H.line.style.strokeDashoffset = H.band.style.strokeDashoffset = L - drawn;
        const pt = H.line.getPointAtLength(drawn); H.marker.setAttribute("cx", pt.x); H.marker.setAttribute("cy", pt.y);
        steps.forEach((s, i) => s.classList.toggle("is-on", drawn >= stops[i] - 6));
      } else {
        const r = stage.getBoundingClientRect(), py = clamp(innerHeight * 0.7 - r.top, 0, r.height);
        let lo = 0, hi = L;                                   // y only increases along the path, so find the length at the scroll line
        for (let k = 0; k < 18; k++) { const mid = (lo + hi) / 2; V.line.getPointAtLength(mid).y < py ? (lo = mid) : (hi = mid); }
        const drawn = (lo + hi) / 2, pt = V.line.getPointAtLength(drawn);
        V.line.style.strokeDashoffset = L - drawn; V.marker.setAttribute("cx", pt.x); V.marker.setAttribute("cy", pt.y);
        V.marker.style.opacity = py > 2 ? 1 : 0;
        steps.forEach((s, i) => s.classList.toggle("is-on", drawn >= stops[i] - 4));
      }
    };
    let queued = false;
    const tick = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; update(); }); } };
    const redo = () => { fit(); wide.matches ? measureWide() : buildTall(); tick(); };
    addEventListener("scroll", tick, { passive: true }); addEventListener("resize", redo); addEventListener("load", redo);
    if (document.fonts) document.fonts.ready.then(redo);
    if ("ResizeObserver" in window) new ResizeObserver(() => { if (!wide.matches) { buildTall(); tick(); } }).observe(stage);
    redo();

    if (!reduce && matchMedia("(hover:hover)").matches) {
      track.addEventListener("pointermove", e => {
        if (!wide.matches) return;
        const b = track.getBoundingClientRect();
        stage.style.setProperty("--rx", ((.5 - (e.clientY - b.top) / Math.min(b.height, innerHeight)) * 5).toFixed(2) + "deg");
        stage.style.setProperty("--ry", (((e.clientX - b.left) / b.width - .5) * 6).toFixed(2) + "deg");
      });
      track.addEventListener("pointerleave", () => { stage.style.setProperty("--rx", "0deg"); stage.style.setProperty("--ry", "0deg"); });
    }
  }
};
