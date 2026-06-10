document.getElementById("adminLoginForm").addEventListener("submit", function(e){
e.preventDefault();


alert("Login Successful ✅");


localStorage.setItem("isAdminLoggedIn", "true");

window.location.href = "admin.html";
});
window.addEventListener("scroll", function(){
let navbar = document.querySelector(".navbar");

if(!navbar) return;

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}
});