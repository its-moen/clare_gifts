/* Shop content. Prices are PLACEHOLDERS (UGX, number). img is a key from CG.site.images.
   cat, type, occasions, colors and for feed the filters and the search. layout: std | wide | tall (mosaic view). */
CG.shop = {
  hero: {
    lines:[{ text:"Shop", size:"lg" }, { text:"Gifts", size:"xl" }],
    sub:["Boxes, bouquets, balloons and more,","hand-made in Kampala."],
    image:{ key:"lavenderBox", alt:"White gift box with a lavender ribbon" }
  },
  categories:["Bouquets & Blooms","Money Bouquets","Hampers & Boxes","Personalised Gifts"],
  types:["Bouquet","Cash gift","Gift box","Balloon"],
  occasions:["Birthday","Anniversary","Mother's Day","Valentine's Day","Graduation","Just because"],
  colors:[["red","#C0182E"],["purple","#7C3FA0"],["white","#F3EEE8"],["gold","#C9972F"],["green","#4E9B5E"],["pink","#E88FB8"],["orange","#F08A3C"]],
  sorts:[["featured","Featured"],["low","Price: low to high"],["high","Price: high to low"],["az","Name A to Z"]],
  products:[
    { img:"rosesStack",    cat:"Bouquets & Blooms",  type:"Bouquet",   occasions:["Anniversary","Valentine's Day","Just because"], colors:["red","white"],   for:["her"],       layout:"wide", title:"Red & Ivory Rose Tower",  desc:"Layered red and ivory roses, ribbon-bound.",       price:220000 },
    { img:"redBouquet",    cat:"Bouquets & Blooms",  type:"Bouquet",   occasions:["Valentine's Day","Anniversary"],               colors:["red"],           for:["her"],       layout:"std",  title:"Crimson Velvet",          desc:"Deep red roses in a midnight-navy wrap.",          price:180000 },
    { img:"purpleRoses",   cat:"Bouquets & Blooms",  type:"Bouquet",   occasions:["Birthday","Mother's Day"],                     colors:["purple"],        for:["her"],       layout:"tall", title:"Purple Reverie",          desc:"Violet roses with delicate filler blooms.",        price:200000 },
    { img:"purpleBouquet", cat:"Bouquets & Blooms",  type:"Bouquet",   occasions:["Birthday","Graduation"],                       colors:["purple"],        for:["her"],       layout:"std",  title:"Plum Whisper",            desc:"Rich purple blooms tied with a silver ribbon.",    price:190000 },
    { img:"lavenderRoses", cat:"Bouquets & Blooms",  type:"Bouquet",   occasions:["Mother's Day","Birthday"],                     colors:["purple","white"],for:["her"],       layout:"std",  title:"Lavender Dream",          desc:"Soft lilac roses in a pastel wrap.",               price:170000 },
    { img:"money1",        cat:"Money Bouquets",     type:"Cash gift", occasions:["Graduation","Birthday"],                       colors:["green"],         for:["him","her"], layout:"std",  title:"Cash Blossom Classic",    desc:"Folded notes shaped into a full bloom.",           price:150000 },
    { img:"money2",        cat:"Money Bouquets",     type:"Cash gift", occasions:["Graduation"],                                  colors:["green"],         for:["him","her"], layout:"wide", title:"Green Garden",            desc:"Fresh-green notes layered petal by petal.",        price:160000 },
    { img:"money3",        cat:"Money Bouquets",     type:"Cash gift", occasions:["Birthday","Graduation"],                       colors:["purple","white"],for:["her"],       layout:"std",  title:"Lilac Cash Fan",          desc:"A fan of notes with ivory roses.",                 price:175000 },
    { img:"goldBouquet",   cat:"Money Bouquets",     type:"Cash gift", occasions:["Birthday","Graduation","Just because"],       colors:["gold"],          for:["him"],       layout:"tall", title:"Golden Fortune",          desc:"Gold-wrapped bouquet with chocolates and notes.",  price:260000 },
    { img:"ribbonBox",     cat:"Hampers & Boxes",    type:"Gift box",  occasions:["Birthday","Just because"],                     colors:["gold"],          for:["him"],       layout:"std",  title:"Gold Ribbon Box",         desc:"Presentation box finished with a satin bow.",      price:140000 },
    { img:"lavenderBox",   cat:"Hampers & Boxes",    type:"Gift box",  occasions:["Mother's Day","Birthday"],                     colors:["purple"],        for:["her"],       layout:"std",  title:"Lavender Keepsake Box",   desc:"A hand-packed box with a lavender ribbon.",        price:130000 },
    { img:"champagne",     cat:"Hampers & Boxes",    type:"Gift box",  occasions:["Anniversary","Valentine's Day"],               colors:["pink","gold"],   for:["her","him"], layout:"wide", title:"Candlelit Celebration",   desc:"Gift box, candle and a warm glow for two.",        price:210000 },
    { img:"openBox",       cat:"Hampers & Boxes",    type:"Gift box",  occasions:["Anniversary","Valentine's Day"],               colors:["red"],           for:["her"],       layout:"std",  title:"The Reveal Box",          desc:"Our signature unboxing in crimson.",               price:195000 },
    { img:"balloonAlice",  cat:"Personalised Gifts", type:"Balloon",   occasions:["Birthday"],                                    colors:["orange"],        for:["her"],       layout:"std",  title:"My Dearest",              desc:"Named bubble balloon with orange roses.",          price:165000 },
    { img:"balloon43",     cat:"Personalised Gifts", type:"Balloon",   occasions:["Birthday"],                                    colors:["red"],           for:["her","him"], layout:"std",  title:"A Partners Love",         desc:"Birthday bubble balloon with red filler balloons.",price:155000 }
  ],
  custom:{
    title:"Don't See The One?",
    text:"Tell us who it is for and the moment you want to mark. We will design a gift around it, hand-made and delivered.",
    cta:{ label:"Ask us for a custom gift", href:"contact.html#form" }
  }
};
CG.shop.fmt = n => "UGX " + n.toLocaleString("en-US");
CG.shop.pick = titles => titles.map(t => CG.shop.products.find(p => p.title === t)).filter(Boolean);
