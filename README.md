# Seu GitHub é o seu currículo

Slides da palestra (Slidev) + roteiro de cerca de 38 minutos.

**Slides online:** https://brenoepics.github.io/talk-oracle-12-2026/

```bash
npm install
npm run dev          # abre os slides em http://localhost:3030 (aperte P para o modo apresentador)
npm run present      # abre só a tela da plateia (aperte F para tela cheia)
npm run update-data  # atualiza downloads do npm e dados do GitHub (rode na véspera)
npm run export       # gera palestra.pdf como backup offline (instala o Chromium na primeira vez)
npm run deploy       # publica os slides no GitHub Pages (branch gh-pages)
```

- `slides.md`: os 37 slides, com notas do apresentador em cada um
- `roteiro.md`: falas sugeridas, tempos, o que cortar se atrasar e a tabela de fontes
- `components/`: gráfico de contribuições, card do GitHub, gráfico de downloads, curva de probabilidade
- `data/`: números reais usados nos slides (npm e GitHub)

O site é publicado pela branch `gh-pages`. Depois de mudar os slides, rode `npm run deploy`.
