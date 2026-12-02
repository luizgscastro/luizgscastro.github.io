/* Portfólio — peças de painel das demonstrações: gráficos em SVG próprio, sem biblioteca e sem rede. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var D = window.Demo;
  var ESTADOS = {
    ok: { texto: 'No prazo', forma: '●' },
    atencao: { texto: 'Atenção', forma: '▲' },
    critico: { texto: 'Crítico', forma: '■' }
  };

  var el = D.el;
  function svg(tag, attrs) {
    var e = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    return e;
  }
  var num = D.num;
  function selo(estado, textoProprio) {
    var info = ESTADOS[estado] || ESTADOS.ok;
    var s = el('span', 'estado estado-' + estado);
    s.append(el('span', 'estado-forma', info.forma), document.createTextNode(' ' + (textoProprio || info.texto)));
    s.firstChild.setAttribute('aria-hidden', 'true');
    return s;
  }
  function kpis(raiz, itens) {
    raiz.textContent = '';
    var dl = el('dl', 'painel-kpis');
    itens.forEach(function (i) {
      var d = el('div', 'kpi' + (i.estado ? ' kpi-' + i.estado : ''));
      d.append(el('dt', null, i.rotulo));
      var dd = el('dd', null, i.valor);
      d.append(dd);
      if (i.nota || i.estado) {
        var nota = el('dd', 'kpi-nota');
        if (i.estado) nota.append(selo(i.estado, i.textoEstado));
        if (i.nota) nota.append(document.createTextNode((i.estado ? ' · ' : '') + i.nota));
        d.append(nota);
      }
      dl.append(d);
    });
    raiz.append(dl);
  }
  function barras(raiz, itens, opc) {
    opc = opc || {};
    raiz.textContent = '';
    if (opc.titulo) raiz.append(el('h3', 'painel-titulo', opc.titulo));
    var max = opc.max || Math.max.apply(null, itens.map(function (i) { return i.valor; }).concat([1]));
    var ul = el('ul', 'painel-barras-demo');
    itens.forEach(function (i) {
      var li = el('li');
      var nome = el('span', 'pb-rotulo', i.rotulo);
      var trilha = el('span', 'pb-trilha');
      trilha.setAttribute('aria-hidden', 'true');
      var barra = el('span', 'pb-barra' + (i.estado ? ' pb-' + i.estado : ''));
      barra.style.width = Math.max(0, Math.min(100, (i.valor / max) * 100)) + '%';
      trilha.append(barra);
      var valor = el('span', 'pb-valor', i.texto || (num(i.valor) + (opc.sufixo || '')));
      li.append(nome, trilha, valor);
      if (i.estado) li.append(selo(i.estado, i.textoEstado));
      ul.append(li);
    });
    raiz.append(ul);
  }
  function linhas(raiz, cfg) {
    raiz.textContent = '';
    var L = 640, A = 260, mE = 44, mD = 16, mT = 16, mB = 40;
    var max = cfg.max || Math.max.apply(null, cfg.series.reduce(function (a, s) { return a.concat(s.valores); }, [1]));
    var n = cfg.rotulos.length;
    var x = function (i) { return mE + (n === 1 ? 0 : i * (L - mE - mD) / (n - 1)); };
    var y = function (v) { return mT + (A - mT - mB) * (1 - v / max); };
    var idT = 'g-' + Math.random().toString(36).slice(2, 8);
    var figura = el('figure', 'painel-grafico');
    if (cfg.titulo) figura.append(el('figcaption', 'painel-titulo', cfg.titulo));
    var s = svg('svg', { viewBox: '0 0 ' + L + ' ' + A, role: 'img', 'aria-labelledby': idT + '-t ' + idT + '-d', preserveAspectRatio: 'xMidYMid meet' });
    var t = svg('title', { id: idT + '-t' }); t.textContent = cfg.titulo || 'Gráfico';
    var d = svg('desc', { id: idT + '-d' }); d.textContent = cfg.descricao || '';
    s.append(t, d);
    [0, .25, .5, .75, 1].forEach(function (f) {
      var yy = y(max * f);
      s.append(svg('line', { x1: mE, x2: L - mD, y1: yy, y2: yy, class: 'grade-linha' }));
      var tx = svg('text', { x: mE - 8, y: yy + 4, 'text-anchor': 'end', class: 'eixo-texto' });
      tx.textContent = num(max * f) + (cfg.sufixo || '');
      s.append(tx);
    });
    cfg.rotulos.forEach(function (r, i) {
      if (n > 8 && i % Math.ceil(n / 8) !== 0 && i !== n - 1) return;
      var ancora = i === 0 ? 'start' : (i === n - 1 ? 'end' : 'middle');
      var tx = svg('text', { x: x(i), y: A - 14, 'text-anchor': ancora, class: 'eixo-texto' });
      tx.textContent = r;
      s.append(tx);
    });
    cfg.series.forEach(function (serie) {
      var pts = serie.valores.map(function (v, i) { return v == null ? null : x(i) + ',' + y(v); }).filter(Boolean);
      s.append(svg('polyline', { points: pts.join(' '), class: 'serie serie-' + (serie.tipo || 'cheia') }));
      serie.valores.forEach(function (v, i) {
        if (v != null && serie.tipo !== 'tracejada') s.append(svg('circle', { cx: x(i), cy: y(v), r: 3.5, class: 'ponto ponto-' + (serie.tipo || 'cheia') }));
      });
    });
    figura.append(s);
    var legenda = el('ul', 'painel-legenda');
    cfg.series.forEach(function (serie) {
      var li = el('li', 'legenda-' + (serie.tipo || 'cheia'));
      li.append(el('span', 'legenda-amostra'), document.createTextNode(serie.nome));
      li.firstChild.setAttribute('aria-hidden', 'true');
      legenda.append(li);
    });
    figura.append(legenda);
    var tab = el('table', 'sr');
    var cab = el('tr'); cab.append(el('th', null, 'Período'));
    cfg.series.forEach(function (serie) { cab.append(el('th', null, serie.nome)); });
    tab.append(cab);
    cfg.rotulos.forEach(function (r, i) {
      var tr = el('tr'); tr.append(el('th', null, r));
      cfg.series.forEach(function (serie) { tr.append(el('td', null, serie.valores[i] == null ? '—' : num(serie.valores[i]) + (cfg.sufixo || ''))); });
      tab.append(tr);
    });
    figura.append(tab);
    raiz.append(figura);
  }
  function tabela(raiz, colunas, linhasDados, legenda) {
    raiz.textContent = '';
    var caixa = el('div', 'painel-tabela');
    caixa.tabIndex = 0;
    caixa.setAttribute('role', 'region');
    caixa.setAttribute('aria-label', legenda || 'Tabela');
    var t = el('table');
    if (legenda) t.append(el('caption', 'sr', legenda));
    var cab = el('tr');
    colunas.forEach(function (c) { var th = el('th', null, c); th.scope = 'col'; cab.append(th); });
    var thead = el('thead'); thead.append(cab); t.append(thead);
    var tb = el('tbody');
    linhasDados.forEach(function (l) {
      var tr = el('tr');
      l.forEach(function (c) {
        var td = el('td');
        if (c && typeof c === 'object') { td.append(selo(c.estado, c.texto)); } else { td.textContent = c; }
        tr.append(td);
      });
      tb.append(tr);
    });
    t.append(tb);
    caixa.append(t);
    raiz.append(caixa);
  }
  function seletor(raiz, cfg) {
    var id = 'sel-' + Math.random().toString(36).slice(2, 8);
    var w = el('div', 'painel-seletor');
    var l = el('label', null, cfg.rotulo); l.htmlFor = id;
    var s = el('select'); s.id = id;
    cfg.opcoes.forEach(function (o) { var op = el('option', null, o.rotulo); op.value = o.valor; s.append(op); });
    if (cfg.valor != null) s.value = cfg.valor;
    s.addEventListener('change', function () { cfg.aoMudar(s.value); });
    w.append(l, s);
    raiz.append(w);
    return s;
  }
  function intervalo(fn, ms, botao) {
    var id = null;
    function rodar() { id = setInterval(fn, ms); botao.textContent = 'Pausar atualização'; botao.setAttribute('aria-pressed', 'false'); }
    function parar() { clearInterval(id); id = null; botao.textContent = 'Retomar atualização'; botao.setAttribute('aria-pressed', 'true'); }
    botao.addEventListener('click', function () { if (id) parar(); else rodar(); });
    if (D.reduzido || D.auto) parar(); else rodar();
    return { parar: parar };
  }

  window.DemoPainel = { kpis: kpis, barras: barras, linhas: linhas, tabela: tabela, seletor: seletor, intervalo: intervalo, selo: selo, num: num, el: el };
})();
