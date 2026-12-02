/* Portfólio — dados fictícios desta demonstração: estúdio, serviços e projetos inventados. */
window.DEMO_DADOS = Object.freeze(
{
  "textos": {
    "rotulo_tema": "Tema",
    "subir": "Subir",
    "subir_rotulo": "Subir a seção {secao}",
    "remover": "Remover",
    "remover_rotulo": "Remover {item}",
    "contagem": "Site montado com {secoes} seção(ões), {servicos} serviço(s) e {projetos} projeto(s), na ordem da configuração.",
    "sem_secao": "Nenhuma seção marcada: o site fica vazio.",
    "lista_cheia": "Limite de {n} itens nesta demonstração.",
    "botao_site": "Fale comigo",
    "sobre_texto": "Estúdio pequeno que entrega sites rápidos, acessíveis e fáceis de manter.",
    "contato_texto": "Formulário de contato e redes, lidos da configuração.",
    "secoes": { "abertura": "Abertura", "sobre": "Sobre", "servicos": "Serviços", "trabalhos": "Trabalhos", "contato": "Contato" }
  },
  "config": {
    "nome": "Estúdio A",
    "cargo": "Design e desenvolvimento de sites",
    "chamada": "Sites claros, rápidos e fáceis de manter.",
    "tema": "areia",
    "secoes": ["abertura", "sobre", "servicos", "trabalhos", "contato"]
  },
  "temas": [
    { "id": "areia", "rotulo": "Areia", "fundo": "#f5efe6", "superficie": "#ffffff", "texto": "#1f1a14", "acento": "#8a3b12" },
    { "id": "noite", "rotulo": "Noite", "fundo": "#14181f", "superficie": "#1d232c", "texto": "#eef1f5", "acento": "#7cc4ff" }
  ],
  "servicos": ["Site institucional", "Portfólio", "Página de evento"],
  "projetos": ["Site do Café A", "Portfólio do Estúdio C"],
  "limite_itens": 6,
  "estilo": {
    "espaco": "16px",
    "espaco_pequeno": "8px",
    "borda": "4px",
    "fina": "1px",
    "raio": "8px",
    "titulo": "26px",
    "peso": "800",
    "colunas": "repeat(auto-fill, minmax(150px, 1fr))"
  },
  "roteiro_auto": [
    { "nome": "Estúdio B", "chamada": "Sites para pequenos negócios, prontos em semanas." },
    { "servico": "Loja virtual simples" },
    { "projeto": "Site da Padaria D" },
    { "tema": "noite" },
    { "subir": "trabalhos", "ocultar": "sobre", "foco": true }
  ]
}
);
