/* Footer(data, { legal }): data comes from CG.site.footer. Pass legal:true to show the bottom row. */
CG.Footer = (f, { legal = false } = {}) => {
  const links = l => `<ul>${CG.each(l, ([t, h]) => `<li><a href="${h}">${t}</a></li>`)}</ul>`;
  const contact = ([icon, text]) => `<li class="contact">${icon ? CG.Icon(icon) : '<span class="contact__gap"></span>'}<span>${text}</span></li>`;
  return `<div class="footer__grid">
    <div><h5>${f.about.title}</h5><p>${f.about.text}</p></div>
    ${CG.each(f.columns, c => `<div><h5>${c.title}</h5>${links(c.links)}</div>`)}
    <div><h5>${f.contact.title}</h5><ul>${CG.each(f.contact.items, contact)}</ul></div>
  </div>
  <form class="join" onsubmit="return false"><input type="email" placeholder="Your email" aria-label="Your email"><button>Join</button></form>
  ${legal ? `<div class="footer__legal"><span>${f.legal[0]}</span><span>${f.legal[1]}</span></div>` : ""}`;
};
