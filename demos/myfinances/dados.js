/* Portfólio — dados fictícios desta demonstração: lar, cartão, pessoas e valores inventados, todos em centavos. */
window.DEMO_DADOS = Object.freeze(
{
  "textos": {
    "moeda": "R$ {valor}",
    "kpi_limite": "Limite disponível (R$)",
    "kpi_limite_nota": "Cartão A, de {total}",
    "kpi_fatura": "Fatura de dezembro (R$)",
    "kpi_fatura_nota": "fecha {fecha} · vence {vence}",
    "kpi_gastos": "Gastos do mês (R$)",
    "kpi_gastos_nota": "orçamento de {total}",
    "kpi_terceiros": "A receber de terceiros (R$)",
    "kpi_terceiros_nota": "{terceiro} · {n} item(ns)",
    "titulo_categorias": "Orçamento por categoria em dezembro",
    "barra": "{gasto} de {orcamento}",
    "estado_ok": "dentro do orçamento",
    "estado_atencao": "perto do orçamento",
    "estado_critico": "acima do orçamento",
    "ciclo": "Hoje é {hoje}, um dia fictício. A fatura de dezembro fecha em {fecha}: compra de hoje no Cartão A cai nela, e cada parcela seguinte vai para a fatura do seu mês.",
    "colunas_faturas": ["Fatura", "Vence", "Total", "Parcelas previstas", "Situação"],
    "legenda_faturas": "Faturas do Cartão A, da aberta às previstas",
    "aberta": "Aberta",
    "prevista": "Prevista",
    "colunas_cobranca": ["Data", "Item", "Valor"],
    "legenda_cobranca": "Extrato da cobrança de dezembro",
    "total": "Total",
    "mensagem_cobranca": "Mensagem pronta para {terceiro}: extrato de dezembro do Cartão A com {n} item(ns), total {total}, e o link da página da cobrança, que se responde sem criar conta.",
    "confirmar": "Confirmar",
    "descartar": "Descartar",
    "proposta": "Entendi assim: {resumo}. Como passa de {limite}, só gravo depois da sua confirmação.",
    "direto": "Abaixo de {limite}, gravo direto: {resumo}. {efeito}",
    "gravado": "Gravado. {efeito}",
    "descartado": "Descartado: nada foi gravado. Quer lançar outro gasto?",
    "sem_limite": "Não gravei: o Cartão A tem {disponivel} de limite disponível, menos que {valor}.",
    "resumo_simples": "{descricao}, {valor}, categoria {categoria}, no Cartão A, fatura de dezembro",
    "resumo_parcelado": "{descricao}, {valor} em {n}x de {parcela}, categoria {categoria}, no Cartão A a partir da fatura de dezembro",
    "resumo_terceiro": "{descricao}, {valor}, débito de {terceiro} no Cartão A, fatura de dezembro",
    "efeito_simples": "{categoria} agora soma {gasto} de {orcamento} no mês.",
    "efeito_parcelado": "Só a primeira parcela entra em dezembro; as outras {resto} ficam previstas nas próximas faturas e dão lugar às parcelas efetivas quando chegarem pela integração do cartão.",
    "efeito_terceiro": "Fica fora do seu orçamento. A cobrança de dezembro de {terceiro} já soma {total}.",
    "evento_interpretar": "Ferramenta interpretar_gasto: {centavos} centavos, categoria {categoria_id}, conta cartao_a, {n} parcela(s)",
    "evento_gravar": "Ferramenta registrar_lancamento no Lar A: {centavos} centavos, confirmado por você",
    "evento_direto": "Ferramenta registrar_lancamento no Lar A: {centavos} centavos, abaixo do limite de confirmação",
    "evento_parcelas": "{n} parcela(s) prevista(s) nas faturas seguintes, divididas sem perder centavo",
    "evento_terceiro": "Débito de terceiro: {terceiro}, {centavos} centavos, cobrança de dezembro atualizada",
    "evento_descartado": "Proposta descartada: nada gravado",
    "evento_sem_limite": "Gravação recusada: limite disponível insuficiente"
  },
  "estilo": { "kpis_colunas": "repeat(2, minmax(0, 1fr))" },
  "hoje": "03/12",
  "limite_confirmacao": 3000,
  "faixas": { "atencao": 80, "critico": 100 },
  "cartao": { "limite": 500000 },
  "faturas": [
    { "rotulo": "Dezembro", "fecha": "05/12", "vence": "12/12", "total": 184000, "previstas": 0, "aberta": true },
    { "rotulo": "Janeiro", "vence": "12/01", "total": 62000, "previstas": 2 },
    { "rotulo": "Fevereiro", "vence": "12/02", "total": 31000, "previstas": 1 },
    { "rotulo": "Março", "vence": "12/03", "total": 0, "previstas": 0 }
  ],
  "categorias": [
    { "id": "mercado", "rotulo": "Mercado", "orcamento": 120000, "gasto": 92000 },
    { "id": "fora", "rotulo": "Alimentação fora", "orcamento": 40000, "gasto": 21000 },
    { "id": "farmacia", "rotulo": "Farmácia", "orcamento": 25000, "gasto": 9000 },
    { "id": "casa", "rotulo": "Casa", "orcamento": 60000, "gasto": 18000 },
    { "id": "transporte", "rotulo": "Transporte", "orcamento": 50000, "gasto": 26000 }
  ],
  "terceiros": {
    "rotulo": "Pessoa B",
    "itens": [{ "data": "01/12", "descricao": "Combustível", "valor": 12000 }]
  },
  "lancamentos": [
    { "id": "mercado", "frase": "Gastei 50 no mercado", "descricao": "Compra no mercado", "valor": 5000, "categoria": "mercado", "parcelas": 1 },
    { "id": "tv", "frase": "Comprei uma TV de 1.200 em 4x", "descricao": "TV", "valor": 120000, "categoria": "casa", "parcelas": 4 },
    { "id": "terceiro", "frase": "A Pessoa B usou meu cartão: 80 na farmácia", "descricao": "Farmácia", "valor": 8000, "categoria": "farmacia", "parcelas": 1, "terceiro": true },
    { "id": "cafe", "frase": "Café de 8 na padaria", "descricao": "Café na padaria", "valor": 800, "categoria": "fora", "parcelas": 1 }
  ],
  "conversa": {
    "rotulo_agente": "Assistente do lar",
    "rotulo_pessoa": "Você",
    "inicio": "inicio",
    "padrao": "Nesta demonstração os valores são fixos: escolha uma das frases abaixo.",
    "estados": {
      "inicio": {
        "bot": ["Olá! Me conte o que gastou, do seu jeito: texto, foto ou áudio. Nesta demonstração, escolha uma das frases abaixo."],
        "opcoes": []
      },
      "proposta": { "bot": [], "opcoes": [] },
      "gravado": { "bot": [], "opcoes": [] },
      "descartado": { "bot": [], "opcoes": [] }
    }
  },
  "roteiro_auto": [
    { "conversa": ["Gastei 50 no mercado"] },
    { "conversa": ["Confirmar"] },
    { "conversa": ["Comprei uma TV de 1.200 em 4x", "Confirmar"] },
    { "conversa": ["A Pessoa B usou meu cartão: 80 na farmácia", "Confirmar"] },
    { "conversa": ["Café de 8 na padaria"], "foco": true }
  ]
}
);
