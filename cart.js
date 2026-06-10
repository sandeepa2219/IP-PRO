let cart = JSON.parse(localStorage.getItem("cart")) || [];

let discount = 0;

const cartItems = document.getElementById("cartItems");
const emptyCart = document.querySelector(".empty-cart");
const cartLayout = document.querySelector(".cart-layout");

const summaryList = document.getElementById("summaryItems");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total");
const cartCount = document.getElementById("cartCount");

function renderCart(){

if(!cartItems) return;

cartItems.innerHTML = "";

if(cart.length === 0){

if(emptyCart) emptyCart.style.display = "block";
if(cartLayout) cartLayout.style.display = "none";

if(cartCount) cartCount.innerText = 0;

if(summaryList) summaryList.innerHTML = "";
if(subtotalEl) subtotalEl.innerText = "$0";
if(totalEl) totalEl.innerText = "$0";

return;
}

if(emptyCart) emptyCart.style.display = "none";
if(cartLayout) cartLayout.style.display = "grid";

let subtotal = 0;
let count = 0;

cart.forEach((item,index)=>{

subtotal += item.price * item.qty;
count += item.qty;

cartItems.innerHTML += `
<div class="cart-card">
<div class="cart-left">
<img src="${item.image}" class="tree-img">

<div class="tree-info">
<h3>${item.name}</h3>

<p class="tree-desc">${item.description}</p>

<div class="qty-row">
<div class="qty-box">
<button onclick="decrease(${index})">−</button>
<span>${item.qty}</span>
<button onclick="increase(${index})">+</button>
</div>
<span class="tree-count">${item.qty} tree</span>
</div>

</div>
</div>

<div class="cart-right">
<button class="remove-btn" onclick="removeItem(${index})">✕</button>

<div class="price-box">
<p class="price">$${item.price * item.qty}</p>
<span class="each">$${item.price} each</span>
</div>
</div>
</div>
`;
});

if(summaryList){
summaryList.innerHTML = "";
cart.forEach(item=>{
summaryList.innerHTML += `
<div class="summary-row">
<span>${item.name} × ${item.qty}</span>
<span>$${item.price * item.qty}</span>
</div>
`;
});
}

if(cartCount) cartCount.innerText = count;

let finalTotal = subtotal - discount;
if(finalTotal < 0) finalTotal = 0;

if(subtotalEl) subtotalEl.innerText = "$" + subtotal;
if(totalEl) totalEl.innerText = "$" + finalTotal;
}

function increase(index){
cart[index].qty++;
saveCart();
}

function decrease(index){
if(cart[index].qty > 1){
cart[index].qty--;
}
saveCart();
}

function removeItem(index){
cart.splice(index,1);
saveCart();
}

function saveCart(){
localStorage.setItem("cart",JSON.stringify(cart));
renderCart();
}

function applyPromo(){

const code = document.getElementById("promoInput").value.trim();

if(code === "GREEN10"){
discount = 2;
alert("Promo Applied!");
}else{
discount = 0;
alert("Invalid Promo Code");
}

renderCart();
}


function goToConfirmation(){

let subtotal = 0;

cart.forEach(item=>{
subtotal += item.price * item.qty;
});

let total = subtotal - discount;
if(total < 0) total = 0;

let receipt = {
id: "TXN" + Math.floor(Math.random()*1000000),
date: new Date().toLocaleDateString(),
trees: cart,
subtotal: subtotal,
total: total
};

localStorage.setItem("lastReceipt", JSON.stringify(receipt));

window.location.href = "confirmation.html";
}


window.addEventListener("scroll", function(){
let navbar = document.querySelector(".navbar");

if(!navbar) return;

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}
});

function toggleMenu(){
let nav = document.getElementById("navLinks");
if(nav) nav.classList.toggle("show");
}

document.addEventListener("DOMContentLoaded", function(){
renderCart();
});