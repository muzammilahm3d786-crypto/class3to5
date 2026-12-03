const detail = document.getElementById("product-detail");
const productId = new URLSearchParams(location.search).get("id");
const product = getProduct(productId);
if (product) {
  document.title = `${product.name} | Lunelle`;
  detail.innerHTML = `<div class="row g-5 align-items-center">
    <div class="col-lg-6"><img class="img-fluid rounded-4 shadow-sm w-100 detail-img" src="${product.image}" alt="${product.name}"></div>
    <div class="col-lg-6"><p class="eyebrow">${product.category}</p><h1 class="display-5 fw-bold">${product.name}</h1>
      <p class="price fs-3 my-3">${formatPrice(product.price)}</p><p class="text-secondary">${product.description}</p>
      <p class="small text-secondary"><i class="bi bi-truck me-2"></i>Delivery available across Pakistan</p>
      <div class="d-flex flex-wrap gap-2 align-items-center mt-4"><label for="detail-quantity" class="form-label mb-0 me-2">Quantity</label><input id="detail-quantity" class="form-control quantity-input" type="number" min="1" max="20" value="1">
      <button id="detail-add" class="btn btn-brand rounded-pill px-4"><i class="bi bi-bag-plus me-2"></i>Add to cart</button></div>
      <a href="shop.html" class="d-inline-block mt-4 text-brand"><i class="bi bi-arrow-left me-2"></i>Continue shopping</a>
    </div></div>`;
  document.getElementById("detail-add").addEventListener("click", () => {
    const quantity = Math.max(1, Math.min(20, Number(document.getElementById("detail-quantity").value) || 1));
    addToCart(product.id, quantity);
  });
} else {
  detail.innerHTML = `<div class="empty-state"><i class="bi bi-bag-x"></i><h2>Product not found</h2><p class="text-secondary">This product may no longer be available.</p><a href="shop.html" class="btn btn-brand rounded-pill">Back to shop</a></div>`;
}