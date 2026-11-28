/* Site-wide data: pages, nav, footer, image paths. Edit text and links here. */
CG.site = {
  pages: { loader:"loader.html", home:"index.html", about:"about.html", shop:"#shop" },
  nav: [
    { key:"home",    label:"Home",    href:"index.html" },
    { key:"shop",    label:"Shop",    href:"#shop" },
    { key:"contact", label:"Contact", href:"about.html" }   // About lives under Contact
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
  footer: {
    about:   { title:"CLARE GIFTS", text:"Bouquets, hampers and personalised gifts, hand-made in Kampala and delivered across Uganda" },
    columns: [
      { title:"SHOP",    links:[["Bouquets & Blooms","#shop"],["Hampers & Boxes","#shop"],["Personalised Gifts","#shop"],["All Occasions","#shop"]] },
      { title:"SUPPORT", links:[["Track my order","#"],["Delivery areas","#"],["Returns & care","#"],["FAQs","#"]] }
    ],
    contact: { title:"TALK TO US", items:[["wa","+256 7XX XXX XXX"],["ig","@clare.gifts.ug"],["tt","@clare.gifts.ug"],["fb","@clare.gifts.ug"],["","Kampala, Uganda"]] },
    legal:   ["© 2026 All Rights Reserved.","Thank you for visiting our website."]
  }
};
