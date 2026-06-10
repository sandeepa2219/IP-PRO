

const buttons = document.querySelectorAll(".tree-filter button");
const cards = document.querySelectorAll(".tree-card");

buttons.forEach(button => {

button.addEventListener("click", () => {

buttons.forEach(btn => btn.classList.remove("active"));
button.classList.add("active");

const filter = button.getAttribute("data-filter");

cards.forEach(card => {

const category = card.getAttribute("data-category");

if(filter === "all" || filter === category){
card.style.display = "block";
}else{
card.style.display = "none";
}

});

});

});



window.addEventListener("scroll", () => {

const navbar = document.querySelector(".navbar");

if(!navbar) return;

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});




function addToCart(name, price, image, description, button){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let existing = cart.find(item => item.name === name);

if(existing){
existing.qty += 1;
}else{
cart.push({
name: name,
price: price,
image: image,
description: description,
qty: 1
});
}

localStorage.setItem("cart", JSON.stringify(cart));



const originalText = button.innerHTML;

button.innerHTML = "✔ Added";
button.style.background = "#2e7d32";
button.style.color = "#fff";

setTimeout(() => {
button.innerHTML = originalText;
button.style.background = "";
button.style.color = "";
},2000);

}




function toggleMenu(){
document.getElementById("navLinks").classList.toggle("show");
}

function goToDonate(){
    document.getElementById("donate").scrollIntoView({
        behavior: "smooth"
    });
}

const navLinks = document.querySelectorAll("#navLinks a");

navLinks.forEach(link => {
link.addEventListener("click", () => {
document.getElementById("navLinks").classList.remove("show");
});
});