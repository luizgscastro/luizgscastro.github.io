/* Portfólio — lógica desta demonstração: todo texto vem de dados.js; a secretária só lê a agenda, quem confirma é o aplicativo do salão. */
(function () {
  'use strict';
  var D = window.Demo, P = window.DemoPainel, X = D.dados, T = X.textos;
  var $ = function (id) { return document.getElementById(id); };
  var copia = function (o) { return JSON.parse(JSON.stringify(o)); };
  var roteiro = copia(X.conversa);
  var E = roteiro.estados;
  var agenda, reserva, pendente, cancelado, modo;
  var desatualizada = false;

  function zerar() {
    agenda = {};
    X.profissionais.forEach(function (p) {
      agenda[p.id] = {};
      X.horarios.forEach(function (h) { agenda[p.id][h] = p.ocupados.indexOf(h) === -1 ? 'livre' : 'ocupado'; });
    });
    reserva = null; pendente = null; cancelado = null; modo = 'marcar';
  }
  function prof(id) { return X.profissionais.filter(function (p) { return p.id === id; })[0]; }
  function servico(id) { return X.servicos.filter(function (s) { return s.id === id; })[0]; }
  function idade() { return desatualizada ? X.sincronia.idade_velha : X.sincronia.idade_ok; }
  function descrever(r) {
    return { hora: r.hora, profissional: prof(r.prof).rotulo, servico: servico(r.servico).em_frase };
  }
  function livres(filtro) {
    var lista = [];
    X.horarios.forEach(function (h) {
      X.profissionais.forEach(function (p) {
        if ((!filtro || filtro === p.id) && agenda[p.id][h] === 'livre') lista.push({ hora: h, prof: p.id });
      });
    });
    return lista;
  }
  function rotuloVaga(v) { return D.texto(T.opcao_horario, { hora: v.hora, profissional: prof(v.prof).rotulo }); }
  function opcoesVagas(lista) {
    return lista.map(function (v) { return { rotulo: rotuloVaga(v), vai: 'link', define: { hora: v.hora, alvo: v.prof } }; });
  }
  function soltarPendente() {
    if (!pendente) return;
    agenda[pendente.prof][pendente.hora] = 'livre';
    pendente = null;
    desenharAgenda();
  }
  function dadoVelho(e, api) {
    e.bot = [D.texto(T.dado_velho, { idade: idade() })];
    e.eventos = [];
    e.opcoes = [{ rotulo: T.voltar, vai: 'inicio' }];
    api.evento(D.texto(T.evento_velho, { limite: X.sincronia.limite }));
  }
  function semReserva(e) {
    e.bot = [T.sem_reserva];
    e.eventos = [];
    e.opcoes = [{ rotulo: T.marcar, vai: 'servico' }, { rotulo: T.voltar, vai: 'inicio' }];
  }

  var chat = window.DemoChat.criar({
    raiz: $('conversa'),
    roteiro: roteiro,
    bastidores: $('bastidores'),
    acoes: {
      servico: function () { soltarPendente(); modo = 'marcar'; },
      horario: function (api) {
        soltarPendente();
        var e = E.horario;
        if (desatualizada) { dadoVelho(e, api); return; }
        var lista = livres(modo === 'remarcar' ? '' : api.estado.prof);
        api.evento(D.texto(T.evento_consulta, { idade: idade() }));
        if (!lista.length) {
          e.bot = [T.sem_livres];
          e.opcoes = [{ rotulo: T.outro_profissional, vai: 'profissional' }, { rotulo: T.voltar, vai: 'inicio' }];
          return;
        }
        e.bot = [D.texto(T.horarios_livres, { idade: idade(), livres: lista.map(rotuloVaga).join(T.separador) })];
        e.opcoes = opcoesVagas(lista);
      },
      link: function (api) {
        pendente = { hora: api.estado.hora, prof: api.estado.alvo, servico: api.estado.servico };
        agenda[pendente.prof][pendente.hora] = 'aguardando';
        E.link.opcoes = [
          { rotulo: X.link.confirmei, vai: 'confirmado' },
          { rotulo: T.outro_horario, vai: modo === 'remarcar' ? 'remarcar' : 'horario' }
        ];
        desenharAgenda();
      },
      confirmado: function (api) {
        if (modo === 'remarcar' && reserva) {
          agenda[reserva.prof][reserva.hora] = 'livre';
          api.evento(D.texto(T.evento_liberado, descrever(reserva)));
        }
        reserva = pendente;
        pendente = null;
        modo = 'marcar';
        agenda[reserva.prof][reserva.hora] = 'seu';
        desenharAgenda();
      },
      remarcar: function (api) {
        soltarPendente();
        modo = 'remarcar';
        var e = E.remarcar;
        if (!reserva) { semReserva(e); return; }
        if (desatualizada) { dadoVelho(e, api); return; }
        api.estado.servico = reserva.servico;
        var lista = livres('');
        api.evento(D.texto(T.evento_consulta, { idade: idade() }));
        e.bot = [D.texto(T.remarcar, { atual: D.texto(T.atual, descrever(reserva)), livres: lista.map(rotuloVaga).join(T.separador) })];
        e.opcoes = opcoesVagas(lista).concat([{ rotulo: T.manter, vai: 'inicio' }]);
      },
      cancelar: function () {
        soltarPendente();
        modo = 'marcar';
        var e = E.cancelar;
        if (!reserva) { semReserva(e); return; }
        e.bot = [D.texto(X.cancelar.bot, { atual: D.texto(T.atual, descrever(reserva)) })];
        e.opcoes = [{ rotulo: X.cancelar.sim, vai: 'cancelado' }, { rotulo: T.manter, vai: 'inicio' }];
      },
      cancelado: function () {
        cancelado = reserva;
        agenda[reserva.prof][reserva.hora] = 'livre';
        reserva = null;
        desenharAgenda();
      }
    },
    valores: function (id) {
      var r = id === 'cancelado' ? cancelado : (pendente || reserva);
      var v = r ? descrever(r) : {};
      v.idade = idade();
      v.lista_servicos = X.servicos.map(function (s) { return D.texto(T.lista_servico, { servico: s.rotulo, duracao: s.duracao }); }).join(T.separador);
      return v;
    },
    aoRecomecar: function () { zerar(); desenharAgenda(); }
  });

  function celula(estado) {
    if (estado === 'aguardando') return { estado: 'atencao', texto: T.aguardando };
    if (estado === 'seu') return { estado: 'ok', texto: T.seu };
    return estado === 'livre' ? T.livre : T.ocupado;
  }
  function desenharAgenda() {
    var linhas = X.horarios.map(function (h) {
      return [h].concat(X.profissionais.map(function (p) { return celula(agenda[p.id][h]); }));
    });
    P.tabela($('agenda'), [T.coluna_horario].concat(X.profissionais.map(function (p) { return p.rotulo; })), linhas, T.legenda_agenda);
  }
  function desenharSincronia() {
    var s = $('sincronia');
    s.textContent = '';
    s.append(P.selo(desatualizada ? 'atencao' : 'ok', desatualizada
      ? D.texto(T.sincronia_velha, { idade: X.sincronia.idade_velha, limite: X.sincronia.limite })
      : D.texto(T.sincronia_ok, { idade: X.sincronia.idade_ok })));
    var b = $('desatualizar');
    b.setAttribute('aria-pressed', desatualizada ? 'true' : 'false');
    b.textContent = desatualizada ? T.botao_atualizar : T.botao_desatualizar;
  }
  $('desatualizar').addEventListener('click', function () { desatualizada = !desatualizada; desenharSincronia(); });

  zerar();
  desenharAgenda();
  desenharSincronia();

  D.executar(X.roteiro_auto, function (passo) {
    if (passo.desatualizar) { desatualizada = true; desenharSincronia(); }
    var p = (passo.conversa || []).reduce(function (q, rotulo) { return q.then(function () { return chat.escolher(rotulo); }); }, chat.pronto);
    return p.then(function () { if (passo.foco) $('secao-agenda').focus(); });
  });
})();
