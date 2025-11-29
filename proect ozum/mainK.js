
let cart5 = JSON.parse(localStorage.getItem('okei')) || [];



function createPizzaCard(pizza2) {
  return `
    <div class="ital1">
      <img class="anian2" src="${pizza2.img}" alt="${pizza2.name}">
      <h1 class="nail2">${pizza2.name}</h1>
      <p class="chessa">Filling: ${pizza2.filling}</p>

      <div class="sifra">
        ${pizza2.sizes.map(size => `<button class="sssw">${size}</button>`).join(' ')}
      </div>

      <div class="segizo">
        <h1 class="segiz" data-base="${pizza2.price}">${pizza2.price.toFixed(2)}$</h1>
      </div>

      <div class="minus2">
        <img src="./img/Group 42.png" alt="minus" class="minus-btn">
        <h1 class="birr">1</h1>
        <img src="./img/Group 41.png" alt="plus" class="plus-btn">
      </div>

      <button class="jrder4">Order Now</button>
    </div>
  `;
}

let container2 = document.querySelector('.ital6');
container2.innerHTML = pizzas2.map(createPizzaCard).join('');

let cart5ItemsEl = document.querySelector('.cart5-items');
let cart5TotalEl = document.querySelector('.cart5-total');
let cart5CountEl = document.querySelector('.cart5-count');
let cart5Icon = document.querySelector('.cart5-icon');
let cart5Dropdown = document.querySelector('.cart5-dropdown');

document.querySelectorAll('.ital1').forEach(card => {
  let minusBtn = card.querySelector('.minus-btn');
  let plusBtn = card.querySelector('.plus-btn');
  let countEl = card.querySelector('.birr');
  let priceEl = card.querySelector('.segiz');
  let basePrice = parseFloat(priceEl.dataset.base);
  let orderBtn = card.querySelector('.jrder4');

  let count = 1;

  plusBtn.addEventListener('click', () => {
    count++;
    countEl.textContent = count;
    priceEl.textContent = (basePrice * count).toFixed(2) + '$';
  });

  minusBtn.addEventListener('click', () => {
    if (count > 1) {
      count--;
      countEl.textContent = count;
      priceEl.textContent = (basePrice * count).toFixed(2) + '$';
    }
  });

  orderBtn.addEventListener('click', () => {
    let pizzaName = card.querySelector('.nail2').textContent;
    let pizzaPrice = basePrice;
    let pizzaCount = count;

    let existing = cart5.find(item => item.name === pizzaName);
    if (existing) {
      existing.count += pizzaCount;
      existing.total = existing.count * pizzaPrice;
    } else {
      cart5.push({
        name: pizzaName,
        price: pizzaPrice,
        count: pizzaCount,
        total: pizzaPrice * pizzaCount
      });
    }
    updateCart5AA();

  });
});

function updateCart5AA() {

  cart5ItemsEl.innerHTML = '';
  let total = 0;
  let count = 0;

  cart5.forEach(item => {
    total += item.total;
    count += item.count;
    let li = document.createElement('li');
    li.textContent = `${item.name} x${item.count} - ${item.total.toFixed(2)}$`;
    cart5ItemsEl.appendChild(li);
  });

  cart5TotalEl.textContent = total.toFixed(2);
  cart5CountEl.textContent = count;

  localStorage.setItem('okei', JSON.stringify(cart5))

}


cart5Icon.addEventListener('click', () => {
  cart5Dropdown.classList.toggle('open');

});
  updateCart5AA();

