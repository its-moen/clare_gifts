/* Contact page: reach-us cards, validated form (hands off to WhatsApp), hours, delivery areas, FAQ.
   A gift link (contact.html?gift=Name#form) pre-fills the message. */
(() => {
  const loaderOn = CG.Loader.mount();
  const { mount, each, site, contact: d } = CG;
  const hrefs = { wa: CG.waLink(), tel: site.contact.phoneHref, mail: `mailto:${site.contact.email}`, ig: site.socials.find(s => s.key === "ig").url };
  mount("header", CG.Header({ links: site.nav, active: "contact", home: site.pages.home }));
  mount("hero", CG.Hero(d.hero));
  mount("reach", each(d.reach, c => CG.InfoCard({ ...c, href: hrefs[c.key] })));

  mount("form-card", `<h2 class="sc">${d.form.title}</h2><p>${d.form.text}</p>${CG.ContactForm.html(d.form)}`);
  const a = d.aside;
  mount("aside", `
    <div class="aside__card" data-reveal><h3>${a.hoursTitle}</h3><ul class="hours">${each(a.hours, ([day, time]) => `<li><span>${day}</span><b>${time}</b></li>`)}</ul></div>
    <div class="aside__card" id="${a.areasId}" data-reveal><h3>${a.areasTitle}</h3><ul class="areas">${each(a.areas, x => `<li>${x}</li>`)}</ul><p>${a.areasNote}</p></div>
    <div class="aside__card" data-reveal><h3>${a.payTitle}</h3><p>${a.pay}</p></div>`);
  mount("faq", `<h2 class="sc" data-reveal>${d.faq.title}</h2>${each(d.faq.items, CG.FaqItem)}`);
  mount("footer", CG.Footer(site.footer));

  CG.ContactForm.init(d.form);
  const gift = new URLSearchParams(location.search).get("gift");
  if (gift) CG.$("contact-message").value = `I would like to order: ${gift.slice(0, 120)}.`;

  CG.mountFab();
  CG.initChrome();
  if (loaderOn) CG.Loader.run();
})();
