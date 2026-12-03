const checkoutArea = document.getElementById("checkout-area");
function renderCheckout() {
  const cart = readCart();
  if (!cart.length) {
    checkoutArea.innerHTML = `<div class="empty-state"><i class="bi bi-bag"></i><h2>Nothing to checkout</h2><p class="text-secondary">Add products to your cart first.</p><a href="shop.html" class="btn btn-brand rounded-pill">Shop now</a></div>`;
    return;
  }
  const validItems = cart.map(item => ({...item, product:getProduct(item.id)})).filter(item => item.product);
  const total = validItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  checkoutArea.innerHTML = `<div class="row g-5"><div class="col-lg-7"><h2 class="h4 fw-bold mb-4">Delivery information</h2>
  <form id="checkout-form" class="row g-3"><div class="col-md-6"><label class="form-label" for="full-name">Full name</label><input class="form-control" id="full-name" required></div>
  <div class="col-md-6"><label class="form-label" for="phone">Phone number</label><input class="form-control" id="phone" type="tel" required></div>
  <div class="col-12"><label class="form-label" for="checkout-email">Email address</label><input class="form-control" id="checkout-email" type="email" required></div>
  <div class="col-12"><label class="form-label" for="address">Street address</label><input class="form-control" id="address" required></div>
  <div class="col-md-6"><label class="form-label" for="city">City</label><input class="form-control" id="city" required></div>
  <div class="col-md-6"><label class="form-label" for="postal">Postal code</label><input class="form-control" id="postal"></div>
  <div class="col-12"><label class="form-label" for="payment">Payment method</label><select class="form-select" id="payment" required><option value="">Choose payment method</option><option>Cash on Delivery</option><option>Bank Transfer (manual confirmation required)</option></select></div>
  <div class="col-12"><div class="alert alert-warning small">Demo checkout only: no payment is processed and no order is sent to a store. Connect a secure backend before accepting real orders.</div></div>
  <div class="col-12"><button class="btn btn-brand rounded-pill px-5" type="submit">Place demo order</button></div></form></div>
  <div class="col-lg-5"><div class="summary-card"><h3 class="h5 fw-bold">Your order</h3>${validItems.map(item => `<div class="d-flex justify-content-between gap-3 my-3"><span>${item.product.name} <span class="text-secondary">× ${item.quantity}</span></span><strong>${formatPrice(item.product.price * item.quantity)}</strong></div>`).join("")}<hr><div class="d-flex justify-content-between fs-5"><strong>Total</strong><strong class="price">${formatPrice(total)}</strong></div></div></div></div>`;
  document.getElementById("checkout-form").addEventListener("submit", event => {
    event.preventDefault();
    const orderNumber = "LN" + Date.now().toString().slice(-7);
    localStorage.removeItem("lunelleCart");
    updateCartCount();
    checkoutArea.innerHTML = `<div class="empty-state"><i class="bi bi-check-circle"></i><h2>Thank you for your order!</h2><p class="text-secondary">Your demo order reference is <strong>${orderNumber}</strong>.</p><p class="small text-secondary">This is a frontend demonstration. Order details have not been sent to a business.</p><a href="shop.html" class="btn btn-brand rounded-pill">Continue shopping</a></div>`;
  });
}
renderCheckout();