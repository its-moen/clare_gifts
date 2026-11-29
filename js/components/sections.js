/* Small repeatable blocks used inside page sections. */

/* One column of the "promise" row (heading, text, button). */
CG.PromiseCol = p => `<div class="promise__col" data-reveal><h3 class="sc">${p.title}</h3><p class="serif cap">${p.text}</p>${CG.Button({ label: p.cta, href: p.href, variant: "pink" })}</div>`;

/* Divider with a gold icon. */
CG.Rule = icon => `<div class="rule"><i>${CG.Icon(icon)}</i></div>`;

/* Stat tile. icon is an image key (e.g. the star). */
CG.Stat = s => `<div class="stat" data-reveal><small>${s.label}</small><b>${s.value}${s.icon ? ` <img src="${CG.img(s.icon)}" alt="star">` : ""}</b></div>`;

/* One step of the process (node, numeral, title, text), positioned in the 1440px design space on wide screens. */
CG.Step = (s, y0, i) => {
  const [tx, ty] = s.at.title, [px, py, pw] = s.at.text, [nx, ny] = s.at.num, [cx, cy] = s.at.node;
  return `<article class="step" data-step="${i}" data-cx="${cx}" data-cy="${cy}">
    <div class="step__node" style="--x:${cx};--y:${cy - y0}">${CG.Icon(s.icon)}</div>
    <div class="step__num" style="--x:${nx};--y:${ny - y0 - 30}" aria-hidden="true">${s.n}</div>
    <h4 class="step__title" style="--x:${tx};--y:${ty - y0}">${s.title}</h4>
    <p class="step__text" style="--x:${px};--y:${py - y0};--w:${pw}">${s.text}</p>
  </article>`;
};

/* Text block in the showcase section. */
CG.ShowcaseText = t => `<div class="showcase__text showcase__text--${t.pos}" data-reveal><h4>${t.title}</h4><p>${t.text}</p><b>${t.stat}</b></div>`;

/* Engineered with purpose: one heading, one paragraph, one button (no duplicate columns). */
CG.Eng = e => `<div class="eng__wm" aria-hidden="true">${e.watermark}</div><h2 data-reveal>${e.title}</h2><div class="eng__copy" data-reveal><p>${e.text}</p>${CG.Button({ label: e.cta.label, href: e.cta.href, variant: "coral" })}</div>`;
