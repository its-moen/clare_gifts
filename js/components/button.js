/* Button({ label, href, variant, icon })
   variant: "get" | "shop" (outlined pill with end cap), "pill", "pink", "dark", "coral" */
CG.Button = ({ label, href = "#", variant = "pink", icon }) => {
  if (variant === "get" || variant === "shop") {
    return `<a class="btn btn--outline btn--${variant}" href="${href}"><span>${label}</span><i>${icon ? CG.Icon(icon) : ""}</i></a>`;
  }
  return `<a class="btn btn--${variant}" href="${href}">${label}</a>`;
};
