// Conteúdo extraído exclusivamente do TCC

const CHAPTERS = [
  ["1 Introdução", ["Saúde suplementar é regulada pela ANS; administradoras intermedeiam operadoras, entidades e beneficiários e cuidam de faturamento, arrecadação e inadimplência.", "A RN 593/2023 disciplinou notificação e cancelamento por inadimplência: mais controle de prazos, comprovação e rastreabilidade.", "Problema: como a RN 593 influencia a gestão da inadimplência em administradoras de benefícios?", "Método: aplicada, qualitativa, exploratória e descritiva, em 4 etapas, com estudo de caso único na Sentinela (nome fictício)."]],
  ["2 Referencial teórico", ["2.1 Origem: IAPs, Caixas (Cassi), INPS em 1966; a complexidade levou à criação da ANS.", "2.2 ANS (Lei 9.961/2000), NIP e RN 196/2009; administradoras como centralizadoras nos planos coletivos de adesão.", "2.3 Inadimplência afeta fluxo de caixa e previsibilidade; é processo de prevenção, monitoramento, cobrança e recuperação.", "2.4 RN 593: notificação, prazos e comprovação; vigência 01/12/2024; penalidades desde 01/02/2025; RN 617/2024 inclui administradoras.", "2.5 Desafios: rastreabilidade, planilhas e sistemas sem integração, fornecedores externos e coordenação entre agentes."]],
  ["3 Caso Sentinela", ["3.1 Fundada em 2009, Vila Velha (ES); Núcleo criado em janeiro de 2025, coordenado pela autora.", "3.2 Régua: D-5, D0, D+1 (preventiva); D+3 (corretiva); D90 (assessoria, protesto, negativação).", "3.3 Checklist antes do cancelamento: prazo (50º dia), canal e evidência, cumulatividade (60 dias).", "3.4 Serasa out/2025: Brasil 49,22%, SP 52,64%, ES 43,07%; carteira do ES com inadimplência elevada.", "3.5 Maior sensibilidade: interface entre inadimplência e conformidade regulatória."]],
  ["4 Análise e discussão", ["4.1 Inadimplência é questão de gestão, não só de cobrança.", "4.2 Ações preventivas valem se os dados e o registro das comunicações forem confiáveis.", "4.3 RN 593 aumenta a complexidade e gera o acúmulo compulsório de boletos.", "4.4 Rastreabilidade é requisito central. 4.5 Dependência de sistemas e terceiros.", "4.6 Estratégias diferenciadas por risco. 4.7 Quatro frentes de aprimoramento. 4.8 Cinco impactos. 4.9 Conclusão."]],
  ["5 Considerações finais", ["Objetivos atendidos; régua estruturada é importante, mas insuficiente com informações fragmentadas.", "Limitações: caso único com observação participante; questionário sem retorno.", "Futuro: amostras amplas, indicadores antes e depois, custos operacionais da adequação."]]
];

const FACTS = [
  ["19/12/2023", "Data da RN 593"], ["18/10/2024", "Data da RN 617"], ["01/12/2024", "Início da vigência da RN 593"],
  ["01/02/2025", "Observação para penalidades"], ["2000", "Lei 9.961 cria a ANS"], ["2009", "RN 196 e fundação da Sentinela"],
  ["Jan/2025", "Criação do Núcleo"], ["D-5 a D90", "Régua de cobrança"], ["50º dia", "Prazo da notificação prévia"],
  ["60 dias", "Prazo legal de inadimplência"], ["5 dias", "Prazo de resposta à NIP"], ["49,22%", "Inadimplentes no Brasil (Serasa)"],
  ["52,64%", "São Paulo (Serasa)"], ["43,07%", "Espírito Santo (Serasa)"], ["4", "Etapas metodológicas"], ["5", "Objetivos específicos e impactos"]
];

const MAP = [
  { t: "Problema e objetivos", col: "#0f766e", kids: [
    ["Pergunta", ["Como a RN 593/2023 influencia a gestão da inadimplência em administradoras?"]],
    ["Objetivo geral", ["Analisar a influência das exigências da RN 593"]],
    ["5 objetivos específicos", ["Descrever o processo", "Identificar exigências da RN", "Analisar impactos em cobrança, notificação, bloqueio e cancelamento", "Identificar pontos críticos e riscos", "Avaliar influência na eficiência"]]
  ]},
  { t: "Método", col: "#2563eb", kids: [
    ["Tipo", ["Aplicada", "Qualitativa", "Exploratória", "Descritiva"]],
    ["4 etapas", ["1 Bibliográfica (SciELO, Google Acadêmico, BVS)", "2 Documental (RN 593, RN 617, Serasa, procedimentos internos)", "3 Estudo de caso e observação participante", "4 Triangulação e discussão"]],
    ["Cuidados e limites", ["Nome fictício por sigilo", "Questionário sem retorno", "Caso único"]]
  ]},
  { t: "Referencial", col: "#7c3aed", kids: [
    ["2.1 Origem", ["IAPs", "Caixas de Assistência (Cassi)", "INPS (1966)"]],
    ["2.2 ANS e administradoras", ["Lei 9.961/2000", "NIP (5 dias)", "RN 196/2009", "Backoffice, cadastro, faturas e cobrança"]],
    ["2.3 Inadimplência", ["Cândido e Pinto: fluxo de caixa", "Prevenção, monitoramento, cobrança, recuperação"]],
    ["2.4 RN 593", ["Notificação, prazos e comprovação", "Vigência 01/12/2024", "Penalidades 01/02/2025", "RN 617/2024"]],
    ["2.5 Desafios", ["Rastreabilidade", "Planilhas e sistemas isolados", "Fornecedores externos", "Coordenação entre agentes"]]
  ]},
  { t: "Caso Sentinela", col: "#c2410c", kids: [
    ["Organização", ["Fundada em 2009", "Vila Velha (ES)", "Núcleo criado em jan/2025"]],
    ["Régua", ["Preventiva: D-5, D0, D+1", "Corretiva: D+3", "Reativa: D90"]],
    ["Checklist", ["Prazo: 50º dia", "Canal e evidência", "Cumulatividade: 60 dias"]],
    ["Por estado", ["Brasil 49,22%", "SP 52,64%", "ES 43,07%", "Carteira específica no ES"]]
  ]},
  { t: "Resultados", col: "#be123c", kids: [
    ["Achados", ["Complexidade operacional", "Acúmulo compulsório de boletos", "Rastreabilidade central", "Dependência de sistemas e terceiros", "Estratégias por risco"]],
    ["5 impactos", ["Financeiro", "Operacional", "Regulatório", "Tecnológico", "Estratégico"]],
    ["4 frentes de aprimoramento", ["Integração de dados", "Automatização", "Controle de evidências", "Segmentação"]]
  ]},
  { t: "Conclusão", col: "#4d7c0f", kids: [
    ["Mensagem", ["Efetividade depende de integração, automação dos pontos de controle e segmentação por risco", "Conformidade no desenho do processo desde a origem"]],
    ["Futuro", ["Amostras amplas", "Indicadores antes e depois", "Custos da adequação"]]
  ]}
];
