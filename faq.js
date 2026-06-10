const faqs = document.querySelectorAll(".faq details");

faqs.forEach((faq) => {

  const icon = faq.querySelector(".toggle-icon");

  faq.addEventListener("toggle", () => {

    // icon change
    if(faq.open){
      icon.textContent = "−";
    } else {
      icon.textContent = "+";
    }

    // only one open
    if(faq.open){
      faqs.forEach((other)=>{
        if(other !== faq){
          other.open = false;
        }
      });
    }

  });

});