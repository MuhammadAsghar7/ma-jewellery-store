# M.A. Jewellery project instructions

## Project overview

This is a static, multi-page jewellery storefront designed for GitHub Pages. It uses plain HTML, CSS and vanilla JavaScript only.

## Files and conventions

- `index.html`, `products.html` and `cart.html` are separate, directly linked pages.
- Keep all shared presentation in `style.css` and all interactive behavior in `script.js`.
- Use relative page links and asset URLs so the site works when published from a GitHub Pages project subpath.
- Preserve responsive layouts, accessible labels, semantic HTML and keyboard-visible focus states.
- The catalogue in `script.js` is the source of truth for product names, categories, prices and images.
- Cart data is stored in browser `localStorage`; the WhatsApp order handoff must include line items, customer details and the full total.
- Do not add frameworks, libraries, build steps, or server-side dependencies.

## Validation

Check all three pages at desktop and mobile widths. Verify navigation, search, category filtering, adding/removing/changing cart quantities, totals, and the required fields in the WhatsApp order form.
