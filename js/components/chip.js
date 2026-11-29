/* Chip({ label, on }): filter button (aria-pressed). Select({ id, label, options, value }): labelled <select> for filters. */
CG.Chip = ({ label, on = false }) => `<button class="chip" type="button" data-filter="${label}" aria-pressed="${on}">${label}</button>`;

CG.Select = ({ id, label, options, value = "" }) =>
  `<div class="field"><label for="${id}">${label}</label><select id="${id}" name="${id}">${CG.each(options, ([v, t]) => `<option value="${v}"${v === value ? " selected" : ""}>${t}</option>`)}</select></div>`;
