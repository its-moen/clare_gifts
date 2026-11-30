/* Home page content. Add or edit cards, copy and links here; js/pages/home.js renders them. */
CG.home = {
  hero: {
    lines:[{ text:"Unbreakable", size:"lg" }, { text:"Bonds", size:"xl" }],
    sub:["Built to outlast any distance."],
    rose:{ key:"rosesStack", alt:"Bouquet of red and white roses" },          // backup background until the video plays
    video:"assets/video/hero.mp4",                                           // slideshow loop of the gift photos; replace with your own footage (same path)
  },
  finder: { title:"Not sure what to give?", text:"Tell us the moment, the person or the colour and we will find the gift.", placeholder:"Search gifts: balloons, roses, hampers..." },
  respect: { tag:"Deep <b>RESPECT</b>", note:"Experience the power of premium presentation.", img:"ribbonBox", alt:"Gift box with gold ribbon" },
  lux: { title:"Premium Luxury", sub:"Uncompromising quality for the people who matter.", img:"lavenderBox", alt:"White gift box with lavender ribbon", sparks:14 },
  remember: {
    title:"The Easiest Way To Show You Remember",
    copy:"Give Them A Reason To Smile Today. Our Vibrant, Meticulously Paired Collections Transform Standard Celebrations Into Unforgettable Memories, Proving That You Are Closer Than Ever, No Matter What.",
    picks:["Cash Blossom Classic","Green Garden","Lilac Cash Fan"]       // titles from data/shop.js
  },
  moment: {
    lead:"That Breathtaking Second They Lift The Lid And Realize You Remembered",
    img:"champagne", alt:"Gift box beside champagne glasses and candlelight",
    title:"CAPTURE THE MOMENT THEY FEEL CHOSEN.",
    picks:["My Dearest","A Partners Love"]                                // titles from data/shop.js
  },
  trust: {
    bg:"openBox", alt:"Open red gift box with a white lid and red bow",
    title:"FOR RELATIONSHIPS MEANT TO LAST",
    left:"In A World Of Cheap Lookalikes, We Stand Apart As The Definitive Dealer Of Premium Care Packages",
    word:"TRUST",
    right:"No Broken Promises, No Missed Deadlines Just Absolute Reliability",
    end:"Every Gesture Should Be A Masterpiece."
  },

  /* Process: positions (x, y) are in the original 1440px design space. */
  process: {
    title:"Quality Assurance", y0:1040,
    steps:[
      { n:1, icon:"boxes", title:"Selection & Discovery", text:"Find Hand Packaged Sensory Hampers Expertly Paired To Your Exact Milestone.",                at:{ title:[25,1403],   text:[111,1438,270],  num:[40,1470],   node:[138,1645] } },
      { n:2, icon:"cube",  title:"Pure Customization",    text:"Every Box Is Hand Packed With Premium Goods And Finished With A Handwritten Note.",         at:{ title:[361,1589],  text:[446,1616,240],  num:[628,1525],  node:[602,1406] } },
      { n:3, icon:"gift",  title:"Secure Delivery",       text:"Secure, Elegant, And Temperature-Controlled Packaging Ensuring A Flawless Arrival.",        at:{ title:[828,1350],  text:[848,1376,254],  num:[707,1279],  node:[944,1541] } },
      { n:4, icon:"card",  title:"Unboxing Moment",       text:"Capturing The Perfect Unboxing Moment That Turns First-Time Gifts Into Unbreakable Bonds.", at:{ title:[1209,1319], text:[1176,1355,250], num:[1290,1112], node:[1370,1082] } }
    ]
  },
  intro: {
    title:"We turn physical distance into unbreakable bonds",
    copy:"Whether you are bridging the gap with a lifelong partner, celebrating a milestone from afar, or securing a critical client relationship, we craft sensory unboxing experiences engineered to deliver pure joy. Discover the gold standard of trusted, premium gifting."
  },
  stats:[
    { label:"Moments bridged",       value:"1,200+" },
    { label:"Customer return rate",  value:"94%" },
    { label:"Hand curated elements", value:"100%" },
    { label:"Smile & joy guarantee", value:"5", icon:"star" }
  ],
  showcase: {
    bg:"balloon43", caption:"That Moment",
    fan:[                      // slots c1..c5; c3 is the large centre card
      { img:"lavenderRoses", label:"Lavender Dream" },
      { img:"redBouquet",    label:"Crimson Velvet" },
      { img:"goldBouquet",   label:"Golden Fortune" },
      { img:"purpleRoses",   label:"Purple Reverie" },
      { img:"purpleBouquet", label:"Plum Whisper" }
    ],
    texts:[
      { pos:"tr", title:"Handcrafted Senses",  text:"From velvet petals to rich, artisan aromas, we curate premium sensory items designed to speak when words fall short.", stat:"100%" },
      { pos:"bl", title:"Securing Connection", text:"Experience a 98% satisfaction rate in every delivery. We hand-bind and ship flawlessly to ensure your physical presence is felt across any distance.", stat:"98%" }
    ]
  },
  eng: {
    title:"Engineered with purpose", watermark:"CLARE<br>GIFTS",
    text:"Designed and curated as the premier digital bridge for modern relationships, combining premium sensory gifting with flawless user experiences.",
    cta:{ label:"Meet the team", href:"#" }
  }
};
