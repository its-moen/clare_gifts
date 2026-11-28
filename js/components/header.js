/* Logo({ href }) and Header({ links, active, home }): shared by every page that has a header. */
CG.Logo = ({ href }) =>
  `<a class="logo" href="${href}" aria-label="Clare Gifts home"><svg viewBox="660 356 118 106" aria-hidden="true">${CG.logoShapes}</svg><b>CLARE</b><span>Gifts</span></a>`;

CG.Header = ({ links, active, home }) =>
  CG.Logo({ href: home }) +
  (links ? `<nav class="nav" aria-label="Main">${CG.each(links, l => `<a href="${l.href}"${l.key === active ? ' aria-current="page"' : ""}>${l.label}</a>`)}</nav>` : "");
