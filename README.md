# Clare Gifts: static site

Open `loader.html` (it links to `index.html`) in any browser. No build step and no server needed.

## Pages
| File | What it is | Links to |
|---|---|---|
| `loader.html` | Loader screen (static) | Home |
| `index.html` | Home (pink) | About (via Contact), Shop (`#shop` for now) |
| `about.html` | About (teal), sits under Contact | Home |

## Folder map
```
css/
  tokens.css        colours, spacing, px type sizes per breakpoint (1440+, 1024-1439, 768-1023, 320-767)
  base.css          reset and helpers (.sc .serif .cap)
  components.css    header, buttons, hero, card, panel, rule, footer
  home.css / about.css / loader.css    page layouts only
js/
  data/             ALL content: site.js (nav, footer, image paths), home.js, about.js, icons.js, brand.js
  components/       icon, button, header, footer, card, hero, sections (Step, Stat, PromiseCol, EngCol...)
  pages/            home.js, about.js, loader.js: compose components with data
  lib/dom.js        mount / each / img helpers
assets/images/      optimised .webp photos
```

## Everyday edits
- **Change text or a link:** edit the matching file in `js/data/`.
- **Add a product card:** add an object to `CG.home.remember.cards` or `CG.home.moment.cards`, and add its image path under `images` in `js/data/site.js`.
- **Add a nav item or footer link:** `CG.site.nav` or `CG.site.footer`.
- **Add an icon:** `js/data/icons.js`, then `CG.Icon("name")`.
- **New page:** copy `about.html`, change the stylesheet and scripts, add a `js/data/<page>.js` and `js/pages/<page>.js`.
- **Resize type:** change the px values in `css/tokens.css`.

## Notes
- Scripts are plain `<script>` files (not ES modules) so the pages work when opened straight from disk.
- Fonts load from Google Fonts: Playfair Display, Playfair Display SC, Poiret One, Poppins.
- Shop and the support links are placeholders (`#shop`, `#`) until those pages exist.
