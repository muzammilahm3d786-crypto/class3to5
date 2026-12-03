// Central product catalogue: update product information here once (DRY).
const PRODUCTS = [
  {id:"necklace-01", name:"Golden Hour Necklace", category:"Jewellery", price:2450, image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85", description:"A delicate gold-tone necklace that adds a soft, polished finish to everyday outfits.", featured:true},
  {id:"bag-01", name:"Everyday Shoulder Bag", category:"Bags", price:4800, image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85", description:"A versatile shoulder bag designed to complement both casual and dressed-up looks.", featured:true},
  {id:"shades-01", name:"Weekend Shades", category:"Sunglasses", price:1950, image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=85", description:"A timeless pair of sunglasses for sunny days and effortless styling.", featured:true},
  {id:"earrings-01", name:"Pearl Drop Earrings", category:"Jewellery", price:1750, image:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85", description:"Elegant pearl-inspired drop earrings for a graceful finishing touch.", featured:true},
  {id:"bracelet-01", name:"Golden Link Bracelet", category:"Jewellery", price:2150, image:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1000&q=85", description:"A simple statement bracelet that layers beautifully with your favourites."},
  {id:"bag-02", name:"Mini Evening Clutch", category:"Bags", price:3250, image:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85", description:"A compact clutch for dinners, celebrations and special occasions."},
  {id:"hair-01", name:"Satin Hair Bow", category:"Hair Accessories", price:850, image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85", description:"A soft satin-inspired hair accessory for a charming everyday look."},
  {id:"ring-01", name:"Minimal Stack Ring", category:"Jewellery", price:1250, image:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85", description:"A minimalist ring made for wearing alone or stacking with other pieces."}
];

function formatPrice(amount) {
  return "Rs. " + Number(amount).toLocaleString("en-PK");
}
function getProduct(id) {
  return PRODUCTS.find(product => product.id === id);
}
function productCard(product) {
  return `<div class="col-12 col-sm-6 col-lg-3">
    <article class="card product-card h-100">
      <a href="product.html?id=${encodeURIComponent(product.id)}"><img src="${product.image}" class="card-img-top product-img" alt="${product.name}"></a>
      <div class="card-body d-flex flex-column">
        <span class="small text-brand text-uppercase mb-1">${product.category}</span>
        <h3 class="h6 fw-bold"><a class="text-decoration-none text-dark" href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a></h3>
        <p class="price mb-3">${formatPrice(product.price)}</p>
        <button class="btn btn-brand rounded-pill mt-auto add-to-cart" data-product-id="${product.id}"><i class="bi bi-bag-plus me-2"></i>Add to cart</button>
      </div>
    </article></div>`;
}