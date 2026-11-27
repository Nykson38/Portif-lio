const menuToggle = document.getElementById('menu-toggle');
const navList = document.getElementById('nav-list');

if (menuToggle && navList) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', isOpen);
  });
}

const form = document.getElementById('contato-form');
if (form) {
  const nomeInput = document.getElementById('nome');
  const emailInput = document.getElementById('email');
  const msgInput = document.getElementById('mensagem');
  const formStatus = document.getElementById('form-status');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valido = true;

    document.getElementById('erro-nome').textContent = '';
    document.getElementById('erro-email').textContent = '';
    document.getElementById('erro-mensagem').textContent = '';
    formStatus.textContent = '';
    formStatus.className = 'status-msg';

    if (nomeInput.value.trim().length < 2) {
      document.getElementById('erro-nome').textContent = 'Digite um nome válido.';
      valido = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      document.getElementById('erro-email').textContent = 'Digite um e-mail válido.';
      valido = false;
    }

    if (msgInput.value.trim().length < 5) {
      document.getElementById('erro-mensagem').textContent = 'A mensagem precisa ter pelo menos 5 caracteres.';
      valido = false;
    }

    if (valido) {
      formStatus.textContent = 'Mensagem validada e enviada com sucesso!';
      formStatus.classList.add('success');
      form.reset();
    }
  });
}