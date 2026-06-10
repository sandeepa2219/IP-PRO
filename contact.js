window.addEventListener("scroll", function(){

let navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});

document.querySelector("form").addEventListener("submit", function(e){
  e.preventDefault();
  alert("✅ Message sent successfully!");
});