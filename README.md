# Clare Gifts: static site (checkpoint 4)

Open `index.html` in any browser. No build step and no server needed.
The loader (logo spinner) shows once per browser session; add `?loader` to any URL to see it again.

## Pages
| File | What it is |
|---|---|
| `index.html` | Home: full-screen hero (title + subtitle over a slideshow video, rose as backup), Premium Luxury, purple showcase, gift rows, find-a-gift search band, trust, process (scroll-driven), story + stats, engineered, footer |
| `shop.html` | Shop (violet hero with a gift box): search, category chips, type / occasion / colour / sort filters, Mosaic or Grid layout, URL-shareable state |
| `contact.html` | Contact: reach-us cards, validated order form (hands off to WhatsApp; pre-filled from `?gift=`), hours, delivery areas, FAQ |

## Folder map
```
css/    tokens (colours, px type scale per breakpoint), base (reset, skeleton shimmer, reveal), chrome (glass nav, footer, socials, floating buttons),
        components (buttons, hero, search, card, chips, promise), forms, loader, home, story, shop, contact
js/
  data/        ALL content: site.js, home.js, shop.js (products + filters), search.js (search vocabulary), contact.js, icons.js, brand.js
  components/  header, hero, search, card, chip (+Select), loader, fab, footer, social, forms, sections, process, showcase, button, icon
  lib/         dom.js, motion.js (nav dim/return, progress bar, parallax, reveal, image skeletons)
  pages/       home.js, shop.js, contact.js
assets/images/ photos (.webp)     assets/video/hero.mp4  placeholder loop
```

## Replace before launch
- `assets/video/hero.mp4`: placeholder slideshow loop (three panels, crossfades, slow zoom) made from your gift photos. Drop in your own footage at the same path (or change `video` in `js/data/home.js`). The rose image shows until the video is playing.
- `js/data/site.js`: `whatsappNumber` (WhatsApp links stay inactive until set), phone, email, social handles.
- `js/data/shop.js`: prices (UGX numbers), product names and descriptions.
- `js/data/contact.js`: hours, delivery areas, payment text, FAQ answers.

## Everyday edits
- **Add a product:** one object in `CG.shop.products` (`layout`: std | wide | tall controls its size in Mosaic view); image path in `site.js`.
- **Teach the search a word:** add it to `CG.search.vocab` in `js/data/search.js`.
- **Home card rows:** `picks` in `js/data/home.js` are product titles from `shop.js`.
- **Type sizes:** `css/tokens.css`.

## Behaviour notes
- Nav: fixed white glass with dark-purple text and three tabs; shrinks on scroll; dims while scrolling down; returns on hover, tap/press, keyboard focus or scroll up.
- Loader: four logo pieces swap one at a time; the ribbon bar lifts 2x as far as the pieces; waits for fonts and the images in view; opens the box on completion.
- Process: wide screens draw the curve left to right while the section pins; narrower screens get a vertical wave in the left gutter, drawn top to bottom as you scroll.
- Search (find-a-gift band on Home, and on Shop): reads gift type, occasion, recipient and colour, explains what it understood, suggests products and refinements, and offers a custom-gift route. No network needed.
- Layout switches at 1200px (full compositions above, stacked below). Motion respects `prefers-reduced-motion`.
- Plain `<script>` files (no ES modules) so pages work from disk.
