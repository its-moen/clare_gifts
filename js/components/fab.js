/* Fab(): floating WhatsApp button (every page) + back-to-top (appears after scrolling).
   CG.mountFab() appends it to <body>. */
CG.Fab = () =>
  `<div class="fab" id="fab">
    <button class="fab__top" type="button" aria-label="Back to top">${CG.Icon("up")}</button>
    <a class="fab__wa" href="${CG.waLink()}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><img src="${CG.img("whatsapp")}" alt=""><span>Chat on WhatsApp</span></a>
  </div>`;
CG.mountFab = () => document.body.insertAdjacentHTML("beforeend", CG.Fab());
