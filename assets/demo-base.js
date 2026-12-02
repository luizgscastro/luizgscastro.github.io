/* Portfólio — base das demonstrações: dados fictícios, sem rede. */
(function () {
  'use strict';
  var params = new URLSearchParams(window.location.search);
  var auto = params.get('roteiro') === 'auto';
  var passo = parseInt(params.get('passo') || '0', 10) || 0;
  var reduzido = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function el(tag, classe, texto) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texto != null) e.textContent = texto;
    return e;
  }
  function num(n, casas) {
    var c = casas || 0;
    return new Intl.NumberFormat('pt-BR', { minimumFractionDigits: c, maximumFractionDigits: c }).format(n);
  }
  function texto(modelo, valores) {
    return String(modelo).replace(/\{([a-z_0-9]+)\}/g, function (m, k) {
      return valores && valores[k] != null ? String(valores[k]) : m;
    });
  }
  function esperar(ms) {
    return new Promise(function (r) { setTimeout(r, (auto || reduzido) ? 0 : ms); });
  }
  function fim(n) { document.documentElement.setAttribute('data-demo', 'fim-' + n); }
  function executar(passos, executor) {
    if (!auto) return;
    var total = passo > 0 ? Math.min(passo, passos.length) : passos.length;
    var p = Promise.resolve();
    passos.slice(0, total).forEach(function (s, i) { p = p.then(function () { return executor(s, i); }); });
    p.then(function () { return esperar(0); }).then(function () { fim(total); });
  }

  window.Demo = {
    dados: window.DEMO_DADOS || {},
    auto: auto, passo: passo, reduzido: reduzido,
    el: el, num: num, texto: texto, esperar: esperar, fim: fim, executar: executar
  };
})();
