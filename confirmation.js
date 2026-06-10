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

window.addEventListener("scroll", function(){
    const navbar = document.querySelector(".navbar");
    if(!navbar) return;
    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }else{
        navbar.classList.remove("scrolled");
    }
});

function addToCart(name, price, image, description, button){
    if(!name || !price) return; 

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

    if(button){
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
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let discount = parseFloat(localStorage.getItem("discount"));
if(isNaN(discount)) discount = 0;

const cartItems = document.getElementById("cartItems");
const emptyCart = document.querySelector(".empty-cart");
const cartLayout = document.querySelector(".cart-layout");
const summaryList = document.getElementById("summaryItems");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total");
const cartCount = document.getElementById("cartCount");

function renderCart(){
    if(!cartItems) return;
    cartItems.innerHTML = "";

    if(cart.length === 0){
        if(emptyCart) emptyCart.style.display = "block";
        if(cartLayout) cartLayout.style.display = "none";
        if(cartCount) cartCount.innerText = 0;
        if(summaryList) summaryList.innerHTML = "";
        if(subtotalEl) subtotalEl.innerText = "$0";
        if(totalEl) totalEl.innerText = "$0";
        return;
    }

    if(emptyCart) emptyCart.style.display = "none";
    if(cartLayout) cartLayout.style.display = "grid";

    let subtotal = 0;
    let count = 0;

    cart.forEach((item,index)=>{
        subtotal += item.price * item.qty;
        count += item.qty;
        cartItems.innerHTML += `
        <div class="cart-card">
            <div class="cart-left">
                <img src="${item.image}" class="tree-img">
                <div class="tree-info">
                    <h3>${item.name}</h3>
                    <p class="tree-desc">${item.description}</p>
                    <div class="qty-row">
                        <div class="qty-box">
                            <button onclick="decrease(${index})">−</button>
                            <span>${item.qty}</span>
                            <button onclick="increase(${index})">+</button>
                        </div>
                        <span class="tree-count">${item.qty} tree</span>
                    </div>
                </div>
            </div>
            <div class="cart-right">
                <button class="remove-btn" onclick="removeItem(${index})">✕</button>
                <div class="price-box">
                    <p class="price">$${item.price * item.qty}</p>
                    <span class="each">$${item.price} each</span>
                </div>
            </div>
        </div>
        `;
    });

    if(summaryList){
        summaryList.innerHTML = "";
        cart.forEach(item=>{
            summaryList.innerHTML += `
            <div class="summary-row">
                <span>${item.name} × ${item.qty}</span>
                <span>$${item.price * item.qty}</span>
            </div>
            `;
        });
    }

    if(cartCount) cartCount.innerText = count;

    let finalTotal = subtotal - discount;
    if(finalTotal < 0) finalTotal = 0;
    if(subtotalEl) subtotalEl.innerText = "$" + subtotal;
    if(totalEl) totalEl.innerText = "$" + finalTotal;
}

function increase(index){
    cart[index].qty++;
    saveCart();
}

function decrease(index){
    if(cart[index].qty > 1){
        cart[index].qty--;
    }
    saveCart();
}

function removeItem(index){
    cart.splice(index,1);
    saveCart();
}

function saveCart(){
    localStorage.setItem("cart",JSON.stringify(cart));
    renderCart();
}

function applyPromo(){
    const code = document.getElementById("promoInput").value;
    if(code === "GREEN10"){
        discount = 2;
        localStorage.setItem("discount", discount);
        alert("Promo Applied! $2 discount");
    }else{
        discount = 0;
        localStorage.setItem("discount", 0);
        alert("Invalid Promo Code");
    }
    renderCart();
}

function goToConfirmation(){
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.qty;
    });
    let total = subtotal - discount;
    if(total < 0) total = 0;
    let orderData = {
        trees: cart,
        subtotal: subtotal,
        discount: discount,
        total: total
    };
    localStorage.setItem("lastReceipt", JSON.stringify(orderData));
    window.location.href = "confirmation.html";
}

function printReceipt(){
    window.print();
}

function toggleMenu(){
    let nav = document.getElementById("navLinks");
    if(nav){
        nav.classList.toggle("show");
    }
}

renderCart();