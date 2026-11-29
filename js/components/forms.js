/* Form pieces for the Contact page: Field, InfoCard, FaqItem, and ContactForm (validation + WhatsApp hand-off). */

/* Field({ id, name, label, type, required, options, placeholder, hint, rows, maxlength, autocomplete }) */
CG.Field = f => {
  const attrs = `id="${f.id}" name="${f.name}"${f.required ? " required" : ""}${f.autocomplete ? ` autocomplete="${f.autocomplete}"` : ""} aria-describedby="${f.id}-msg${f.hint ? ` ${f.id}-hint` : ""}"`;
  const control = f.type === "select"
    ? `<select ${attrs}><option value="">Choose...</option>${CG.each(f.options, o => `<option>${o}</option>`)}</select>`
    : f.type === "textarea"
      ? `<textarea ${attrs} rows="${f.rows || 4}"${f.maxlength ? ` maxlength="${f.maxlength}"` : ""}${f.placeholder ? ` placeholder="${f.placeholder}"` : ""}></textarea>`
      : `<input ${attrs} type="${f.type || "text"}"${f.placeholder ? ` placeholder="${f.placeholder}"` : ""}${f.type === "tel" ? ' inputmode="tel"' : ""}>`;
  return `<div class="field" data-field="${f.name}"><label for="${f.id}">${f.label}${f.required ? " <i>*</i>" : ""}</label>${control}${f.hint ? `<span class="field__hint" id="${f.id}-hint">${f.hint}</span>` : ""}<p class="field__msg" id="${f.id}-msg" aria-live="polite"></p></div>`;
};

/* InfoCard({ key, title, text, value, href }): contact method tile with a branded icon. */
CG.InfoCard = c => `<a class="info-card" href="${c.href}"${c.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""} data-reveal>${CG.SocialBadge(c.key)}<h3>${c.title}</h3><p>${c.text}</p><b>${c.value}</b></a>`;

/* FaqItem({ q, a }): native <details>, so it works without JS. */
CG.FaqItem = i => `<details data-reveal><summary>${i.q}</summary><p>${i.a}</p></details>`;

CG.ContactForm = {
  html(d) {
    const f = CG.contactFields(d);
    return `<form class="form" id="${d.id}-form" novalidate>
      <div class="form__row">${CG.Field(f.name)}${CG.Field(f.phone)}</div>
      <div class="form__row">${CG.Field(f.occasion)}${CG.Field(f.area)}</div>
      ${CG.Field(f.date)}${CG.Field(f.message)}
      <button class="btn btn--pink form__send" type="submit">${d.send}</button>
    </form><div id="${d.id}-result" role="status" aria-live="polite"></div>`;
  },
  init(d) {
    const form = CG.$(`${d.id}-form`); if (!form) return;
    const fields = CG.contactFields(d);
    const rules = {
      name:     v => (v.trim().length < 2 ? "Please enter your name." : v.trim().length > 60 ? "That name is too long." : ""),
      phone:    v => (/^\+?\d{9,15}$/.test(v.replace(/[\s\-()]/g, "")) ? "" : "Enter a phone number with 9 to 15 digits, e.g. +256 7XX XXX XXX."),
      occasion: v => (v ? "" : "Pick an occasion."),
      area:     v => (v ? "" : "Pick a delivery area."),
      date:     v => { if (!v) return ""; const t = new Date(); const today = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; return v < today ? "Choose today or a later date." : ""; },
      message:  v => (v.length > 500 ? "Please keep it under 500 characters." : "")
    };
    const check = name => {
      const f = fields[name], el = CG.$(f.id), msg = rules[name](el.value);
      CG.$(`${f.id}-msg`).textContent = msg;
      el.closest(".field").classList.toggle("field--error", !!msg);
      el.setAttribute("aria-invalid", String(!!msg));
      return !msg;
    };
    Object.keys(fields).forEach(n => { const el = CG.$(fields[n].id); el.addEventListener("blur", () => check(n)); el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") check(n); }); });
    CG.$(fields.date.id).min = new Date().toISOString().slice(0, 10);

    form.addEventListener("submit", e => {
      e.preventDefault();
      const bad = Object.keys(fields).filter(n => !check(n));
      if (bad.length) { CG.$(fields[bad[0]].id).focus(); return; }
      const val = n => CG.$(fields[n].id).value.trim();
      const msg = [`Hello Clare Gifts, I would like to order a gift.`, `Name: ${val("name")}`, `Phone: ${val("phone")}`, `Occasion: ${val("occasion")}`, `Delivery area: ${val("area")}`,
        val("date") ? `Delivery date: ${val("date")}` : "", val("message") ? `Details: ${val("message")}` : ""].filter(Boolean).join("\n");
      const link = CG.waLink(msg), ready = link !== "#";
      CG.$(`${d.id}-result`).innerHTML = `<div class="form__result"><strong>Your message is ready.</strong> Send it to us on WhatsApp and we will reply to confirm.<p>${msg.replace(/</g, "&lt;")}</p>
        <a class="btn btn--pink" href="${link}" target="_blank" rel="noopener">Open WhatsApp</a><button class="btn btn--pill" type="button" id="${d.id}-copy">Copy message</button>
        ${ready ? "" : '<div class="form__note">WhatsApp number not set yet: add it in js/data/site.js (whatsappNumber).</div>'}</div>`;
      CG.$(`${d.id}-copy`).addEventListener("click", ev => { (navigator.clipboard ? navigator.clipboard.writeText(msg) : Promise.reject()).then(() => ev.target.textContent = "Copied", () => ev.target.textContent = "Select and copy above"); });
      CG.$(`${d.id}-result`).scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
};
/* Field definitions live here so html() and init() agree; ids are unique per page. */
CG.contactFields = d => ({
  name:     { id:"contact-name",     name:"name",     label:"Your name",        type:"text", required:true, autocomplete:"name", placeholder:"Alex Namusoke" },
  phone:    { id:"contact-phone",    name:"phone",    label:"Phone / WhatsApp", type:"tel",  required:true, autocomplete:"tel", placeholder:"+256 7XX XXX XXX" },
  occasion: { id:"contact-occasion", name:"occasion", label:"Occasion",         type:"select", required:true, options:d.occasions },
  area:     { id:"contact-area",     name:"area",     label:"Delivery area",    type:"select", required:true, options:d.areas },
  date:     { id:"contact-date",     name:"date",     label:"Delivery date",    type:"date", hint:"Optional. Tell us if it is urgent." },
  message:  { id:"contact-message",  name:"message",  label:"Tell us about the gift", type:"textarea", rows:4, maxlength:500, placeholder:"Who is it for, colours they love, a note to include..." }
});
