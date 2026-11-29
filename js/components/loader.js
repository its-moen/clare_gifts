/* Loader: the logo as a spinner.
   - Four pieces (lid left/right, base left/right) swap to the opposite corner ONE AT A TIME, in the order TL, BL, TR, BR, overlapping as they cross.
   - Each piece lifts U px mid-move; the ribbon bar lifts 2U (a 2:1 ratio) on every move.
   - It stays until the first visible assets (fonts + images in view) have loaded and a full round has played.
   - On completion the pieces settle, the lid opens, the ribbon rises, then the overlay lifts away.
   Shown once per browser session. Add ?loader to the URL to see it again. */
CG.Loader = {
  U: 10,                       // lift in SVG units for pieces; the ribbon lifts 2 * U
  MOVE: 440, GAP: 70,          // ms
  slots: { TL:[718,387], TR:[749,408], BL:[680,437.5], BR:[718.7,437.5] },
  opposite: { TL:"BR", BR:"TL", BL:"TR", TR:"BL" },
  pieces: {
    tl:{ fill:"#FFFFFF", home:"TL", d:"M715.266 360.989C716.931 358.786 720.074 358.341 722.286 359.995L747.158 378.593L719.977 414.542L691.1 392.949L715.266 360.989Z" },
    bl:{ fill:"#F5CCEB", home:"BL", d:"M662 415.047H698.155V460H667C664.239 460 662 457.761 662 455V415.047Z" },
    tr:{ fill:"#F5CCEB", home:"TR", d:"M749.125 380.066L773.997 398.664C776.209 400.318 776.651 403.444 774.986 405.646L750.82 437.607L721.944 416.015L749.125 380.066Z" },
    br:{ fill:"#FFFFFF", home:"BR", d:"M700.586 415.047H736.741V455C736.741 457.761 734.502 460 731.741 460H700.586V415.047Z" }
  },
  order: ["tl", "bl", "tr", "br"],

  mount() {
    const seen = sessionStorage.getItem("cg-loader") === "1" && !/[?&]loader\b/.test(location.search);
    if (seen) return false;
    const P = this.pieces;
    document.body.insertAdjacentHTML("afterbegin", `<div class="loader" id="loader" role="status" aria-label="Loading Clare Gifts">
      <svg viewBox="650 340 140 130" aria-hidden="true">
        ${CG.each(this.order, id => `<g class="loader__p" data-p="${id}"><path d="${P[id].d}" fill="${P[id].fill}" stroke="#4A1942" stroke-width="1.6" stroke-linejoin="round"/></g>`)}
        <g class="loader__ribbon" id="loader-ribbon"><rect width="4.80646" height="44.9294" transform="matrix(0.598711 -0.800965 0.80402 0.594602 727.914 361.33)" fill="currentColor"/></g>
      </svg><div class="loader__label">CLARE GIFTS</div></div>`);
    document.documentElement.style.overflow = "hidden";
    return true;
  },

  async run() {
    const root = CG.$("loader"); if (!root) return;
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => { root.classList.add("is-done"); document.documentElement.style.overflow = ""; sessionStorage.setItem("cg-loader", "1"); setTimeout(() => root.remove(), 1000); };
    let ready = false;
    const imgs = CG.qa("img").filter(i => { const r = i.getBoundingClientRect(); return r.top < innerHeight * 1.1 && r.bottom > 0; });
    const waits = [document.fonts ? document.fonts.ready : 0, ...imgs.map(i => (i.complete ? 0 : new Promise(r => { i.addEventListener("load", r, { once: true }); i.addEventListener("error", r, { once: true }); })))];
    Promise.race([Promise.all(waits), sleep(8000)]).then(() => { ready = true; });
    if (reduce) { await Promise.race([Promise.all(waits), sleep(2500)]); return finish(); }

    const S = this.slots, U = this.U, el = id => root.querySelector(`[data-p="${id}"]`), ribbon = CG.$("loader-ribbon");
    const st = {}; this.order.forEach(id => { st[id] = { slot: this.pieces[id].home, x: 0, y: 0 }; });
    const tr = (x, y) => `translate(${x}px,${y}px)`;
    const anim = (node, frames, ms, ease = "cubic-bezier(.6,0,.2,1)") => node.animate(frames, { duration: ms, easing: ease, fill: "forwards" }).finished;
    const move = async id => {
      const s = st[id], to = this.opposite[s.slot], home = S[this.pieces[id].home];
      const nx = S[to][0] - home[0], ny = S[to][1] - home[1];
      el(id).parentNode.appendChild(el(id));                              // bring the moving piece to the front so it overlaps the others
      ribbon.parentNode.appendChild(ribbon);
      await Promise.all([
        anim(el(id), [{ transform: tr(s.x, s.y) }, { transform: tr((s.x + nx) / 2, (s.y + ny) / 2 - U) }, { transform: tr(nx, ny) }], this.MOVE),
        anim(ribbon, [{ transform: tr(0, 0) }, { transform: tr(0, -2 * U) }, { transform: tr(0, 0) }], this.MOVE)   // 2:1
      ]);
      Object.assign(s, { slot: to, x: nx, y: ny });
    };

    let rounds = 0;
    while (true) {
      for (const id of this.order) { await move(id); await sleep(this.GAP); }
      rounds++;
      if (ready && rounds >= 1) break;
    }
    /* settle every piece back home together, then open the box */
    await Promise.all(this.order.filter(id => st[id].x || st[id].y).map(id => anim(el(id), [{ transform: tr(st[id].x, st[id].y) }, { transform: tr(0, 0) }], 360)));
    const lid = (id, x, r) => anim(el(id), [{ transform: tr(0, 0) }, { transform: `${tr(x, -20)} rotate(${r}deg)` }], 650, "cubic-bezier(.2,.8,.2,1)");
    await Promise.all([lid("tl", -6, -9), lid("tr", 8, 9), anim(ribbon, [{ transform: "scaleY(1)" }, { transform: `${tr(0, -26)} scaleY(1.7)` }], 650, "cubic-bezier(.2,.8,.2,1)")]);
    await sleep(380);
    finish();
  }
};
