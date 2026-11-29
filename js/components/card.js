/* Card({ img, title, desc, price, layout, size, cta, href, reveal, i }): product card.
   The whole card is one link (to the contact form with the gift pre-filled). layout: std | wide | tall | mini. size: sm | lg (Home).
   price may be a number (UGX) or a string. Type scales with the card's own width (container units). */
CG.Card = ({ img, title, desc, price, layout = "std", size, cta = "Order", href, reveal = true, i = 0 }) => {
  const link = href || `${CG.site.pages.contact}?gift=${encodeURIComponent(title)}#form`;
  const p = typeof price === "number" ? CG.shop.fmt(price) : price;
  return `<a class="card card--${layout}${size ? ` card--${size}` : ""}" href="${link}" style="--i:${i}"${reveal ? " data-reveal" : ""} aria-label="${title}${p ? `, ${p}` : ""}">
    <span class="card__media skel"><img src="${CG.img(img)}" alt="${title}" loading="lazy"></span>
    <span class="card__body"><span class="card__title">${title}</span>${desc ? `<span class="card__desc">${desc}</span>` : ""}
      <span class="card__meta">${p ? `<span class="card__price">${p}</span>` : ""}<span class="card__cta">${cta}${CG.Icon("arrow")}</span></span></span>
  </a>`;
};
