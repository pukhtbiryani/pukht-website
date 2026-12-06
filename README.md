# Pukht. | Static restaurant website

A responsive, dependency-free website built with HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` directly, or run a local server for full SVG and clipboard support:

```sh
python -m http.server 8000
```

Visit http://localhost:8000. No build or installation is needed. Deploy the folder to any static host (GitHub Pages, Netlify, Vercel, or your own server).

## Structure

- `index.html`: navigation, landing page, story, menu, portion guide, visit details, FAQs and footer.
- `css/style.css`: responsive design, brand colours, layout and accessible states.
- `js/menu.js`: seven menu groups, dish descriptions, options and serving volumes.
- `js/app.js`: category filters, live search, vegetarian filter, dish selection dialogs, quantities and local meal list.
- `assets/`: poster-derived WebP photos, custom vector illustrations, favicon and printable menu.

## Before publishing

The supplied menu is a draft and contains no prices. Confirm prices, dish names, serving sizes, diet labels (including rice preparation and sauces), and starter choices for the combos. The site standardizes obvious spelling variants (Fired Rice → Fried Rice, Jerra → Jeera, rayta → raita). Combo variants have not been invented. The meal list is local only; it does not transmit orders, take payment, or make reservations.

Add the verified restaurant address, hours, phone, social links, ordering links, and optional delivery/reservation integrations in `index.html`. Replace poster-derived food imagery with actual restaurant photography when available. Update the printable menu in `assets/menu-print.html` when the menu changes. All artwork and photos used here are local; no runtime internet dependencies.

## Version 2
- Restaurant address, contact number, hours, Google Maps directions and click-to-call.
- Hero uses a real animated GIF (60 frames, seamless procedural steam, 4.8-second repeat) with no pillars. Still image for reduced-motion users.
- Philosophy carousel: biryani, Chicken 65, Schezwan fried rice; auto-advance every five seconds, arrows, numbered controls, touch swipe, keyboard and pause. Dish links select the relevant menu category and scroll to the exact item.
- Layered with flavour now appears after the menu. Existing meal list and menu functionality retained.
- Food imagery is illustrative; replace with restaurant photography when available. No live checkout or order submission. Prices remain unprovided.
