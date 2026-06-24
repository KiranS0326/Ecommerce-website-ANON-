// Fetch all products (for shop)
async function loadShopProducts() {
  const res = await fetch('http://localhost:5000/api/products/all');
  const data = await res.json();
  const container = document.getElementById('product-list');
  container.innerHTML = data.map(product => renderProductCard(product)).join('');
}

// Fetch offer products (for home)
async function loadOfferProducts() {
  const res = await fetch('http://localhost:5000/api/products/offers');
  const data = await res.json();
  const container = document.getElementById('offer-list');
  container.innerHTML = data.map(product => renderProductCard(product)).join('');
}

function renderProductCard(product) {
  return `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="price">₹${product.price}</div>
      <button class="add-to-cart" data-id="${product._id}">Add to Cart</button>
    </div>
  `;
}

async function fetchProducts() {
  const res = await fetch("http://localhost:5000/api/products/all");
  const data = await res.json();
  const container = document.getElementById("product-list");

  container.innerHTML = data.map(product => `
    <div class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div>₹${product.price}</div>
      <button>Add to Cart</button>
    </div>
  `).join("");
}

window.addEventListener("DOMContentLoaded", fetchProducts);
