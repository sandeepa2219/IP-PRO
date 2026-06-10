
window.addEventListener("scroll", function(){
let navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}
});


document.querySelectorAll(".eye").forEach((eye)=>{
eye.addEventListener("click", ()=>{
let input = eye.previousElementSibling;

input.type = input.type === "password" ? "text" : "password";
});
});




document.addEventListener("DOMContentLoaded", ()=>{

let user = JSON.parse(localStorage.getItem("profile")) || {};

document.getElementById("name").value = user.name || "";
document.getElementById("email").value = user.email || "";
document.getElementById("phone").value = user.phone || "";
document.getElementById("address").value = user.address || "";

});


document.querySelector(".save-profile").addEventListener("click", ()=>{

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let address = document.getElementById("address").value;

if(name === "" || email === ""){
alert("Fill required fields");
return;
}

let user = { name, email, phone, address };

localStorage.setItem("profile", JSON.stringify(user));

showMsg("✔ Profile updated successfully");

});


document.querySelector(".update-pass").addEventListener("click", ()=>{

let current = document.getElementById("currentPass").value;
let newPass = document.getElementById("newPass").value;
let confirm = document.getElementById("confirmPass").value;
let passError = document.getElementById("passError");

passError.innerText = "";

if(current === ""){
passError.innerText = "Enter current password";
return;
}

if(newPass.length !== 8){
passError.innerText = "Password must be 8 characters";
return;
}

if(newPass !== confirm){
passError.innerText = "Passwords do not match";
return;
}

showMsg("✔ Password updated successfully");

});


function showMsg(text){
let msg = document.getElementById("successMsg");

msg.innerText = text;
msg.classList.add("show");

setTimeout(()=>{
msg.classList.remove("show");
},2000);
}

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("show");
}


const photoInput = document.getElementById("photoInput");
const preview = document.getElementById("profilePreview");


document.addEventListener("DOMContentLoaded", ()=>{
let savedPhoto = localStorage.getItem("profilePhoto");

if(savedPhoto){
preview.src = savedPhoto;
}
});


if(photoInput){
photoInput.addEventListener("change", function(){

const file = this.files[0];

if(file){
const reader = new FileReader();

reader.onload = function(e){
preview.src = e.target.result;


localStorage.setItem("profilePhoto", e.target.result);
};

reader.readAsDataURL(file);


showMsg("✔ Photo updated successfully");
}
});
}