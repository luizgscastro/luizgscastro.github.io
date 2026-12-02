/* Portfólio — tema claro ou escuro: segue o sistema até a pessoa escolher. */
(function () {
  'use strict';
  var CHAVE = 'portfolio-tema';
  var raiz = document.documentElement;
  function ler() { try { return window.localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) {
    try { if (v) { window.localStorage.setItem(CHAVE, v); } else { window.localStorage.removeItem(CHAVE); } } catch (e) { return; }
  }
  var salvo = ler();
  if (salvo === 'claro' || salvo === 'escuro') raiz.setAttribute('data-tema', salvo);

  function sistemaEscuro() { return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches); }
  function atual() { return raiz.getAttribute('data-tema') || (sistemaEscuro() ? 'escuro' : 'claro'); }

  function montar() {
    var botao = document.getElementById('botao-tema');
    if (!botao) return;
    var seguir = document.getElementById('seguir-sistema');
    function pintar() {
      botao.setAttribute('aria-pressed', atual() === 'escuro' ? 'true' : 'false');
      if (seguir) seguir.hidden = !raiz.hasAttribute('data-tema');
    }
    botao.hidden = false;
    botao.addEventListener('click', function () {
      var novo = atual() === 'escuro' ? 'claro' : 'escuro';
      raiz.setAttribute('data-tema', novo);
      gravar(novo);
      pintar();
    });
    if (seguir) {
      seguir.addEventListener('click', function () {
        raiz.removeAttribute('data-tema');
        gravar(null);
        pintar();
        botao.focus();
      });
    }
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) mq.addEventListener('change', pintar);
    }
    pintar();
  }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', montar); } else { montar(); }
})();
