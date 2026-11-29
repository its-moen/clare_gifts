/* Showcase: blurred purple fill with a fan of gift cards.
   Hover (mouse), focus or tap/click lifts a card, straightens it, rings it in gold and swaps the caption to its
   name as a link to the shop. Click again or press Escape to release. */
CG.Showcase = {
  html(d) {
    return `<img class="showcase__bg" src="${CG.img(d.bg)}" alt="">
    <div class="showcase__wrap"><div class="showcase__fan" id="fan">${CG.each(d.fan, (f, i) =>
      `<button type="button" class="fan__item c${i + 1}" data-label="${f.label}" aria-pressed="false" aria-label="${f.label}"><img src="${CG.img(f.img)}" alt=""></button>`)}</div></div>
    <a class="showcase__cap" id="showcase-cap" href="${CG.site.pages.shop}" data-default="${d.caption}"><span>${d.caption}</span></a>
    ${CG.each(d.texts, CG.ShowcaseText)}`;
  },
  init() {
    const root = CG.$("showcase"), cap = CG.$("showcase-cap"); if (!root || !cap) return;
    const items = CG.qa(".fan__item", root), def = cap.dataset.default;
    let pinned = -1, timer;
    const fit = () => root.style.setProperty("--f", innerWidth >= 1200 ? 1 : Math.min(1, (innerWidth - 80) / 440));
    const show = i => {
      items.forEach((el, j) => { el.classList.toggle("is-active", j === i); el.setAttribute("aria-pressed", String(j === i)); });
      cap.classList.add("is-swap");
      clearTimeout(timer);
      timer = setTimeout(() => {
        cap.firstElementChild.textContent = i >= 0 ? `${items[i].dataset.label}  \u2197` : def;
        cap.classList.toggle("is-link", i >= 0); cap.classList.remove("is-swap");
      }, 130);
    };
    items.forEach((el, i) => {
      el.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && pinned < 0) show(i); });
      el.addEventListener("pointerleave", e => { if (e.pointerType === "mouse" && pinned < 0) show(-1); });
      el.addEventListener("focus", () => { if (pinned < 0) show(i); });
      el.addEventListener("blur", () => { if (pinned < 0) show(-1); });
      el.addEventListener("click", () => {
        pinned = pinned === i ? -1 : i; show(pinned);
        el.classList.remove("is-pulse"); void el.offsetWidth; el.classList.add("is-pulse");
        setTimeout(() => el.classList.remove("is-pulse"), 650);
      });
    });
    addEventListener("keydown", e => { if (e.key === "Escape" && pinned >= 0) { pinned = -1; show(-1); } });
    addEventListener("resize", fit); fit();
  }
};
