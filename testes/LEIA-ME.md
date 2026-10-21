# Testes do tema (prévia local, sem publicar)

O plano só tem duas vagas de tema: o publicado e o Amazonas, que serve de reserva. Por isso não existe um rascunho para
testar. Os testes abrem a loja publicada no Chromium (Playwright) e trocam, antes de a página carregar, o CSS personalizado
e o bloco "núcleo" pelos do repositório (retirando o núcleo publicado) e recriam as seções novas da home a partir de
`tema/templates/pages/home.json`. Também simulam `product_hover` desligado. Nada é enviado à Nuvemshop.

Os pixels de marketing (Meta, TikTok, Google) ficam bloqueados para os testes não poluírem as métricas. Os testes de carrinho
adicionam itens a uma sessão anônima e nunca finalizam a compra.

```bash
python3 scripts/aplicar-tema.py      # gera css_code e os blocos a partir de estilos/ e componentes/
cd testes && npm install && npx playwright install chromium
npm run funcional                    # aparência, mega menu (teclado/Esc), busca, filtro, compra rápida, menu do celular
npm run regressao                    # 7 larguras × 10 páginas: rolagem horizontal, erros de JS, imagens quebradas
TEMAS=dark,auto-dark LARG=375,1366 npm run regressao
npm run acessibilidade               # axe-core (WCAG 2.2 A/AA), antes × depois, claro e escuro
npm run desempenho                   # LCP, CLS, TBT, requisições, KB de JS/CSS; antes × depois (celular 4G lento + CPU 4×)
npm run lighthouse                   # Lighthouse real na loja publicada (3 páginas × celular/desktop, mediana); ROTULO=nome RODADAS=3
node inspecionar.mjs <url> <largura> "<expressão JS>"   # avalia uma expressão numa página da prévia
node shot.mjs saida/home.png 1366 dark https://headglitch.com.br/ mega   # captura (ações: mega, menu, menuraiz, tema, hovercard, scroll<px>)
```

Variáveis úteis: `NOVO=0` (loja como está publicada), `CHROME=/caminho/do/chrome`.
As saídas ficam em `testes/saida/`, que não é versionada.
