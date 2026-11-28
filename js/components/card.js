/* Card({ img, title, desc, cta, href, size }): product card. size: "sm" | "lg". */
CG.Card = ({ img, title, desc, cta, href = CG.site.pages.shop, size = "sm" }) =>
  `<article class="card card--${size}"><img src="${CG.img(img)}" alt="${title}"><h4>${title}</h4>${desc ? `<p>${desc}</p>` : ""}${CG.Button({ label: cta, href, variant: "pill" })}</article>`;
