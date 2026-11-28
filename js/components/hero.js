/* Hero({ lines, sub, cta, image }): inner markup. The <section class="hero hero--pink|teal"> shell sets the theme. */
CG.Hero = ({ lines, sub, cta, image }) =>
  `<img class="hero__img" src="${CG.img(image.key)}" alt="${image.alt}">
   <h1 class="sc hero__title">${CG.each(lines, l => `<span class="hero__line hero__line--${l.size}">${l.text}</span>`)}</h1>
   <p class="hero__sub">${CG.each(sub, s => `<span>${s}</span>`)}</p>
   ${CG.Button({ label: cta.label, href: cta.href, variant: cta.variant, icon: cta.icon })}`;
