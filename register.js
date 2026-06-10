document.addEventListener("DOMContentLoaded", function(){

const eyes = document.querySelectorAll(".eye");

eyes.forEach((eye)=>{
eye.addEventListener("click", function(){

let input = this.previousElementSibling;

if(input.type === "password"){
input.type = "text";
this.style.opacity = "1";
}else{
input.type = "password";
this.style.opacity = "0.5";
}

});
});


const nameInput = document.querySelectorAll("input")[0];
const emailInput = document.querySelectorAll("input")[1];
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirmPassword");

const passMsg = document.getElementById("passMsg");
const confirmMsg = document.getElementById("confirmMsg");
const successBox = document.getElementById("successBox");


emailInput.addEventListener("keyup", function(){

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(emailInput.value)){
confirmMsg.innerText = "❌ Invalid email address";
confirmMsg.className = "error";
}else{
confirmMsg.innerText = "";
}

});


passwordInput.addEventListener("keyup", function(){

let value = passwordInput.value;

if(value.length < 8){
passMsg.innerText = "❌ Password must be 8 characters";
passMsg.className = "error";
}else{
passMsg.innerText = "✔ Strong password";
passMsg.className = "success";
}

});


confirmInput.addEventListener("keyup", function(){

if(passwordInput.value === confirmInput.value){
confirmMsg.innerText = "✔ Password matched";
confirmMsg.className = "success";
}else{
confirmMsg.innerText = "❌ Password not match";
confirmMsg.className = "error";
}

});


const btn = document.querySelector(".create-btn");

btn.addEventListener("click", function(){

let name = nameInput.value;
let email = emailInput.value;
let pass = passwordInput.value;
let confirm = confirmInput.value;

if(name === "" || email === "" || pass === "" || confirm === ""){
confirmMsg.innerText = "❌ Please fill all fields";
confirmMsg.className = "error";
return;
}

if(pass.length !== 8){
passMsg.innerText = "❌ Password must be exactly 8 characters";
passMsg.className = "error";
return;
}

if(pass !== confirm){
confirmMsg.innerText = "❌ Passwords do not match";
confirmMsg.className = "error";
return;
}

successMsg.classList.add("show");

setTimeout(function(){
window.location.href = "login.html";
},2000);

});


window.addEventListener("scroll", function(){

let navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});

} )

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("show");
}


const links = document.querySelectorAll("#navLinks a");

links.forEach(link => {
link.addEventListener("click", () => {
document.getElementById("navLinks").classList.remove("show");
});
});