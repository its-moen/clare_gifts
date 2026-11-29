/* Footer(data, { legal }): data is CG.site.footer; socials come from CG.site.socials.
   A low-opacity pink Clare Gifts logo sits behind the content. */
CG.Footer = (f, { legal = false } = {}) => {
  const links = l => `<ul>${CG.each(l, ([t, h]) => `<li><a href="${h}">${t}</a></li>`)}</ul>`;
  const social = s => `<li><a class="contact" href="${CG.hrefOf(s)}" target="_blank" rel="noopener" aria-label="${s.label}">${CG.SocialBadge(s.key)}<span>${s.handle}</span></a></li>`;
  return `<div class="footer__mark" aria-hidden="true"><svg viewBox="660 356 118 106">${CG.logoShapes}</svg><span><b>CLARE</b> Gifts</span></div>
  <div class="footer__grid">
    <div><h5>${f.about.title}</h5><p>${f.about.text}</p></div>
    ${CG.each(f.columns, c => `<div><h5>${c.title}</h5>${links(c.links)}</div>`)}
    <div><h5>${f.contactTitle}</h5><ul>${CG.each(CG.site.socials, social)}<li class="contact__place">${CG.Icon("pin")}<span>${CG.site.contact.address}</span></li></ul></div>
  </div>
  <form class="join" onsubmit="return false"><input type="email" placeholder="Your email" aria-label="Your email"><button>Join</button></form>
  ${legal ? `<div class="footer__legal"><span>${f.legal[0]}</span><span>${f.legal[1]}</span></div>` : ""}`;
};
