# TCC · Autores citados

App de estudo no estilo "Duolingo" sobre os **autores e as fontes** do TCC *A gestão da inadimplência em uma administradora de benefícios frente às exigências regulatórias da ANS*.

Todo o conteúdo vem exclusivamente do texto do TCC.

## Abas
- **Início**: XP, dias seguidos, meta diária e progresso por tema.
- **Autores**: 12 obras acadêmicas e 4 fontes institucionais, com o que cada uma defende, onde é citada, ressalvas e referência.
- **Seções**: quem é citado em cada seção do TCC.
- **Mapa**: mapa mental dos autores por tema.
- **Cards**: 26 flashcards com caixas de revisão.
- **Quiz**: 40 perguntas em 5 temas, simulado de 20 e revisão de erros.
- **Banca**: 22 perguntas de avaliador sobre as fontes, com respostas sugeridas, modo de treino e pontos de atenção.

## Estrutura
Site estático, sem build.

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Visual, abas e lógica |
| `tcc-autores.js` | Autores, fontes e citações por seção |
| `tcc-questoes.js` | Temas e perguntas do quiz |
| `tcc-mapa.js` | Mapa mental e cartas extras |
| `tcc-banca.js` | Perguntas da banca e pontos de atenção |

O progresso fica salvo no `localStorage` do navegador.

A versão anterior, com o resumo completo do TCC, glossário e perguntas de banca sobre todo o trabalho, está no histórico do Git (commit `8dda574`).

## Publicar no GitHub Pages
Settings → Pages → Branch `main`, pasta `/ (root)`.
