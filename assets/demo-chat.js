/* Portfólio — conversa roteirizada das demonstrações: respostas vindas de DEMO_DADOS, sem IA e sem rede. */
(function () {
  'use strict';
  var D = window.Demo;

  function normalizar(t) {
    return String(t || '').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/\s+/g, ' ').trim();
  }

  function criar(cfg) {
    var roteiro = cfg.roteiro;
    var raiz = cfg.raiz;
    /* "rotulo_", e não "nome_": chave com "nome" é recusada nas demos com dado de pessoa (plano 2.10) */
    var nomeAgente = roteiro.rotulo_agente || 'Assistente';
    var nomePessoa = roteiro.rotulo_pessoa || 'Você';
    var fila = Promise.resolve();
    var atual = null;
    var ocupado = false;

    raiz.classList.add('chat-demo');
    var mensagens = D.el('ol', 'chat-mensagens');
    mensagens.setAttribute('aria-label', 'Conversa');
    mensagens.tabIndex = 0;
    /* Só a resposta é anunciada: a mensagem da própria pessoa não passa pela região viva */
    var anuncio = D.el('p', 'sr');
    anuncio.setAttribute('aria-live', 'polite');
    var digitando = D.el('p', 'chat-digitando', nomeAgente + ' está escrevendo…');
    digitando.hidden = true;
    var opcoes = D.el('div', 'chat-opcoes');
    opcoes.setAttribute('role', 'group');
    opcoes.setAttribute('aria-label', 'Respostas sugeridas');
    var form = D.el('form', 'chat-form');
    var idCampo = 'chat-campo-' + Math.random().toString(36).slice(2, 8);
    var rotulo = D.el('label', 'sr', 'Escreva uma mensagem');
    rotulo.htmlFor = idCampo;
    var campo = D.el('input', 'chat-campo');
    campo.id = idCampo; campo.type = 'text'; campo.autocomplete = 'off'; campo.maxLength = 120;
    campo.placeholder = 'Escreva ou escolha uma opção';
    var enviar = D.el('button', 'chat-enviar', 'Enviar');
    enviar.type = 'submit';
    form.append(rotulo, campo, enviar);
    var recomecar = D.el('button', 'chat-recomecar', 'Recomeçar conversa');
    recomecar.type = 'button';
    raiz.append(mensagens, anuncio, digitando, opcoes, form, recomecar);

    var api = {
      estado: {},
      ir: function (id) { return entrar(id); },
      responder: function (texto, destino, define) { return responder(texto, destino, define); },
      escolher: function (rotulo) { return fila.then(function () { return escolher(rotulo); }); },
      evento: function (t) { registrarEvento(t); }
    };

    function valores(id) { return cfg.valores ? cfg.valores(id, api) : {}; }
    function adicionar(de, texto) {
      var li = D.el('li', 'chat-msg chat-msg-' + de);
      li.append(D.el('span', 'chat-autor', de === 'agente' ? nomeAgente : nomePessoa), D.el('p', null, texto));
      mensagens.append(li);
      mensagens.scrollTop = mensagens.scrollHeight;
      if (de === 'agente') { anuncio.textContent = nomeAgente + ': ' + texto; }
    }
    function falar(textos) {
      textos.forEach(function (t) {
        fila = fila.then(function () {
          digitando.hidden = false;
          return D.esperar(Math.min(1200, 380 + t.length * 8));
        }).then(function () {
          digitando.hidden = true;
          adicionar('agente', t);
        });
      });
    }
    function registrarEvento(t) {
      if (!cfg.bastidores) return;
      cfg.bastidores.append(D.el('li', 'bastidor', t));
      var vazio = cfg.bastidores.parentNode && cfg.bastidores.parentNode.querySelector('.bastidores-vazio');
      if (vazio) vazio.hidden = true;
    }
    function mostrarOpcoes(estado) {
      opcoes.textContent = '';
      (estado.opcoes || []).forEach(function (o) {
        var b = D.el('button', 'chat-opcao', o.rotulo);
        b.type = 'button';
        b.addEventListener('click', function () { responder(o.texto || o.rotulo, o.vai, o.define); });
        opcoes.append(b);
      });
    }
    function entrar(id) {
      var estado = roteiro.estados[id];
      if (!estado) throw new Error('estado inexistente no roteiro: ' + id);
      atual = id;
      opcoes.textContent = '';
      if (cfg.acoes && cfg.acoes[id]) cfg.acoes[id](api);
      var v = valores(id);
      (estado.eventos || []).forEach(function (ev) {
        fila = fila.then(function () { return D.esperar(250); }).then(function () { registrarEvento(D.texto(ev, v)); });
      });
      falar((estado.bot || []).map(function (t) { return D.texto(t, v); }));
      fila = fila.then(function () {
        mostrarOpcoes(estado);
        ocupado = false;
        if (cfg.aoEntrar) cfg.aoEntrar(id, api);
      });
      return fila;
    }
    function responder(texto, destino, define) {
      if (ocupado) return fila;
      ocupado = true;
      opcoes.textContent = '';
      adicionar('pessoa', texto);
      if (define) Object.keys(define).forEach(function (k) { api.estado[k] = define[k]; });
      return entrar(destino);
    }
    function escolher(rotulo) {
      var estado = roteiro.estados[atual] || {};
      var o = (estado.opcoes || []).filter(function (x) { return x.rotulo === rotulo; })[0];
      if (!o) throw new Error('opção inexistente no estado ' + atual + ': ' + rotulo);
      return responder(o.texto || o.rotulo, o.vai, o.define);
    }
    function casar(texto) {
      var n = normalizar(texto);
      var estado = roteiro.estados[atual] || {};
      var regras = (estado.livre || []).concat(roteiro.livre || []);
      for (var i = 0; i < regras.length; i++) {
        for (var j = 0; j < regras[i].palavras.length; j++) {
          if (n.indexOf(normalizar(regras[i].palavras[j])) !== -1) return regras[i].vai;
        }
      }
      return null;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var texto = campo.value.trim();
      if (!texto || ocupado) return;
      campo.value = '';
      var destino = casar(texto);
      if (destino) { responder(texto, destino); return; }
      ocupado = true;
      adicionar('pessoa', texto);
      falar([roteiro.padrao || 'Nesta demonstração, escolha uma das opções abaixo.']);
      fila = fila.then(function () { mostrarOpcoes(roteiro.estados[atual]); ocupado = false; });
    });
    recomecar.addEventListener('click', function () {
      if (ocupado) return;
      mensagens.textContent = '';
      if (cfg.bastidores) {
        cfg.bastidores.textContent = '';
        var vazio = cfg.bastidores.parentNode && cfg.bastidores.parentNode.querySelector('.bastidores-vazio');
        if (vazio) vazio.hidden = false;
      }
      api.estado = {};
      if (cfg.aoRecomecar) cfg.aoRecomecar(api);
      ocupado = true;
      entrar(roteiro.inicio);
    });

    ocupado = true;
    api.pronto = entrar(roteiro.inicio);
    return api;
  }

  window.DemoChat = { criar: criar, normalizar: normalizar };
})();
