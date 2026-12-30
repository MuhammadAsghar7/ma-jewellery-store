# M.A. Jewellery

A responsive multi-page necklace storefront made with HTML, CSS and vanilla JavaScript. Product and cart data stay in the browser; submitting the order form opens WhatsApp with the full order details prefilled for **923436072011**.

## Test locally

1. Open `index.html` in a browser, or start a simple local static server from this folder (for example, `python -m http.server 8000`).
2. Visit `http://localhost:8000` if using the server.
3. Open **Shop necklaces**, try the search and category filter, and add an item to the bag.
4. On **Your bag**, check the quantities and total, then try the quantity and remove controls.
5. Fill in the name, phone and delivery address and submit. WhatsApp should open with your order and total ready to send.
6. Resize the browser or use its mobile device preview to check the responsive layout.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the site files, keeping `.github/copilot-instructions.md` in place.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select the `main` branch and `/ (root)` folder. Save.
4. Wait for the Pages deployment to finish, then open the URL shown in the Pages settings.

This is a static site: it needs no build step. Product photography and web fonts load from external image and font hosts, so an internet connection is needed for those assets. Replace the WhatsApp placeholder number in `script.js` with the store's live number before accepting real orders.
