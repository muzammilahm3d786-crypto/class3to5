const grid = document.getElementById("shop-products");
const searchInput = document.getElementById("product-search");
const categorySelect = document.getElementById("category-filter");
const countLabel = document.getElementById("product-count");
function renderShop() {
  if (!grid) return;
  const term = (searchInput.value || "").trim().toLowerCase();
  const category = categorySelect.value;
  const matches = PRODUCTS.filter(product =>
    (category === "All" || product.category === category) &&
    (product.name.toLowerCase().includes(term) || product.category.toLowerCase().includes(term))
  );
  grid.innerHTML = matches.length ? matches.map(productCard).join("") :
    `<div class="col-12"><div class="empty-state"><i class="bi bi-search"></i><h4>No products found</h4><p class="text-secondary mb-0">Try another search or category.</p></div></div>`;
  countLabel.textContent = `${matches.length} product${matches.length === 1 ? "" : "s"} found`;
}
searchInput.addEventListener("input", renderShop);
categorySelect.addEventListener("change", renderShop);
const requestedCategory = new URLSearchParams(location.search).get("category");
if (requestedCategory && [...categorySelect.options].some(option => option.value === requestedCategory || option.text === requestedCategory)) categorySelect.value = requestedCategory;
renderShop();