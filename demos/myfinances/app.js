/* Portfólio — lógica desta demonstração: todo texto vem de dados.js; dinheiro só em centavos inteiros, formatado na hora de mostrar. */
(function () {
  'use strict';
  var D = window.Demo, P = window.DemoPainel, X = D.dados, T = X.textos;
  var $ = function (id) { return document.getElementById(id); };
  var copia = function (o) { return JSON.parse(JSON.stringify(o)); };
  var roteiro = copia(X.conversa);
  var E = roteiro.estados;
  var faturas, categorias, terceiros;

  function zerar() {
    faturas = copia(X.faturas);
    categorias = copia(X.categorias);
    terceiros = copia(X.terceiros.itens);
  }
  function moeda(c) { return D.texto(T.moeda, { valor: D.num(c / 100, 2) }); }
  function soma(lista, campo) { return lista.reduce(function (a, i) { return a + i[campo]; }, 0); }
  function categoria(id) { return categorias.filter(function (c) { return c.id === id; })[0]; }
  function lancamento(id) { return X.lancamentos.filter(function (l) { return l.id === id; })[0]; }
  function disponivel() { return X.cartao.limite - soma(faturas, 'total'); }
  function totalTerceiros() { return soma(terceiros, 'valor'); }

  /* Divide em parcelas inteiras: o resto de centavos vai para as primeiras, e a soma fecha exata */
  function parcelas(total, n) {
    var base = Math.floor(total / n), resto = total - base * n, lista = [];
    for (var i = 0; i < n; i++) lista.push(base + (i < resto ? 1 : 0));
    return lista;
  }
  function frases() {
    return X.lancamentos.map(function (l) { return { rotulo: l.frase, vai: 'proposta', define: { tipo: l.id } }; });
  }
  function resumo(l) {
    var c = categoria(l.categoria);
    var v = { descricao: l.descricao, valor: moeda(l.valor), categoria: c.rotulo, terceiro: X.terceiros.rotulo };
    if (l.terceiro) return D.texto(T.resumo_terceiro, v);
    if (l.parcelas > 1) {
      v.n = l.parcelas;
      v.parcela = moeda(parcelas(l.valor, l.parcelas)[0]);
      return D.texto(T.resumo_parcelado, v);
    }
    return D.texto(T.resumo_simples, v);
  }
  function efeito(l) {
    if (l.terceiro) return D.texto(T.efeito_terceiro, { terceiro: X.terceiros.rotulo, total: moeda(totalTerceiros()) });
    if (l.parcelas > 1) return D.texto(T.efeito_parcelado, { resto: l.parcelas - 1 });
    var c = categoria(l.categoria);
    return D.texto(T.efeito_simples, { categoria: c.rotulo, gasto: moeda(c.gasto), orcamento: moeda(c.orcamento) });
  }

  /* Grava o lançamento: fatura do ciclo, parcelas previstas, orçamento do mês e débito de terceiro */
  function gravar(l, api, evento) {
    var partes = parcelas(l.valor, l.parcelas);
    partes.forEach(function (v, i) {
      var f = faturas[Math.min(i, faturas.length - 1)];
      f.total += v;
      if (i > 0) f.previstas += 1;
    });
    if (l.terceiro) {
      terceiros.push({ data: X.hoje, descricao: l.descricao, valor: l.valor });
    } else {
      categoria(l.categoria).gasto += partes[0];
    }
    api.evento(D.texto(evento, { centavos: l.valor }));
    if (l.parcelas > 1) api.evento(D.texto(T.evento_parcelas, { n: l.parcelas - 1 }));
    if (l.terceiro) api.evento(D.texto(T.evento_terceiro, { terceiro: X.terceiros.rotulo, centavos: l.valor }));
    desenhar();
  }
  function semLimite(e, l, api) {
    e.bot = [D.texto(T.sem_limite, { disponivel: moeda(disponivel()), valor: moeda(l.valor) })];
    e.opcoes = frases();
    api.evento(T.evento_sem_limite);
  }

  E.inicio.opcoes = frases();
  E.descartado.bot = [T.descartado];
  E.descartado.opcoes = frases();

  var chat = window.DemoChat.criar({
    raiz: $('conversa'),
    roteiro: roteiro,
    bastidores: $('bastidores'),
    acoes: {
      proposta: function (api) {
        var l = lancamento(api.estado.tipo), e = E.proposta;
        api.evento(D.texto(T.evento_interpretar, { centavos: l.valor, categoria_id: l.categoria, n: l.parcelas }));
        if (l.valor > disponivel()) { semLimite(e, l, api); return; }
        if (l.valor <= X.limite_confirmacao) {
          gravar(l, api, T.evento_direto);
          e.bot = [D.texto(T.direto, { limite: moeda(X.limite_confirmacao), resumo: resumo(l), efeito: efeito(l) })];
          e.opcoes = frases();
          return;
        }
        e.bot = [D.texto(T.proposta, { resumo: resumo(l), limite: moeda(X.limite_confirmacao) })];
        e.opcoes = [{ rotulo: T.confirmar, vai: 'gravado' }, { rotulo: T.descartar, vai: 'descartado' }];
      },
      gravado: function (api) {
        var l = lancamento(api.estado.tipo), e = E.gravado;
        if (l.valor > disponivel()) { semLimite(e, l, api); return; }
        gravar(l, api, T.evento_gravar);
        e.bot = [D.texto(T.gravado, { efeito: efeito(l) })];
        e.opcoes = frases();
      },
      descartado: function (api) { api.evento(T.evento_descartado); }
    },
    aoRecomecar: function () { zerar(); desenhar(); }
  });

  function estadoCategoria(pct) {
    if (pct > X.faixas.critico) return 'critico';
    return pct >= X.faixas.atencao ? 'atencao' : 'ok';
  }
  function desenhar() {
    var aberta = faturas[0];
    /* No indicador a unidade fica no rótulo, para o número caber inteiro na coluna estreita */
    P.kpis($('kpis'), [
      { rotulo: T.kpi_limite, valor: D.num(disponivel() / 100, 2), nota: D.texto(T.kpi_limite_nota, { total: moeda(X.cartao.limite) }) },
      { rotulo: T.kpi_fatura, valor: D.num(aberta.total / 100, 2), nota: D.texto(T.kpi_fatura_nota, { fecha: aberta.fecha, vence: aberta.vence }) },
      { rotulo: T.kpi_gastos, valor: D.num(soma(categorias, 'gasto') / 100, 2), nota: D.texto(T.kpi_gastos_nota, { total: moeda(soma(categorias, 'orcamento')) }) },
      { rotulo: T.kpi_terceiros, valor: D.num(totalTerceiros() / 100, 2), nota: D.texto(T.kpi_terceiros_nota, { terceiro: X.terceiros.rotulo, n: terceiros.length }) }
    ]);
    $('kpis').firstChild.style.gridTemplateColumns = X.estilo.kpis_colunas;
    P.barras($('categorias'), categorias.map(function (c) {
      var pct = Math.round((c.gasto / c.orcamento) * 100), estado = estadoCategoria(pct);
      return { rotulo: c.rotulo, valor: pct, texto: D.texto(T.barra, { gasto: moeda(c.gasto), orcamento: moeda(c.orcamento) }), estado: estado, textoEstado: T['estado_' + estado] };
    }), { titulo: T.titulo_categorias, max: 100 });
    P.tabela($('faturas'), T.colunas_faturas, faturas.map(function (f) {
      return [f.rotulo, f.vence, moeda(f.total), D.num(f.previstas), f.aberta ? T.aberta : T.prevista];
    }), T.legenda_faturas);
    var linhas = terceiros.map(function (t) { return [t.data, t.descricao, moeda(t.valor)]; });
    linhas.push(['', T.total, moeda(totalTerceiros())]);
    P.tabela($('cobranca'), T.colunas_cobranca, linhas, T.legenda_cobranca);
    $('mensagem-cobranca').textContent = D.texto(T.mensagem_cobranca, { terceiro: X.terceiros.rotulo, n: terceiros.length, total: moeda(totalTerceiros()) });
  }

  $('ciclo').textContent = D.texto(T.ciclo, { hoje: X.hoje, fecha: X.faturas[0].fecha });
  zerar();
  desenhar();

  D.executar(X.roteiro_auto, function (passo) {
    var p = (passo.conversa || []).reduce(function (q, rotulo) { return q.then(function () { return chat.escolher(rotulo); }); }, chat.pronto);
    return p.then(function () { if (passo.foco) $('secao-painel').focus(); });
  });
})();
