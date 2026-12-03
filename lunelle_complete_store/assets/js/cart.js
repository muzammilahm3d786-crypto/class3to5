const cartContent = document.getElementById("cart-content");
function renderCart() {
  const cart = readCart();
  if (!cart.length) {
    cartContent.innerHTML = `<div class="empty-state"><i class="bi bi-bag"></i><h2>Your cart is empty</h2><p class="text-secondary">You haven't added anything yet.</p><a href="shop.html" class="btn btn-brand rounded-pill px-4">Start shopping</a></div>`;
    return;
  }
  let subtotal = 0;
  const rows = cart.map(item => {
    const product = getProduct(item.id);
    if (!product) return "";
    const lineTotal = product.price * item.quantity;
    subtotal += lineTotal;
    return `<div class="cart-row row align-items-center g-3 py-3 border-bottom">
      <div class="col-3 col-md-2"><img class="cart-thumb" src="${product.image}" alt="${product.name}"></div>
      <div class="col-9 col-md-4"><a class="fw-bold text-dark text-decoration-none" href="product.html?id=${product.id}">${product.name}</a><div class="small text-secondary">${product.category}</div><div class="price">${formatPrice(product.price)}</div></div>
      <div class="col-6 col-md-3"><label class="small text-secondary" for="qty-${product.id}">Quantity</label><input class="form-control form-control-sm cart-quantity" id="qty-${product.id}" data-id="${product.id}" type="number" min="1" max="20" value="${item.quantity}"></div>
      <div class="col-4 col-md-2 text-md-end fw-bold">${formatPrice(lineTotal)}</div>
      <div class="col-2 col-md-1 text-end"><button class="btn btn-sm btn-outline-danger remove-item" data-id="${product.id}" aria-label="Remove ${product.name}"><i class="bi bi-trash"></i></button></div>
    </div>`;
  }).join("");
  cartContent.innerHTML = `<div class="row g-5"><div class="col-lg-8"><div class="d-flex justify-content-between align-items-center mb-2"><h2 class="h4 fw-bold mb-0">Your items</h2><button id="clear-cart" class="btn btn-link text-danger p-0">Clear cart</button></div>${rows}<a href="shop.html" class="text-brand d-inline-block mt-4"><i class="bi bi-arrow-left me-2"></i>Continue shopping</a></div>
  <div class="col-lg-4"><div class="summary-card"><h3 class="h5 fw-bold">Order summary</h3><div class="d-flex justify-content-between my-3"><span class="text-secondary">Subtotal</span><strong>${formatPrice(subtotal)}</strong></div><div class="d-flex justify-content-between mb-3"><span class="text-secondary">Delivery</span><span class="small text-secondary">Calculated later</span></div><hr><div class="d-flex justify-content-between fs-5"><strong>Total</strong><strong class="price">${formatPrice(subtotal)}</strong></div><p class="small text-secondary mt-2">Delivery charges, if any, are not included in this demo.</p><a href="checkout.html" class="btn btn-brand w-100 rounded-pill mt-3">Proceed to checkout</a></div></div></div>`;
  document.querySelectorAll(".cart-quantity").forEach(input => input.addEventListener("change", () => {
    const value = Math.max(1, Math.min(20, Number(input.value) || 1));
    const updated = readCart().map(item => item.id === input.dataset.id ? {...item, quantity:value} : item);
    saveCart(updated); renderCart();
  }));
  document.querySelectorAll(".remove-item").forEach(button => button.addEventListener("click", () => {
    saveCart(readCart().filter(item => item.id !== button.dataset.id)); renderCart();
  }));
  document.getElementById("clear-cart").addEventListener("click", () => { saveCart([]); renderCart(); });
}
renderCart();