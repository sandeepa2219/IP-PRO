const categories = document.querySelectorAll(".cat-list li");
const trees = document.querySelectorAll(".tree-card");

categories.forEach(cat => {

cat.addEventListener("click", function(){

categories.forEach(c => c.classList.remove("active"));
this.classList.add("active");

let selected = this.getAttribute("data-cat");

trees.forEach(tree => {

let treeCategory = tree.getAttribute("data-category");

if(selected === "all" || selected === treeCategory){
tree.style.display = "block";
}else{
tree.style.display = "none";
}

});

});

});

const sortSelect = document.getElementById("sortSelect");
const treeGrid = document.querySelector(".tree-grid");

let cards = Array.from(document.querySelectorAll(".tree-card"));

if(sortSelect){
sortSelect.addEventListener("change", function(){

cards = Array.from(document.querySelectorAll(".tree-card"));

if(this.value === "low"){
cards.sort((a,b)=> Number(a.dataset.price) - Number(b.dataset.price));
}

else if(this.value === "high"){
cards.sort((a,b)=> Number(b.dataset.price) - Number(a.dataset.price));
}

else if(this.value === "name"){
cards.sort((a,b)=>{
let nameA = a.dataset.name.toLowerCase();
let nameB = b.dataset.name.toLowerCase();
return nameA.localeCompare(nameB);
});
}

cards.forEach(card=>{
treeGrid.appendChild(card);
});

showPage(1);

});
}

const pageBtns = document.querySelectorAll(".page-btn[data-page]");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let currentPage = 1;

function showPage(page){

currentPage = page;

cards.forEach((card,index)=>{

if(page === 1){
card.style.display = index < 9 ? "block" : "none";
}

if(page === 2){
card.style.display = index >= 9 ? "block" : "none";
}

});

pageBtns.forEach(btn=>btn.classList.remove("active"));

const activeBtn = document.querySelector(`[data-page="${page}"]`);
if(activeBtn) activeBtn.classList.add("active");

if(prev) prev.classList.toggle("blur", page === 1);
if(next) next.classList.toggle("blur", page === 2);

}

pageBtns.forEach(btn=>{
btn.addEventListener("click",()=>{
showPage(Number(btn.dataset.page));
});
});

if(prev){
prev.onclick = ()=>{ if(currentPage>1) showPage(currentPage-1) };
}

if(next){
next.onclick = ()=>{ if(currentPage<2) showPage(currentPage+1) };
}

showPage(1);

const modal = document.getElementById("treeModal");
const closeBtn = document.getElementById("closeModal");

document.querySelectorAll(".details-btn").forEach(btn => {

btn.addEventListener("click", function(){

const card = this.closest(".tree-card");

document.getElementById("modalImg").src = card.dataset.img;
document.getElementById("modalTitle").innerText = card.dataset.name;
document.getElementById("modalDesc").innerText = card.dataset.desc;

document.getElementById("modalClimate").innerText = card.dataset.climate;
document.getElementById("modalGrowth").innerText = card.dataset.growth;
document.getElementById("modalCategory").innerText = card.dataset.category;

document.getElementById("modalPrice").innerText = "$"+card.dataset.price;

const priceBox = document.getElementById("modalPriceBox");
if(priceBox){
priceBox.innerText = "$"+card.dataset.price;
}

modal.style.display = "flex";

});

});

if(closeBtn){
closeBtn.onclick = function(){
modal.style.display = "none";
};
}

window.onclick = function(e){
if(e.target === modal){
modal.style.display = "none";
}
};

function goToCart(){
window.location.href = "cart.html";
}

const cartButtons = document.querySelectorAll(".cart-btn");

cartButtons.forEach(button => {

button.addEventListener("click", function(){

let card = this.closest(".tree-card");

let tree = {
name: card.dataset.name,
price: Number(card.dataset.price),
image: card.dataset.img,
description: card.dataset.desc,
qty: 1
};

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let existing = cart.find(item => item.name === tree.name);

if(existing){
existing.qty += 1;
}else{
cart.push(tree);
}

localStorage.setItem("cart", JSON.stringify(cart));

updateCartBadge();

this.innerHTML = "✔ Added";
this.style.background = "#2e7d32";
this.style.color = "#fff";

setTimeout(() => {

this.innerHTML = "+ Add to Cart";
this.style.background = "";
this.style.color = "";

},2000);

});

});

function updateCartBadge(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let count = 0;

cart.forEach(item=>{
count += item.qty;
});

const badge = document.getElementById("cartCount");

if(badge){
badge.innerText = count;
}

}

updateCartBadge();

window.addEventListener("scroll", function(){

let navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("show");
}

const searchInput = document.getElementById("search");

searchInput.addEventListener("keyup", function(){

let value = searchInput.value.toLowerCase();
let cards = document.querySelectorAll(".tree-card");

cards.forEach(card => {

let name = card.getAttribute("data-name").toLowerCase();
let category = card.getAttribute("data-category").toLowerCase();

if(name.includes(value) || category.includes(value)){
card.style.display = "block";
}else{
card.style.display = "none";
}

});

});