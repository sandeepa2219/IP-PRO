let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discount = parseFloat(localStorage.getItem("discount")) || 0;

const summaryItems = document.getElementById("summaryItems");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total");
const donateTotal = document.getElementById("donateTotal");
const treeCountEl = document.getElementById("treeCount");

function loadOrderSummary(){

let subtotal = 0;
let treeCount = 0;

summaryItems.innerHTML = "";

cart.forEach(item => {

let price = item.price * item.qty;

subtotal += price;
treeCount += item.qty;

summaryItems.innerHTML += `
<div class="summary-row">
<span>${item.name} × ${item.qty}</span>
<span>$${price}</span>
</div>
`;

});

let total = subtotal - discount;

if(total < 0){
total = 0;
}

subtotalEl.innerText = "$" + subtotal;
totalEl.innerText = "$" + total;

donateTotal.innerText = "$" + total;
treeCountEl.innerText = "Donating " + treeCount + " trees";

}

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

e.preventDefault();

localStorage.removeItem("cart");
localStorage.removeItem("discount");

alert("🌱 Donation Successful! Thank you for planting trees.");

window.location.href = "confirmation.html";

});

window.addEventListener("scroll", function(){

let navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});

function confirmDonation(){

let inputs = document.querySelectorAll("form input");

for(let i = 0; i < inputs.length; i++){

if(inputs[i].value.trim() === ""){
alert("Please fill up all fields before confirming donation.");
return false;
}

}

window.location.href = "confirmation.html";
return false;

}

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("show");
}

loadOrderSummary();