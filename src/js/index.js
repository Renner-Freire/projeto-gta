const botao = document.querySelector('.btn-informacoes');
const elementoPlataforma = document.querySelector('.btn-informacoes .plataformas');

botao.addEventListener('click', () => {
  const botaoAberto = elementoPlataforma.classList.contains('ativo');

  if (botaoAberto) {
    elementoPlataforma.classList.remove('ativo');
  } else {
    elementoPlataforma.classList.add('ativo');
  }
});


