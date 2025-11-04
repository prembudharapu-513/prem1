const grid = document.getElementById("grid");
const search = document.getElementById("search");

async function loadProducts(q = "") {
  const url = new URL(API_BASE + "/products");
  if (q) url.searchParams.set("q", q);
  const res = await fetch(url);
  const data = await res.json();
  grid.innerHTML = data.map(p => `
    <div class="card">
      <img src="${p.image}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>₹${p.price}</p>
      <a href="product.html?id=${p._id}">
        <button>View</button>
      </a>
    </div>`).join('');
  updateCartCount();
}

search?.addEventListener("input", e => loadProducts(e.target.value.trim()));
loadProducts();