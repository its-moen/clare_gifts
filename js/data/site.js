/* Site-wide data: pages, nav, contact details, socials, footer, image paths. Edit text and links here.
   PLACEHOLDERS to replace before launch: whatsappNumber, phone, email, social handles. */
CG.site = {
  pages: { loader:"loader.html", home:"index.html", shop:"shop.html", contact:"contact.html" },
  nav: [
    { key:"home",    label:"Home",    href:"index.html" },
    { key:"shop",    label:"Shop",    href:"shop.html" },
    { key:"contact", label:"Contact", href:"contact.html" }
  ],
  contact: {
    whatsappNumber:"",                       // digits with country code, e.g. 2567XXXXXXXX. Empty = WhatsApp links stay inactive.
    greeting:"Hello Clare Gifts, I would like to place an order.",
    phone:"+256 7XX XXX XXX", phoneHref:"tel:+2567XXXXXXXX",
    email:"hello@claregifts.ug",
    address:"Kampala, Uganda"
  },
  socials: [
    { key:"wa", label:"WhatsApp",  handle:"+256 7XX XXX XXX" },
    { key:"ig", label:"Instagram", handle:"@clare.gifts.ug", url:"https://www.instagram.com/clare.gifts.ug" },
    { key:"tt", label:"TikTok",    handle:"@clare.gifts.ug", url:"https://www.tiktok.com/@clare.gifts.ug" },
    { key:"fb", label:"Facebook",  handle:"@clare.gifts.ug", url:"https://www.facebook.com/clare.gifts.ug" }
  ],
  images: {
    rosesStack:"assets/images/roses-stack.webp",   rosesBg:"assets/images/roses-bg.webp",
    openBox:"assets/images/open-box.webp",         lavenderBox:"assets/images/lavender-box.webp",
    ribbonBox:"assets/images/ribbon-box.webp",     champagne:"assets/images/champagne.webp",
    whatsapp:"assets/images/whatsapp.webp",        balloonAlice:"assets/images/balloon-alice.webp",
    balloon43:"assets/images/balloon-43rd.webp",
    money1:"assets/images/money-bouquet-1.webp",   money2:"assets/images/money-bouquet-2.webp",   money3:"assets/images/money-bouquet-3.webp",
    purpleRoses:"assets/images/purple-roses.webp", star:"assets/images/star.webp",
    goldBouquet:"assets/images/gold-bouquet.webp", redBouquet:"assets/images/red-bouquet.webp",
    purpleBouquet:"assets/images/purple-bouquet.webp", lavenderRoses:"assets/images/lavender-roses.webp"
  },
  /* Trust Guarantee / Quality row (Home) */
  promise: [
    { title:"The Trust Guarantee",    text:"If They Don't Absolutely Love The Unboxing Moment, We Will Make It Right. No Questions Asked", cta:"Read the guarantee", href:"contact.html#faq" },
    { title:"Uncompromising Quality", text:"Every Item Is Hand-Selected And Meticulously Inspected. No Cheap Fillers, Ever",               cta:"Shop the collection", href:"shop.html" }
  ],
  footer: {
    about:   { title:"CLARE GIFTS", text:"Bouquets, hampers and personalised gifts, hand-made in Kampala and delivered across Uganda" },
    columns: [
      { title:"SHOP",    links:[["Bouquets & Blooms","shop.html"],["Hampers & Boxes","shop.html"],["Personalised Gifts","shop.html"],["All Occasions","shop.html"]] },
      { title:"SUPPORT", links:[["Track my order","contact.html#form"],["Delivery areas","contact.html#delivery"],["Returns & care","contact.html#faq"],["FAQs","contact.html#faq"]] }
    ],
    contactTitle:"TALK TO US",
    legal:["© 2026 All Rights Reserved.","Thank you for visiting our website."]
  }
};
/* WhatsApp link builder. Returns "#" until a number is set above. */
CG.waLink = (text = CG.site.contact.greeting) => {
  const n = (CG.site.contact.whatsappNumber || "").replace(/\D/g, "");
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : "#";
};
CG.hrefOf = s => (s.key === "wa" ? CG.waLink() : s.url);
