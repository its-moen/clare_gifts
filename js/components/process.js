/* Process: the curve with four steps.
   >=1200px: the section pins while you scroll; the line draws, a gold marker travels along it and each
   step appears (with a little 3D depth) when the marker reaches its node. Pointer movement tilts the scene.
   Below 1200px: a vertical timeline whose line fills and steps appear as they scroll into view. */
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
        ${CG.each(d.steps, (s, i) => CG.Step(s, d.y0, i))}
      </div></div></div></div></div>`;
  },
  init() {
    const track = CG.$("process-track"); if (!track) return;
    const root = document.documentElement, stage = CG.$("process-stage"), steps = CG.qa(".step", stage);
    const line = CG.$("wave-line"), band = CG.$("wave-band"), marker = CG.$("wave-marker");
    const wide = matchMedia("(min-width:1200px)"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    let L = 0, stops = [];

    const measure = () => {
      try { L = line.getTotalLength(); } catch { L = 0; }
      stops = steps.map(s => {
        const cx = +s.dataset.cx, cy = +s.dataset.cy; let best = 0, bd = Infinity;
        for (let l = 0; l <= L; l += 3) { const p = line.getPointAtLength(l), d = (p.x - cx) ** 2 + (p.y - cy) ** 2; if (d < bd) { bd = d; best = l; } }
        return best;
      });
      [line, band].forEach(p => { p.style.strokeDasharray = L; });
    };
    const fit = () => root.style.setProperty("--ps", Math.max(.45, Math.min(1, innerWidth / 1440, (innerHeight - 120) / 790)));

    const update = () => {
      if (wide.matches && L) {
        const top = parseFloat(getComputedStyle(root).getPropertyValue("--header-h-s")) || 68;
        const r = track.getBoundingClientRect(), total = r.height - (innerHeight - top);
        const drawn = L * clamp(clamp((top - r.top) / total, 0, 1) / 0.94, 0, 1);
        line.style.strokeDashoffset = band.style.strokeDashoffset = L - drawn;
        const pt = line.getPointAtLength(drawn); marker.setAttribute("cx", pt.x); marker.setAttribute("cy", pt.y);
        steps.forEach((s, i) => s.classList.toggle("is-on", drawn >= stops[i] - 6));
      } else {
        steps.forEach(s => s.classList.toggle("is-on", s.getBoundingClientRect().top < innerHeight * 0.82));
        const r = stage.getBoundingClientRect();
        stage.style.setProperty("--tp", clamp((innerHeight * 0.7 - r.top) / r.height, 0, 1));
      }
    };
    let queued = false;
    const tick = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; update(); }); } };
    const redo = () => { fit(); measure(); tick(); };
    addEventListener("scroll", tick, { passive: true }); addEventListener("resize", redo); redo();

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
