const featured = document.getElementById("featured-products");
if (featured) featured.innerHTML = PRODUCTS.filter(product => product.featured).map(productCard).join("");