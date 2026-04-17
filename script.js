// =======================================
//  FUNÇÃO: Adicionar filme aos favoritos
//  Efeito de clique no card do filme
// =======================================
function adicionarFavorito(card) {
  var mensagem = card.querySelector('.favorito-msg');

  // Adiciona a classe de animação de pulso
  card.classList.remove('clicado');
  void card.offsetWidth; // força reiniciar a animação
  card.classList.add('clicado');

  // Mostra a mensagem de favorito
  mensagem.textContent = '⭐ Adicionado aos favoritos!';

  // Remove a mensagem depois de 2.5 segundos
  clearTimeout(card._timer);
  card._timer = setTimeout(function () {
    mensagem.textContent = '';
    card.classList.remove('clicado');
  }, 2500);
}


// =======================================
//  FUNÇÃO: Enviar formulário de contato
// =======================================
function enviarFormulario(event) {
  event.preventDefault();

  var nome = document.getElementById('nome').value.trim();
  var email = document.getElementById('email').value.trim();
  var mensagem = document.getElementById('mensagem').value.trim();

  if (!nome || !email || !mensagem) {
    alert('Por favor, preencha todos os campos antes de enviar.');
    return;
  }

  // Limpa o formulário
  document.getElementById('formulario').reset();

  // Exibe mensagem de sucesso
  var sucesso = document.getElementById('sucesso');
  sucesso.style.display = 'block';

  // Esconde a mensagem depois de 4 segundos
  setTimeout(function () {
    sucesso.style.display = 'none';
  }, 4000);
}


// =======================================
//  EFEITO: Animação de entrada nos cards
//  Os cards aparecem gradualmente ao carregar
// =======================================
document.addEventListener('DOMContentLoaded', function () {
  var cards = document.querySelectorAll('.card');

  cards.forEach(function (card, index) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

    setTimeout(function () {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, index * 150);
  });
});
