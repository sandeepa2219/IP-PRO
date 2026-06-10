function toggleRead(btn){

  let card = btn.parentElement;
  let shortText = card.querySelector(".short");
  let fullText = card.querySelector(".full");

  if(fullText.style.display === "none" || fullText.style.display === ""){
    fullText.style.display = "block";
    shortText.style.display = "none";
    btn.innerText = "Show Less";
  }else{
    fullText.style.display = "none";
    shortText.style.display = "block";
    btn.innerText = "Read More";
  }

}

window.addEventListener("scroll", function(){

let navbar = document.querySelector(".navbar");

if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});