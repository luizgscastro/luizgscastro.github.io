// Filtro por área e pausa das animações na home.
// Sem JavaScript, o filtro e o botão de pausa ficam ocultos, todos os projetos aparecem
// e as esteiras param com o mouse em cima ou com prefers-reduced-motion.
(function () {
  function dois(n) { return (n < 10 ? '0' : '') + n; }

  var filtro = document.querySelector('.filtro');
  var lista = document.getElementById('lista-projetos');
  var visiveis = document.getElementById('contagem-visiveis');
  if (filtro && lista) {
    filtro.hidden = false;
    var botoes = filtro.querySelectorAll('button[data-area]');
    var cards = lista.querySelectorAll('.card');
    var aplicar = function (area) {
      var n = 0;
      botoes.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.area === area)); });
      cards.forEach(function (c) {
        var mostra = area === 'todas' || c.dataset.area === area;
        c.hidden = !mostra;
        if (mostra) n++;
      });
      if (visiveis) visiveis.textContent = dois(n);
    };
    botoes.forEach(function (b) { b.addEventListener('click', function () { aplicar(b.dataset.area); }); });
  }

  var pausa = document.querySelector('.botao-pausa');
  if (pausa) {
    pausa.hidden = false;
    pausa.addEventListener('click', function () {
      var pausado = document.documentElement.toggleAttribute('data-pausado');
      pausa.textContent = pausado ? 'Retomar animação' : 'Pausar animação';
    });
  }
})();
