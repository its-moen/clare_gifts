/* Contact page content. Hours, areas, payment and FAQ answers are PLACEHOLDERS: confirm before launch. */
CG.contact = {
  hero: {
    lines:[{ text:"Say", size:"lg" }, { text:"Hello", size:"xl" }],
    sub:["Tell us who it is for.","We will handle the rest."],
    image:{ key:"purpleRoses", alt:"Bouquet of purple roses" }
  },
  reach: [
    { key:"wa",   title:"WhatsApp",  text:"The fastest way to order. We reply within the hour during opening times.", value:"+256 7XX XXX XXX" },
    { key:"tel",  title:"Call us",   text:"Talk to a gift designer about your idea.",                                  value:"+256 7XX XXX XXX" },
    { key:"mail", title:"Email",     text:"For corporate orders, events and longer briefs.",                           value:"hello@claregifts.ug" },
    { key:"ig",   title:"Instagram", text:"See our latest work and message us there.",                                 value:"@clare.gifts.ug" }
  ],
  form: {
    id:"form", title:"Send us a note",
    text:"Fill this in and we will open WhatsApp with your details ready to send. Nothing is sent until you press send there.",
    send:"Prepare my message",
    areas:["Kampala","Entebbe","Wakiso","Mukono","Jinja","Other (we will confirm)"],
    occasions:["Birthday","Anniversary","Mother's Day","Valentine's Day","Graduation","Corporate gift","Just because","Other"]
  },
  aside: {
    hoursTitle:"Opening hours",
    hours:[["Monday to Friday","8:00 to 18:00"],["Saturday","9:00 to 17:00"],["Sunday","10:00 to 15:00"]],
    areasTitle:"We deliver to", areasId:"delivery",
    areas:["Kampala","Entebbe","Wakiso","Mukono","Jinja"],
    areasNote:"Somewhere else? Ask us. We can arrange courier delivery across Uganda.",
    payTitle:"Paying",
    pay:"Mobile money, bank transfer or cash on delivery. We confirm everything on WhatsApp before we start."
  },
  faq: {
    id:"faq", title:"Good to know",
    items:[
      { q:"How fast can you deliver?",          a:"Tell us the date when you order. Within Kampala we can usually arrange same-day or next-day delivery. We confirm the exact time with you on WhatsApp." },
      { q:"Can you make something custom?",     a:"Yes. Share who it is for, their favourite colours and your budget, and we will design a bouquet, hamper or box around it, with a handwritten note if you like." },
      { q:"Can I change my order?",             a:"You can change details until we start hand-packing. Message us as early as you can and we will update it." },
      { q:"What if they do not love it?",       a:"That is our Trust Guarantee. If they do not absolutely love the unboxing moment, tell us and we will make it right." },
      { q:"Do you deliver outside Kampala?",    a:"We deliver to Entebbe, Wakiso, Mukono and Jinja, and can arrange courier across Uganda. Delivery fees depend on distance." }
    ]
  }
};
