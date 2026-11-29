/* Social badges. Brand colour comes from .social--<key> in css/chrome.css.
   SocialBadge(key): the round icon only. SocialLinks(list): a row of icon links from CG.site.socials. */
CG.SocialBadge = key => `<span class="social__link social--${key}"><svg viewBox="0 0 24 24" aria-hidden="true">${CG.glyphs[key]}</svg></span>`;

CG.SocialLinks = list =>
  `<div class="social">${CG.each(list, s => `<a class="social__link social--${s.key}" href="${CG.hrefOf(s)}" target="_blank" rel="noopener" aria-label="${s.label}"><svg viewBox="0 0 24 24" aria-hidden="true">${CG.glyphs[s.key]}</svg></a>`)}</div>`;
