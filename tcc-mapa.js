// Mapa mental por tema e cartas extras
const MAP = [
  { t: "Regulação e setor", col: "#1cb0f6", kids: [
    ["Pietrobon, Prado e Caetano (2008)", ["IAPs, Caixas (Cassi), INPS em 1966", "Expansão de arranjos privados", "Cita-se em 2.1"]],
    ["Santos, Malta e Merhy (2008)", ["Três dimensões: estrutura e funcionamento, econômica, assistencial", "Cita-se em 2.2 e 2.4"]],
    ["Salvatori e Ventura (2012)", ["Mediação ativa da ANS", "NIP: 5 dias", "Cita-se em 2.2"]],
    ["Trettel, Kozan e Scheffer (2018)", ["Escolhas regulatórias afetam contratos e relações", "Cita-se na introdução, em 2.4 e em 4.3"]]
  ]},
  { t: "Administradoras", col: "#58cc02", kids: [
    ["Soncini (2011)", ["RN 196/2009", "Centralizadoras nos planos coletivos de adesão", "Cobrança e inadimplência por delegação", "Cita-se três vezes em 2.2"]],
    ["Avelar (2019)", ["Administradoras como intermediárias", "Sustentabilidade depende de gestão e controle", "Cita-se em 1, 1.3 e 2.2"]]
  ]},
  { t: "Inadimplência e crédito", col: "#ffc800", kids: [
    ["Cândido e Pinto (2017)", ["Fluxo de caixa, previsibilidade, planejamento", "Cita-se em 1, 2.3 e 4.1"]],
    ["Castro (2013)", ["Estratégias de gestão e recuperação de crédito", "Contexto: financiamento habitacional", "Cita-se em 2.3"]],
    ["Pitorini, Balbinot e Losekan (2021)", ["Cobrança como processo organizacional", "Qualitativa e estudo de caso", "Cita-se em 2.3 e 2.5"]],
    ["Barboza (2013)", ["Previsão de inadimplência de operadoras", "Cita-se em 2.3"]]
  ]},
  { t: "Desempenho e gestão", col: "#ce82ff", kids: [
    ["Xavier, Souza e Avelar (2019)", ["Desempenho econômico-financeiro de operadoras", "Não trata de inadimplência", "Cita-se em 2.2"]],
    ["Jesus et al. (2019)", ["Indicadores financeiros e não financeiros", "Eficiência administrativa", "Cita-se em 2.2, 2.5 e 4.1"]]
  ]},
  { t: "Fontes institucionais", col: "#ff9600", kids: [
    ["ANS (2023) · RN 593", ["Objeto central do TCC", "Cita-se em 1, 1.3, 2.4 e 4.3"]],
    ["ANS (2024) · RN 617", ["Contempla administradoras que cobram", "Cita-se em 2.4"]],
    ["ANS (2026) · página", ["Vigência 01/12/2024 e penalidades 01/02/2025", "Cita-se em 2.4"]],
    ["Serasa Experian (2025)", ["49,22% Brasil, 52,64% SP, 43,07% ES", "Cita-se em 3.4"]]
  ]}
];

const FC_EXTRA = [
  ["Quais autores o TCC retoma na discussão dos resultados (Cap. 4)?", "Cândido e Pinto e Jesus et al. (4.1) e Trettel, Kozan e Scheffer (4.3)."],
  ["Quantas obras acadêmicas o TCC cita e de que período?", "Doze obras, de 2008 a 2021."],
  ["Quais autores sustentam a seção 2.3?", "Cândido e Pinto, Castro, Pitorini et al. e Barboza."],
  ["Quais autores sustentam a seção 2.2?", "Santos et al., Salvatori e Ventura, Soncini, Avelar, Xavier et al. e Jesus et al."],
  ["Qual a única fonte acadêmica da seção 2.1?", "Pietrobon, Prado e Caetano (2008)."],
  ["Quais fontes não são autores acadêmicos?", "RN 593, RN 617, página de consumidor da ANS (2026) e Mapa da Inadimplência da Serasa Experian (2025)."],
  ["Qual autor aparece em duas obras?", "Avelar: Avelar (2019) e Xavier, Souza e Avelar (2019)."],
  ["Qual ressalva o TCC faz sobre Xavier, Souza e Avelar?", "O estudo não tem a inadimplência como objeto específico."],
  ["Qual divergência há sobre Pitorini et al.?", "O texto diz 'prestadora de serviços na área da saúde'; a referência diz 'operadora de planos de saúde'."],
  ["Quais obras são dissertações?", "Soncini (2011), mestrado em Economia (PUC-SP), e Barboza (2013), mestrado profissional em Controladoria Empresarial (Mackenzie)."]
];
