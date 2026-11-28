/* About page content. Step positions are in the original 1440px design space (x, y). */
CG.about = {
  hero: {
    lines:[{ text:"Closer", size:"xl" }, { text:"Than", size:"lg" }, { text:"Ever", size:"lg" }],
    sub:["Gifts that Whisper Unspoken Emotions","A masterclass in presentation."],
    cta:{ label:"shop Now", href:"#shop" },
    image:{ key:"purpleRoses", alt:"Bouquet of purple roses" }
  },
  qa: {
    title:"Quality Assurance", y0:1040,
    steps:[
      { n:1, icon:"boxes", title:"Selection & Discovery", text:"Find Hand Packaged Sensory Hampers Expertly Paired To Your Exact Milestone.",                  at:{ title:[25,1403],  text:[111,1438,270], num:[40,1470],   node:[138,1645] } },
      { n:2, icon:"cube",  title:"Pure Customization",    text:"Every Box Is Hand Packed With Premium Goods And Finished With A Handwritten Note.",           at:{ title:[361,1589], text:[446,1616,240], num:[628,1525],  node:[602,1406] } },
      { n:3, icon:"gift",  title:"Secure Delivery",       text:"Secure, Elegant, And Temperature-Controlled Packaging Ensuring A Flawless Arrival.",          at:{ title:[828,1350], text:[848,1376,254], num:[707,1279],  node:[944,1541] } },
      { n:4, icon:"card",  title:"Unboxing Moment",       text:"Capturing The Perfect Unboxing Moment That Turns First-Time Gifts Into Unbreakable Bonds.",   at:{ title:[1209,1319],text:[1176,1355,250],num:[1290,1112], node:[1370,1082] } }
    ]
  },
  intro: {
    title:"We turn physical distance into unbreakable bonds",
    copy:"Whether you are bridging the gap with a lifelong partner, celebrating a milestone from afar, or securing a critical client relationship, we craft sensory unboxing experiences engineered to deliver pure joy. Discover the gold standard of trusted, premium gifting.",
    cta:{ label:"Our Story & Process", href:"#" }
  },
  stats:[
    { label:"Moments bridged",       value:"1,200+" },
    { label:"Customer return rate",  value:"94%" },
    { label:"Hand curated elements", value:"100%" },
    { label:"Smile & joy guarantee", value:"5", icon:"star" }
  ],
  moment: {
    bg:"balloon43", caption:"That Moment",
    fan:["lavenderRoses","redBouquet","goldBouquet","redBouquet","purpleBouquet"],   // slots c1..c5; c3 is the centre image
    texts:[
      { pos:"tr", title:"Handcrafted Senses",  text:"From velvet petals to rich, artisan aromas, we curate premium sensory items designed to speak when words fall short.", stat:"100%" },
      { pos:"bl", title:"Securing Connection", text:"Experience a 98% satisfaction rate in every delivery. We hand-bind and ship flawlessly to ensure your physical presence is felt across any distance.", stat:"98%" }
    ]
  },
  eng: {
    title:"Engineered with purpose", watermark:"CLARE<br>GIFTS",
    cols:[
      { title:"The Business & Vision",  text:"Designed and curated as the premier digital bridge for modern relationships, combining premium sensory gifting with flawless user experiences", cta:"Developer Team", href:"#" },
      { title:"The Development & Tech", text:"Designed and curated as the premier digital bridge for modern relationships, combining premium sensory gifting with flawless user experiences", cta:"Developer Team", href:"#" }
    ]
  }
};
