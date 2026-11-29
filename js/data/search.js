/* Search vocabulary: words people type mapped to product fields. Add words here to teach the search new terms.
   kind: type | occasion | recipient | color. key must match the value used on products in data/shop.js. */
CG.search = {
  placeholders:["balloons for a birthday","red roses for her","a money bouquet for graduation","a hamper for mum","something for our anniversary","purple flowers"],
  popular:[
    { label:"Birthday balloons",   q:"birthday balloon" },
    { label:"Red roses",           q:"red roses" },
    { label:"Money bouquets",      q:"money bouquet" },
    { label:"Hampers & boxes",     q:"gift box hamper" },
    { label:"Anniversary gifts",   q:"anniversary" }
  ],
  vocab:[
    { kind:"type", key:"Balloon",   words:["balloon","balloons","bubble","helium","floating"] },
    { kind:"type", key:"Bouquet",   words:["flower","flowers","bouquet","bouquets","rose","roses","bloom","blooms","floral","petals"] },
    { kind:"type", key:"Cash gift", words:["money","cash","notes","ugx","dollars","fortune","wallet"] },
    { kind:"type", key:"Gift box",  words:["box","boxes","hamper","hampers","basket","keepsake","package","packages","candle","champagne"] },
    { kind:"occasion", key:"Birthday",        words:["birthday","bday","turning","born"] },
    { kind:"occasion", key:"Anniversary",     words:["anniversary","years together","wedding"] },
    { kind:"occasion", key:"Mother's Day",    words:["mother","mothers","mum","mom","mama"] },
    { kind:"occasion", key:"Valentine's Day", words:["valentine","valentines","romantic","romance","love"] },
    { kind:"occasion", key:"Graduation",      words:["graduation","graduate","graduating","degree","congratulations"] },
    { kind:"occasion", key:"Just because",    words:["thanks","thank","sorry","apology","miss","surprise","because"] },
    { kind:"recipient", key:"her", words:["her","wife","girlfriend","mum","mother","sister","woman","lady","daughter"] },
    { kind:"recipient", key:"him", words:["him","husband","boyfriend","dad","father","brother","man","son","boss"] },
    { kind:"color", key:"red",    words:["red","crimson","ruby","scarlet"] },
    { kind:"color", key:"purple", words:["purple","violet","lilac","lavender","plum"] },
    { kind:"color", key:"white",  words:["white","ivory","cream"] },
    { kind:"color", key:"gold",   words:["gold","golden"] },
    { kind:"color", key:"green",  words:["green"] },
    { kind:"color", key:"pink",   words:["pink","blush","rose gold"] },
    { kind:"color", key:"orange", words:["orange","coral"] }
  ]
};
