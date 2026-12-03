// Shared navigation/footer and cart helpers are reused by every page (DRY).
const header = document.getElementById("site-header");
if (header) {
  header.innerHTML = `<nav class="navbar navbar-expand-lg bg-white sticky-top shadow-sm"><div class="container py-2">
    <a class="navbar-brand text-brand" href="index.html">LUNELLE</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav mx-auto gap-lg-3">
      <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li><li class="nav-item"><a class="nav-link" href="shop.html">Shop</a></li>
      <li class="nav-item"><a class="nav-link" href="about.html">About Us</a></li><li class="nav-item"><a class="nav-link" href="contact.html">Contact</a></li>
    </ul><a class="btn btn-outline-dark rounded-pill px-3" href="cart.html"><i class="bi bi-bag me-2"></i>Cart <span class="badge text-bg-dark ms-1" id="cart-count">0</span></a></div>
  </div></nav>`;
}
const footer = document.getElementById("site-footer");
if (footer) {
  footer.innerHTML = `<footer class="site-footer py-5"><div class="container"><div class="row g-4">
    <div class="col-md-5"><a class="navbar-brand text-white" href="index.html">LUNELLE</a><p class="text-white-50 mt-2 mb-0">The finishing touch to every story.</p></div>
    <div class="col-6 col-md-3"><h6>Explore</h6><ul class="list-unstyled footer-links"><li><a href="shop.html">Shop all</a></li><li><a href="about.html">About us</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div class="col-6 col-md-4"><h6>Customer care</h6><ul class="list-unstyled footer-links"><li><a href="cart.html">Shopping cart</a></li><li><a href="checkout.html">Checkout</a></li><li><span class="text-white-50">Delivery across Pakistan</span></li></ul></div>
  </div><hr class="border-secondary mt-4"><p class="small text-white-50 text-center mb-0">© 2026 Lunelle. Demo storefront.</p></div></footer>`;
}
function readCart() {
  try { return JSON.parse(localStorage.getItem("lunelleCart")) || []; }
  catch (error) { return []; }
}
function saveCart(cart) {
  localStorage.setItem("lunelleCart", JSON.stringify(cart));
  updateCartCount();
}
function addToCart(productId, quantity = 1) {
  const product = getProduct(productId);
  if (!product) return;
  const cart = readCart();
  const found = cart.find(item => item.id === productId);
  if (found) found.quantity += quantity;
  else cart.push({id: productId, quantity});
  saveCart(cart);
  showToast(`${product.name} added to your cart.`);
}
function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = readCart().reduce((sum, item) => sum + item.quantity, 0);
}
function showToast(message) {
  let toast = document.getElementById("store-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "store-toast";
    toast.className = "store-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(window.__lunelleToastTimer);
  window.__lunelleToastTimer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}
document.addEventListener("click", event => {
  const button = event.target.closest(".add-to-cart");
  if (button) addToCart(button.dataset.productId, 1);
});
updateCartCount();