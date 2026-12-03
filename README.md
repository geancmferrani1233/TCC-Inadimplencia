# TCC · Estudo para a banca

App de estudo no estilo "Duolingo" para a apresentação do TCC **A gestão da inadimplência em uma administradora de benefícios frente às exigências regulatórias da ANS**.

Todo o conteúdo vem exclusivamente do texto do TCC. Onde o TCC não traz a informação, a resposta sugerida da aba Banca avisa.

## Abas
- **Início**: XP, dias seguidos, meta diária e progresso por tema.
- **Resumo**: resumo de 30 segundos, resumo por capítulo e números e datas.
- **Mapa**: mapa mental com ramos que abrem e fecham.
- **Glossário**: 55 termos (normas, setor, cobrança, método, caso e autores).
- **Cards**: 75 flashcards com caixas de revisão.
- **Quiz**: 50 perguntas em 5 temas, simulado de 20 e revisão de erros.
- **Banca**: 39 perguntas de avaliador com respostas sugeridas, modo de treino por sorteio e pontos de atenção do próprio TCC.

## Estrutura
Site estático, sem build.

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Visual, abas e lógica |
| `tcc-questoes.js` | Temas e perguntas do quiz |
| `tcc-glossario.js` | Glossário e cartas extras |
| `tcc-mapa.js` | Resumo por capítulo, números e mapa mental |
| `tcc-banca.js` | Perguntas da banca e pontos de atenção |

O progresso fica salvo no `localStorage` do navegador (chave `tcc-estudo-v1`).

## Publicar no GitHub Pages
Settings → Pages → Branch `main`, pasta `/ (root)`.

## Atualizar o conteúdo
Edite os arquivos `tcc-*.js` e mantenha o formato das listas. Perguntas do quiz: `[tema, pergunta, correta, [3 erradas], explicação, seção]`.
