# Lunelle — Complete Multi-page Ladies Accessories Store

A responsive frontend storefront built with HTML5, Bootstrap 5.3 and vanilla JavaScript.

## Pages included
- `index.html` — Home page
- `shop.html` — Product listing, search and category filter
- `product.html?id=...` — Separate product detail page, driven by product ID
- `about.html` — About Us
- `contact.html` — Contact page with demo form
- `cart.html` — Shopping cart with quantity update, remove and clear options
- `checkout.html` — Demo checkout form

## Run the website
1. Extract the ZIP archive.
2. Open `index.html` in a modern browser.
3. Keep the folder structure unchanged.
4. An internet connection is required for Bootstrap CDN files, Bootstrap Icons and sample product photos.

If your browser restricts local storage or scripts when opening files directly, run the folder with VS Code Live Server.

## Working cart
- Add products from the shop grid or product details page.
- Cart data is saved in browser `localStorage`.
- Cart count is shown in the navigation.
- Change quantities, remove products, or clear the cart.
- Cart remains saved while navigating between pages and after refreshing the same browser.

## DRY approach
- Product information is stored once in `assets/js/products.js`.
- Shared navigation and footer are generated once in `assets/js/common.js` and reused by all pages.
- Cart functions (`readCart`, `saveCart`, `addToCart`, `updateCartCount`) are centralized in `assets/js/common.js`.
- Shared styling and theme variables are in `assets/css/style.css`.
- Bootstrap's grid, cards, buttons, forms and spacing utilities are reused across pages.

## Important: demo storefront, not production commerce
The shopping cart works in the browser, but this is a frontend-only project. Checkout currently creates a demo confirmation only. It does not process payments, send orders to a business, reserve stock, or store customer data on a server. Contact form is also a demo. To accept real orders/payments, add a secure backend, database, order management, validation, and a payment provider integration. Never collect card details in this static frontend.

## Customizing products
Edit the `PRODUCTS` array in `assets/js/products.js`. Each product has an `id`, `name`, `category`, `price`, `image`, and `description`. Product detail links use the product ID.
