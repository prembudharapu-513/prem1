function getCart(){ return JSON.parse(localStorage.getItem("cart") || "[]"); }
function saveCart(c){ localStorage.setItem("cart", JSON.stringify(c)); }
function clearCart(){ localStorage.removeItem("cart"); updateCartCount(); }
function addToCart(p){
  const c = getCart();
  const i = c.findIndex(x => x._id === p._id);
  if(i>-1) c[i].qty++;
  else c.push({...p, qty:1});
  saveCart(c); updateCartCount();
  alert("Added to cart");
}
function updateCartCount(){
  document.getElementById("cart-count")?.innerText = getCart().reduce((a,b)=>a+b.qty,0);
}
function renderCart(){
  const c = getCart();
  const div = document.getElementById("cart");
  let total = 0;
  div.innerHTML = "";
  c.forEach((it,i)=>{
    total += it.price * it.qty;
    div.innerHTML += `
      <div class="card">
        <img src="${it.image}">
        <h3>${it.title}</h3>
        <p>₹${it.price} x ${it.qty}</p>
        <button onclick="removeItem(${i})">Remove</button>
      </div>`;
  });
  document.getElementById("total").innerText = total;
  updateCartCount();
}
function removeItem(i){
  const c = getCart(); c.splice(i,1); saveCart(c); renderCart();
}