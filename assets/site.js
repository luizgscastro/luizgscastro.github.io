/* Portfólio — comportamento das páginas: só mostra, esconde e marca o que já está no HTML. */
(function () {
  'use strict';
  var reduzido = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function iniciarSlider(slider) {
    var pista = slider.querySelector('.slider-pista');
    var slides = Array.prototype.slice.call(pista.querySelectorAll('.slide'));
    var anterior = slider.querySelector('[data-anterior]');
    var proximo = slider.querySelector('[data-proximo]');
    var posicao = slider.querySelector('.slider-posicao');
    if (!pista || slides.length < 2 || !anterior || !proximo) return;
    var atual = 0;
    var aguardando = null;

    function marcar(i) {
      atual = i;
      slides.forEach(function (s, j) {
        var este = j === i;
        s.classList.toggle('atual', este);
        if (este) { s.removeAttribute('inert'); } else { s.setAttribute('inert', ''); }
      });
      posicao.textContent = (i + 1) + ' de ' + slides.length;
      anterior.disabled = i === 0;
      proximo.disabled = i === slides.length - 1;
    }
    function irPara(i) {
      var alvo = Math.max(0, Math.min(slides.length - 1, i));
      var s = slides[alvo];
      var esquerda = s.offsetLeft - (pista.clientWidth - s.clientWidth) / 2;
      pista.scrollTo({ left: esquerda, behavior: reduzido ? 'auto' : 'smooth' });
      marcar(alvo);
    }
    function maisProximo() {
      var centro = pista.scrollLeft + pista.clientWidth / 2;
      var melhor = 0, distancia = Infinity;
      slides.forEach(function (s, j) {
        var d = Math.abs(s.offsetLeft + s.clientWidth / 2 - centro);
        if (d < distancia) { distancia = d; melhor = j; }
      });
      return melhor;
    }
    pista.addEventListener('scroll', function () {
      clearTimeout(aguardando);
      aguardando = setTimeout(function () {
        var j = maisProximo();
        if (j !== atual) marcar(j);
      }, 120);
    });
    anterior.addEventListener('click', function () { irPara(atual - 1); });
    proximo.addEventListener('click', function () { irPara(atual + 1); });
    slider.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); irPara(atual - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); irPara(atual + 1); }
    });
    slider.classList.add('ativo');
    marcar(0);
  }

  function iniciarAreas(lista) {
    var cartoes = Array.prototype.slice.call(lista.querySelectorAll('.area-cartao'));
    function ativar(c) { cartoes.forEach(function (o) { o.classList.toggle('ativo', o === c); }); }
    cartoes.forEach(function (c) {
      c.addEventListener('mouseenter', function () { ativar(c); });
      c.addEventListener('focus', function () { ativar(c); });
    });
    if (cartoes.length) ativar(cartoes[0]);
  }

  function iniciarFiltro(barra) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('.grade .card'));
    var botoesArea = Array.prototype.slice.call(barra.querySelectorAll('[data-area]'));
    var botaoDemo = barra.querySelector('[data-filtro-demo]');
    var contagem = document.getElementById('contagem');
    var area = 'todas';
    var soDemo = false;

    function aplicar() {
      var n = 0;
      cards.forEach(function (c) {
        var mostra = (area === 'todas' || c.getAttribute('data-area') === area) && (!soDemo || c.getAttribute('data-demo') === 'sim');
        c.hidden = !mostra;
        if (mostra) n++;
      });
      botoesArea.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-area') === area ? 'true' : 'false'); });
      if (botaoDemo) botaoDemo.setAttribute('aria-pressed', soDemo ? 'true' : 'false');
      if (contagem) contagem.textContent = n + (n === 1 ? ' trabalho' : ' trabalhos');
    }
    botoesArea.forEach(function (b) {
      b.addEventListener('click', function () { area = b.getAttribute('data-area'); aplicar(); });
    });
    if (botaoDemo) botaoDemo.addEventListener('click', function () { soDemo = !soDemo; aplicar(); });
    var pedido = new URLSearchParams(window.location.search).get('area');
    if (pedido && botoesArea.some(function (b) { return b.getAttribute('data-area') === pedido; })) area = pedido;
    barra.hidden = false;
    aplicar();
  }

  document.querySelectorAll('[data-slider]').forEach(iniciarSlider);
  document.querySelectorAll('.areas').forEach(iniciarAreas);
  var barra = document.getElementById('filtro-barra');
  if (barra) iniciarFiltro(barra);
})();
