let all = document.querySelector('.jeti');
let img = document.querySelector('.jeti5');
let container = document.querySelector(".ital5");
let headerr = document.querySelector('.headerr')


let loginBtn = document.querySelector('.log');

loginBtn.addEventListener('click', () => {
  window.location.href = 'registration.html';
});

img.addEventListener('click', () => {
  all.style.display = 'block';
  window.open('https://www.instagram.com/super_pizza.kg/', '_blank', 'noopener,noreferrer');
});

let cart = JSON.parse(localStorage.getItem('ieko')) || [];

let menu = document.querySelector(".menu");
let cartModal = document.querySelector(".cart-modal");
let cartItems = document.querySelector(".cart-items");
let cartTotal = document.querySelector("#cartTotal");
let sumka = document.querySelector(".sumka");
let closeCart = document.querySelector("#closeCart");
let cartCountEl = document.querySelector('.cart6-count'); 

function cretB(pizza) {
  return `
    <div class="card">
      <img class="anian" src="${pizza.img}" alt="${pizza.name}">
      <h1 class="nail">${pizza.name}</h1>
      <p class="chessa">Filling: ${pizza.filling}</p>

      <div class="sifra">
        ${pizza.sizes.map(size => `<button class="sssw">${size}</button>`).join("")}
      </div>

      <div class="segizo">
        <h1 class="segiz" data-base="${pizza.price}">${pizza.price.toFixed(2)}$</h1>
      </div>

      <div class="minus">
        <img src="./img/Group 42.png" alt="minus" class="minus-btn">
        <h1 class="birr">1</h1>
        <img src="./img/Group 41.png" alt="plus" class="plus-btn">
      </div>

      <button class="jrder3" data-id="${pizza.id}">Order Now</button>
    </div>
  `;
}

menu.innerHTML = pizzas.map(p => cretB(p)).join("");

menu.addEventListener("click", e => {
  let card = e.target.closest(".card");
  if (!card) return;

  let qtyEl = card.querySelector(".birr");
  let priceEl = card.querySelector(".segiz");
  let basePrice = +priceEl.dataset.base;
  let quantity = +qtyEl.textContent;


  if (e.target.classList.contains("plus-btn")) {
    quantity++;
    qtyEl.textContent = quantity;
    priceEl.textContent = (basePrice * quantity).toFixed(2) + "$";
  }


  if (e.target.classList.contains("minus-btn")) {
    if (quantity > 1) {
      quantity--;
      qtyEl.textContent = quantity;
      priceEl.textContent = (basePrice * quantity).toFixed(2) + "$";
    }
  }

  if (e.target.classList.contains("jrder3")) {
    let id = +e.target.dataset.id;
    let pizza = pizzas.find(p => p.id === id);

    addToCart({
      ...pizza,
      quantity: quantity,
      total: basePrice * quantity
    });
  }
});


function addToCart(pizza) {
  let existing = cart.find(item => item.id === pizza.id);
  if (existing) {
    existing.quantity += pizza.quantity;
    existing.total += pizza.total;
  } else {
    cart.push(pizza);
  }
  renderCart();
}

sumka.addEventListener("click", () => {
  cartModal.classList.toggle("hidden");
});

closeCart.addEventListener("click", () => {
  cartModal.classList.add("hidden");
});
function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Корзина бош 🛒</p>";
    cartTotal.textContent = "0";
    cartCountEl.textContent = "0";
    return;
  }

  let total = 0;
  let count = 0;

  cartItems.innerHTML = cart.map((item, index) => {
    total += item.total;
    count += item.quantity; 

    return `
      <div class="cart-item">
        <img src="${item.img}" width="50">
        <span>${item.name} × ${item.quantity}</span>
        <span>${item.total.toFixed(2)}$</span>
        <button class="remove-btn" data-index="${index}">❌</button>
      </div>
    `;
  }).join("");

  cartTotal.textContent = total.toFixed(2);
  cartCountEl.textContent = count; 


  localStorage.setItem('ieko', JSON.stringify(cart));
}


cartItems.addEventListener("click", e => {
  if (e.target.classList.contains("remove-btn")) {
    const index = +e.target.dataset.index;
    cart.splice(index, 1);
    renderCart();
  }
});

function createPizzaCard(pizza) {
  return `
    <div class="ital1">
      <img class="anian2" src="${pizza.img}" alt="${pizza.name}">
      <h1 class="nail2">${pizza.name}</h1>
      <p class="chessa">${pizza.filling}</p>
      <p class="price">${pizza.price.toFixed(2)}$</p>
    </div>
  `;
}

function showPizzas(list) {
  menu.innerHTML = list.map(cretB).join("");
}

showPizzas(pizzas);

let btnAll = document.querySelector(".shall");
let btnMeat = document.querySelector(".mmm");
let btnVeg = document.querySelector(".vvv");
let btnSea = document.querySelector(".sss");
let btnMush = document.querySelector(".mmm1");

btnAll.addEventListener("click", () => showPizzas(pizzas));

btnMeat.addEventListener("click", () => {
  let filtered = pizzas.filter(p => p.category === "Meat");
  showPizzas(filtered);
});

btnVeg.addEventListener("click", () => {
  let filtered = pizzas.filter(p => p.category === "Vegetarian");
  showPizzas(filtered);
});


btnMush.addEventListener("click", () => {
let filtered = pizzas.filter(p => p.category === "Mushroom");
  showPizzas(filtered);
});



renderCart()