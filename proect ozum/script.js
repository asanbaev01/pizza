
let loginBtn = document.querySelector('.log');
if (loginBtn) {
  loginBtn.addEventListener('click', () => {
    window.location.href = 'registration.html';
  });
}


let closeBtn = document.getElementById('closeBtn');
if (closeBtn) {
  closeBtn.addEventListener('click', () => {
    window.location.href = 'index.html';
  });
}


let registerBtn = document.getElementById('registerBtn');
if (registerBtn) {
  registerBtn.addEventListener('click', () => {
    let user = document.getElementById('username').value.trim();
    let email = document.getElementById('email').value.trim();
    let pass = document.getElementById('password').value.trim();

    if (!user || !email || !pass) {
      alert('Log in жазыныз!');
      return;
    }

    alert('Катасы жоок туура, ' + user + '!');
    window.location.href = 'index.html';
  });
}
