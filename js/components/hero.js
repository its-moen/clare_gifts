/* Hero({ lines, sub, cta, image, rose, video, search, chips }): inner markup of a <section class="hero hero--pink|teal">.
   With `rose`: layered Home hero (pink, rose image as the backup, video on top once it plays, tint) + search.
   Without: short hero with an optional bouquet image and button. */
CG.Hero = ({ lines, sub, cta, image, rose, video, search = "", chips = "" }) => {
  const title = `<h1 class="sc hero__title">${CG.each(lines, l => `<span class="hero__line hero__line--${l.size}">${l.text}</span>`)}</h1>
    <p class="hero__sub">${CG.each(sub, s => `<span>${s}</span>`)}</p>`;
  if (rose) {
    return `<div class="hero__bg skel" data-parallax="0.15"><img class="hero__rose" src="${CG.img(rose.key)}" alt="${rose.alt}">
      ${video ? `<video class="hero__video" muted loop playsinline preload="auto" aria-hidden="true"><source src="${video}" type="video/mp4"></video>` : ""}<div class="hero__tint"></div></div>
      <div class="hero__content">${title}${search}${chips}</div>`;
  }
  return `${image ? `<img class="hero__img" src="${CG.img(image.key)}" alt="${image.alt}">` : ""}<div class="hero__content">${title}${cta ? CG.Button({ label: cta.label, href: cta.href, variant: cta.variant, icon: cta.icon }) : ""}</div>`;
};

/* Plays the hero video when it can; the rose stays as the fallback until the video is actually playing. */
CG.Hero.initVideo = () => {
  const v = CG.q(".hero__video"), hero = CG.q(".hero");
  if (!v || !hero || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  v.muted = true;
  v.addEventListener("playing", () => hero.classList.add("hero--video-on"), { once: true });
  const go = () => v.play().catch(() => {});
  v.readyState >= 3 ? go() : v.addEventListener("canplay", go, { once: true });
};
