/* Portfólio — lógica desta demonstração: todo texto vem de dados.js; o site de exemplo é montado só dos dados. */
(function () {
  'use strict';
  var D = window.Demo, P = window.DemoPainel, X = D.dados, T = X.textos, E = X.estilo;
  var $ = function (id) { return document.getElementById(id); };
  var copia = function (o) { return JSON.parse(JSON.stringify(o)); };
  var cfg = copia(X.config);
  var servicos = copia(X.servicos), projetos = copia(X.projetos);
  var ordem = cfg.secoes.slice();
  var ativas = {};
  ordem.forEach(function (s) { ativas[s] = true; });

  function tema() { return X.temas.filter(function (t) { return t.id === cfg.tema; })[0]; }
  function secoesAtivas() { return ordem.filter(function (s) { return ativas[s]; }); }

  /* Componentes do site de exemplo: só leem os tokens do tema, nunca cor literal */
  function titulo(texto, t) {
    var h = D.el('h3', null, texto);
    h.style.color = t.texto;
    h.style.borderLeftStyle = 'solid';
    h.style.borderLeftWidth = E.borda;
    h.style.borderLeftColor = t.acento;
    h.style.paddingLeft = E.espaco_pequeno;
    return h;
  }
  function cartoes(itens, t) {
    var ul = D.el('ul');
    ul.style.listStyle = 'none';
    ul.style.padding = '0';
    ul.style.margin = '0';
    ul.style.display = 'grid';
    ul.style.gridTemplateColumns = E.colunas;
    ul.style.gap = E.espaco_pequeno;
    itens.forEach(function (i) {
      var li = D.el('li', null, i);
      li.style.backgroundColor = t.superficie;
      li.style.color = t.texto;
      li.style.padding = E.espaco;
      li.style.borderRadius = E.raio;
      li.style.borderStyle = 'solid';
      li.style.borderWidth = E.fina;
      li.style.borderColor = t.acento;
      ul.append(li);
    });
    return ul;
  }
  var montar = {
    abertura: function (t) {
      var d = D.el('div');
      var n = D.el('p', null, cfg.nome);
      n.style.fontSize = E.titulo;
      n.style.fontWeight = E.peso;
      n.style.margin = '0';
      var b = D.el('span', null, T.botao_site);
      b.style.display = 'inline-block';
      b.style.padding = E.espaco_pequeno;
      b.style.borderStyle = 'solid';
      b.style.borderWidth = E.fina;
      b.style.borderColor = t.acento;
      b.style.color = t.acento;
      b.style.borderRadius = E.raio;
      b.style.fontWeight = E.peso;
      d.append(n, D.el('p', null, cfg.cargo), D.el('p', null, cfg.chamada), b);
      return d;
    },
    sobre: function (t) { var d = D.el('div'); d.append(titulo(T.secoes.sobre, t), D.el('p', null, T.sobre_texto)); return d; },
    servicos: function (t) { var d = D.el('div'); d.append(titulo(T.secoes.servicos, t), cartoes(servicos, t)); return d; },
    trabalhos: function (t) { var d = D.el('div'); d.append(titulo(T.secoes.trabalhos, t), cartoes(projetos, t)); return d; },
    contato: function (t) { var d = D.el('div'); d.append(titulo(T.secoes.contato, t), D.el('p', null, T.contato_texto)); return d; }
  };

  function desenharSite() {
    var t = tema(), raiz = $('site');
    raiz.textContent = '';
    var site = D.el('div');
    site.style.backgroundColor = t.fundo;
    site.style.color = t.texto;
    site.style.padding = E.espaco;
    site.style.borderRadius = E.raio;
    site.style.display = 'grid';
    site.style.gap = E.espaco;
    var lista = secoesAtivas();
    lista.forEach(function (s) { site.append(montar[s](t)); });
    if (!lista.length) site.append(D.el('p', null, T.sem_secao));
    raiz.append(site);
    $('contagem').textContent = D.texto(T.contagem, { secoes: lista.length, servicos: servicos.length, projetos: projetos.length });
  }

  function desenharArquivos() {
    $('arquivo-config').textContent = JSON.stringify({ nome: cfg.nome, cargo: cfg.cargo, chamada: cfg.chamada, tema: cfg.tema, secoes: secoesAtivas() }, null, 2);
    $('arquivo-servicos').textContent = JSON.stringify(servicos, null, 2);
    $('arquivo-projetos').textContent = JSON.stringify(projetos, null, 2);
  }

  function desenharSecoes(foco) {
    var fs = $('secoes');
    Array.prototype.slice.call(fs.querySelectorAll('div')).forEach(function (n) { n.remove(); });
    ordem.forEach(function (s, i) {
      var linha = D.el('div');
      linha.style.display = 'flex';
      linha.style.alignItems = 'center';
      linha.style.justifyContent = 'space-between';
      linha.style.gap = E.espaco_pequeno;
      var l = D.el('label');
      var c = D.el('input');
      c.type = 'checkbox';
      c.checked = !!ativas[s];
      c.addEventListener('change', function () { ativas[s] = c.checked; desenhar(); });
      l.append(c, document.createTextNode(T.secoes[s]));
      var b = D.el('button', 'botao-demo-sec', T.subir);
      b.type = 'button';
      b.disabled = i === 0;
      b.setAttribute('aria-label', D.texto(T.subir_rotulo, { secao: T.secoes[s] }));
      b.addEventListener('click', function () { subir(s); desenharSecoes(s); desenhar(); });
      linha.append(l, b);
      fs.append(linha);
      if (foco === s) (b.disabled ? c : b).focus();
    });
  }

  function desenharLista(raiz, itens) {
    raiz.textContent = '';
    itens.forEach(function (item, i) {
      var li = D.el('li', 'bastidor');
      li.style.display = 'flex';
      li.style.alignItems = 'center';
      li.style.justifyContent = 'space-between';
      li.style.gap = E.espaco_pequeno;
      var b = D.el('button', 'botao-demo-sec', T.remover);
      b.type = 'button';
      b.setAttribute('aria-label', D.texto(T.remover_rotulo, { item: item }));
      b.addEventListener('click', function () { itens.splice(i, 1); desenhar(); });
      li.append(D.el('span', null, item), b);
      raiz.append(li);
    });
  }

  function desenhar() {
    desenharLista($('lista-servicos'), servicos);
    desenharLista($('lista-projetos'), projetos);
    desenharSite();
    desenharArquivos();
  }

  function subir(s) {
    var i = ordem.indexOf(s);
    if (i > 0) { ordem.splice(i, 1); ordem.splice(i - 1, 0, s); }
  }
  function adicionar(itens, campo, valor) {
    var v = String(valor || '').trim();
    if (!v) return;
    if (itens.length >= X.limite_itens) { $('contagem').textContent = D.texto(T.lista_cheia, { n: X.limite_itens }); return; }
    itens.push(v);
    if (campo) campo.value = '';
    desenhar();
  }

  ['nome', 'cargo', 'chamada'].forEach(function (k) {
    $(k).value = cfg[k];
    $(k).addEventListener('input', function () { cfg[k] = $(k).value; desenharSite(); desenharArquivos(); });
  });
  var selTema = P.seletor($('filtros'), {
    rotulo: T.rotulo_tema, valor: cfg.tema,
    opcoes: X.temas.map(function (t) { return { valor: t.id, rotulo: t.rotulo }; }),
    aoMudar: function (v) { cfg.tema = v; desenhar(); }
  });
  $('mais-servico').addEventListener('click', function () { adicionar(servicos, $('novo-servico'), $('novo-servico').value); });
  $('mais-projeto').addEventListener('click', function () { adicionar(projetos, $('novo-projeto'), $('novo-projeto').value); });
  ['novo-servico', 'novo-projeto'].forEach(function (id) {
    $(id).addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); $(id === 'novo-servico' ? 'mais-servico' : 'mais-projeto').click(); } });
  });
  desenharSecoes();
  desenhar();

  D.executar(X.roteiro_auto, function (p) {
    ['nome', 'cargo', 'chamada'].forEach(function (k) { if (p[k]) { cfg[k] = p[k]; $(k).value = p[k]; } });
    if (p.servico) adicionar(servicos, null, p.servico);
    if (p.projeto) adicionar(projetos, null, p.projeto);
    if (p.tema) { cfg.tema = p.tema; selTema.value = p.tema; }
    if (p.subir) subir(p.subir);
    if (p.ocultar) ativas[p.ocultar] = false;
    desenharSecoes();
    desenhar();
    if (p.foco) $('secao-site').focus();
    return Promise.resolve();
  });
})();
