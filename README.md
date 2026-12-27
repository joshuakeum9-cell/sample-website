# Sample website

A plain website with no build step. Open `index.html` through any web server, or host the folder as it is.

- `index.html`: the page shell
- `style.css`: colors, type and layout
- `text.js`: every word on the site, in Korean, plus a full English version that is switched off
- `app.js`: pages, cart and popups
- `images.js`: photo list
- `img/`: photos and logos

The cart is a demo. No orders, payments or logins happen here.

## Turning English back on

In `app.js`, change `const ENGLISH=false` on the second line to `const ENGLISH=true`. The English button and every English page come back.

## Night mode

When a phone or computer is set to dark, the site shows its own night version. The colours are in the "night mode" part at the end of `style.css`, and the photos whose names start with `n_` are used in place of the originals.
