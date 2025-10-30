

let log = document.querySelector('.log')
log.addEventListener('click', () => {
  all.style.displey = 'none'
})

let all = document.querySelector('.jeti');
let img = document.querySelector('.jeti5');


all.addEventListener('click', () => {
  all.style.display = 'none';
});


img.addEventListener('click', () => {

  all.style.display = 'block';


  window.open('https://www.instagram.com/yourprofile', '_blank', 'noopener,noreferrer');
});
