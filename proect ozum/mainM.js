let pizzaBtn = document.querySelector('.cook-btn3');
let orderBtn = document.querySelector('.cook-btn2');
let cookImg = document.querySelector('.img-cooc');

pizzaBtn.addEventListener('click', () => {
  pizzaBtn.classList.add('active')
orderBtn.classList.remove('active')
  cookImg.src = './img/images2.jpg';
  cookImg.classList = 'ozgor'
})

orderBtn.addEventListener('click', () => {
  orderBtn.classList.add('active')
  pizzaBtn.classList.remove('active')
  cookImg.src = './img/cook.png';
});


let moreBtn = document.querySelector('.moree');
let extraText = document.querySelector('.extra-text');

moreBtn.addEventListener('click', () => {
  extraText.classList.toggle('show');
});

let moreBtn2 = document.querySelector('.moree2');
let extraText2 = document.querySelector('.extra-text2');

moreBtn2.addEventListener('click', () => {
  extraText2.classList.toggle('show2');
});


let erom2 = document.querySelector('.erom2');
let extraText3 = document.querySelector('.extra-text3');

erom2.addEventListener('click', () => {
  extraText3.classList.toggle('show3');
});

let erom = document.querySelector('.erom');
let extraText4 = document.querySelector('.extra-text4');

erom.addEventListener('click', () => {
  extraText4.classList.toggle('show4');
});


let btb1 = document.querySelector('.btb1');
let extraText5 = document.querySelector('.extra-text5');

btb1.addEventListener('click', () => {
  extraText5.classList.toggle('show5');
});

let btb2 = document.querySelector('.btb2');
let extraText6 = document.querySelector('.extra-text6');

btb2.addEventListener('click', () => {
  extraText6.classList.toggle('show6');
});

let btb3 = document.querySelector('.btb3');
let extraText7 = document.querySelector('.extra-text7');

btb3.addEventListener('click', () => {
  extraText7.classList.toggle('show7');
});
