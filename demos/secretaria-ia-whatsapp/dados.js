/* Portfólio — dados fictícios desta demonstração: salão, profissionais e agenda inventados. */
window.DEMO_DADOS = Object.freeze(
{
  "textos": {
    "sincronia_ok": "Base de leitura sincronizada com a agenda do salão há {idade}.",
    "sincronia_velha": "Última sincronização há {idade}, acima do limite de {limite}: com este dado a secretária não afirma horário.",
    "botao_desatualizar": "Simular agenda desatualizada",
    "botao_atualizar": "Voltar à agenda sincronizada",
    "coluna_horario": "Horário",
    "legenda_agenda": "Agenda de sábado por profissional",
    "livre": "Livre",
    "ocupado": "Ocupado",
    "aguardando": "Link enviado",
    "seu": "Seu horário",
    "opcao_horario": "{hora} com {profissional}",
    "lista_servico": "{servico} ({duracao})",
    "separador": ", ",
    "voltar": "Voltar ao início",
    "marcar": "Marcar um horário",
    "outro_profissional": "Ver outro profissional",
    "outro_horario": "Prefiro outro horário",
    "manter": "Manter meu horário",
    "horarios_livres": "Consultei a agenda, sincronizada há {idade}. Livres no sábado: {livres}. Qual prefere?",
    "sem_livres": "Não há horário livre no sábado com essa escolha. Quer ver outro profissional?",
    "dado_velho": "A agenda que eu tenho foi sincronizada há {idade} e pode estar desatualizada. Para não afirmar um horário errado, passei sua conversa para a recepção do salão.",
    "remarcar": "Seu horário: {atual}. Para qual quer mudar? Livres no sábado: {livres}.",
    "sem_reserva": "Não encontrei horário seu na agenda sincronizada. Quer marcar um?",
    "atual": "{servico} às {hora} com {profissional}",
    "evento_consulta": "Ferramenta horarios_livres (somente leitura) · dado de {idade}",
    "evento_liberado": "Sincronização: {hora} com {profissional} liberado na agenda",
    "evento_velho": "Dado com mais de {limite}: a secretária não afirma horário e passa a conversa para a recepção"
  },
  "sincronia": { "idade_ok": "5 min", "idade_velha": "3 h", "limite": "1 h" },
  "horarios": ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
  "profissionais": [
    { "id": "a", "rotulo": "Profissional A", "ocupados": ["09:00", "14:00", "16:00"] },
    { "id": "b", "rotulo": "Profissional B", "ocupados": ["10:00", "11:00", "15:00"] }
  ],
  "servicos": [
    { "id": "corte", "rotulo": "Corte", "em_frase": "corte", "duracao": "40 min" },
    { "id": "barba", "rotulo": "Barba", "em_frase": "barba", "duracao": "30 min" },
    { "id": "escova", "rotulo": "Escova", "em_frase": "escova", "duracao": "45 min" }
  ],
  "conversa": {
    "rotulo_agente": "Secretária do Salão A",
    "rotulo_pessoa": "Você",
    "inicio": "inicio",
    "padrao": "Nesta demonstração eu entendo marcar, remarcar, cancelar e serviços. Escolha uma das opções abaixo.",
    "livre": [
      { "palavras": ["remarcar", "trocar", "mudar"], "vai": "remarcar" },
      { "palavras": ["cancelar", "desmarcar"], "vai": "cancelar" },
      { "palavras": ["marcar", "agendar", "horario"], "vai": "servico" },
      { "palavras": ["servico", "duracao", "preco", "quanto"], "vai": "servicos" },
      { "palavras": ["atendente", "recepcao", "humano"], "vai": "recepcao" }
    ],
    "estados": {
      "inicio": {
        "bot": ["Olá! Sou a secretária virtual do Salão A. Posso marcar, remarcar ou cancelar seu horário e contar sobre os serviços."],
        "opcoes": [
          { "rotulo": "Marcar um horário", "vai": "servico" },
          { "rotulo": "Remarcar meu horário", "vai": "remarcar" },
          { "rotulo": "Cancelar meu horário", "vai": "cancelar" },
          { "rotulo": "Ver serviços", "vai": "servicos" }
        ]
      },
      "servicos": {
        "bot": ["Serviços e duração: {lista_servicos}. Os valores ficam na tabela do salão, que a recepção informa."],
        "opcoes": [{ "rotulo": "Marcar um horário", "vai": "servico" }, { "rotulo": "Voltar ao início", "vai": "inicio" }]
      },
      "servico": {
        "bot": ["Qual serviço?"],
        "opcoes": [
          { "rotulo": "Corte (40 min)", "vai": "profissional", "define": { "servico": "corte" } },
          { "rotulo": "Barba (30 min)", "vai": "profissional", "define": { "servico": "barba" } },
          { "rotulo": "Escova (45 min)", "vai": "profissional", "define": { "servico": "escova" } }
        ]
      },
      "profissional": {
        "bot": ["Com quem prefere?"],
        "opcoes": [
          { "rotulo": "Profissional A", "vai": "horario", "define": { "prof": "a" } },
          { "rotulo": "Profissional B", "vai": "horario", "define": { "prof": "b" } },
          { "rotulo": "Tanto faz", "vai": "horario", "define": { "prof": "" } }
        ]
      },
      "horario": { "bot": [], "opcoes": [] },
      "link": {
        "bot": ["Separei um horário de {servico} no sábado às {hora} com {profissional}. Para garantir, confirme pelo link que acabei de enviar, no aplicativo de agendamento do salão: é ele que guarda o horário e manda os lembretes."],
        "eventos": ["Link de confirmação enviado: {servico}, sábado às {hora} com {profissional}"],
        "opcoes": []
      },
      "confirmado": {
        "bot": ["Agenda sincronizada: horário de {servico} confirmado no sábado às {hora} com {profissional}. O aplicativo do salão manda o lembrete."],
        "eventos": ["Sincronização: {hora} com {profissional} confirmado no aplicativo do salão"],
        "opcoes": [
          { "rotulo": "Remarcar meu horário", "vai": "remarcar" },
          { "rotulo": "Cancelar meu horário", "vai": "cancelar" },
          { "rotulo": "Obrigado!", "vai": "fim" }
        ]
      },
      "remarcar": { "bot": [], "opcoes": [] },
      "cancelar": { "bot": [], "opcoes": [] },
      "cancelado": {
        "bot": ["Link de cancelamento enviado e usado no aplicativo: a agenda sincronizada já mostra {hora} com {profissional} livre de novo."],
        "eventos": ["Link de cancelamento enviado: {hora} com {profissional}", "Sincronização: {hora} com {profissional} liberado na agenda"],
        "opcoes": [{ "rotulo": "Marcar um horário", "vai": "servico" }, { "rotulo": "Obrigado!", "vai": "fim" }]
      },
      "recepcao": {
        "bot": ["Passei sua conversa para a recepção do Salão A. A partir daqui, uma pessoa da equipe responde."],
        "eventos": ["Conversa passada para a recepção a pedido do cliente"],
        "opcoes": [{ "rotulo": "Voltar ao início", "vai": "inicio" }]
      },
      "fim": {
        "bot": ["Por nada! Quando precisar, é só chamar."],
        "opcoes": [{ "rotulo": "Voltar ao início", "vai": "inicio" }]
      }
    }
  },
  "cancelar": {
    "bot": "Seu horário: {atual}. Quer cancelar? Envio o link para você cancelar no aplicativo do salão.",
    "sim": "Sim, cancelar"
  },
  "link": { "confirmei": "Pronto, confirmei no aplicativo" },
  "roteiro_auto": [
    { "conversa": ["Marcar um horário", "Corte (40 min)", "Profissional A", "10:00 com Profissional A"] },
    { "conversa": ["Pronto, confirmei no aplicativo"] },
    { "conversa": ["Remarcar meu horário", "14:00 com Profissional B", "Pronto, confirmei no aplicativo"] },
    { "conversa": ["Cancelar meu horário", "Sim, cancelar"] },
    { "desatualizar": true, "conversa": ["Marcar um horário", "Barba (30 min)", "Profissional B"], "foco": true }
  ]
}
);
