
const togglePass = document.getElementById("togglePass");
const password = document.getElementById("password");

if(togglePass && password){
togglePass.addEventListener("click", () => {

if(password.type === "password"){
password.type = "text";
togglePass.style.opacity = "1";
}else{
password.type = "password";
togglePass.style.opacity = "0.6";
}

});
}



password.addEventListener("input", function(){

if(password.value.length > 8){
password.value = password.value.slice(0,8);
}

});



const email = document.getElementById("email");
const loginBtn = document.getElementById("loginBtn");
const errorMsg = document.getElementById("errorMsg");
const successMsg = document.getElementById("successMsg");

loginBtn.addEventListener("click", function(){

errorMsg.innerText = "";


if(email.value === ""){
errorMsg.innerText = "❌ Please enter your email";
return;
}



if(!email.value.includes("@")){
errorMsg.innerText = "❌ Invalid email address";
return;
}



if(password.value === ""){
errorMsg.innerText = "❌ Please enter your password";
return;
}

if(password.value.length !== 8){
errorMsg.innerText = "❌ Password must be exactly 8 characters";
return;
}


successMsg.classList.add("show");



setTimeout(()=>{
window.location.href = "profile.html";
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

function toggleMenu(){
document.getElementById("navLinks").classList.toggle("show");
}

