/* Small repeatable blocks used inside page sections. */

/* Home: one column of the "promise" row (heading, text, button). */
CG.PromiseCol = p => `<div class="promise__col"><h3 class="sc">${p.title}</h3><p class="serif cap">${p.text}</p>${CG.Button({ label: p.cta, href: p.href, variant: "pink" })}</div>`;

/* Divider with a gold icon, used twice on About. */
CG.Rule = icon => `<div class="rule"><i>${CG.Icon(icon)}</i></div>`;

/* About: stat tile. icon is an image key (e.g. the star). */
CG.Stat = s => `<div class="stat"><small>${s.label}</small><b>${s.value}${s.icon ? ` <img src="${CG.img(s.icon)}" alt="star">` : ""}</b></div>`;

/* About: one step on the wave (title, text, numeral, node) positioned in the 1440px design space. */
CG.Step = (s, y0) => {
  const [tx, ty] = s.at.title, [px, py, pw] = s.at.text, [nx, ny] = s.at.num, [cx, cy] = s.at.node;
  return `<div class="step" style="left:${tx}px;top:${ty - y0}px"><h4>${s.title}</h4></div>
    <p class="step serif" style="left:${px}px;top:${py - y0}px;width:${pw}px">${s.text}</p>
    <div class="step__num" style="left:${nx}px;top:${ny - y0 - 30}px" aria-hidden="true">${s.n}</div>
    <div class="node" style="left:${cx}px;top:${cy - y0}px">${CG.Icon(s.icon)}</div>`;
};

/* About: text block in the dark moment section. */
CG.MomentText = t => `<div class="moment__text moment__text--${t.pos}"><h4>${t.title}</h4><p>${t.text}</p><b>${t.stat}</b></div>`;

/* About: column in "Engineered with purpose". */
CG.EngCol = c => `<div><h5>${c.title}</h5><p>${c.text}</p>${CG.Button({ label: c.cta, href: c.href, variant: "coral" })}</div>`;
