const token = localStorage.getItem("token");
if (!token) {
  alert("Login as admin to access this page");
  location.href = "login.html";
}

const headers = { "Content-Type": "application/json", ...authHeader() };
const list = document.getElementById("list");

async function fetchProducts() {
  const res = await fetch(API_BASE + "/products");
  const data = await res.json();
  list.innerHTML = data.map(p => `
    <div class="card">
      <img src="${p.image}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p>₹${p.price}</p>
      <button onclick="deleteProduct('${p._id}')">Delete</button>
    </div>
  `).join('');
}

document.getElementById("create").onclick = async () => {
  const body = {
    title: document.getElementById("title").value,
    price: +document.getElementById("price").value,
    image: document.getElementById("image").value,
    description: document.getElementById("desc").value,
    category: document.getElementById("cat").value,
  };

  const res = await fetch(API_BASE + "/products", {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  if (res.ok) {
    alert("Product added successfully!");
    fetchProducts();
  } else {
    const err = await res.json();
    alert(err.message || "Error adding product");
  }
};

async function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) return;
  const res = await fetch(API_BASE + "/products/" + id, {
    method: "DELETE",
    headers,
  });
  if (res.ok) {
    alert("Deleted successfully!");
    fetchProducts();
  } else {
    alert("Failed to delete");
  }
}

fetchProducts();
