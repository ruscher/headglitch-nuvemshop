# 6. Responsividade

## Larguras testadas (regressão automática)

320, 360, 375, 390, 430, 768, 834, 1024, 1280, 1366, 1440 e 1920 px, em 10 páginas:
- home, categoria, cor, produto, busca;
- carrinho, institucional, contato, 404, login.

Modo claro em todas as larguras. Escuro e Automático (com sistema escuro) em 360, 834 e 1440 px.
Celular emulado com toque (`isMobile`, `hasTouch`).

Em cada página: rolagem horizontal, imagens quebradas, erros de JS e presença do núcleo. Resultado em
[10-TESTES-E-CORRECOES.md](10-TESTES-E-CORRECOES.md).

## Comportamento por faixa

| Faixa | Cabeçalho e navegação | Home | Listagens | Produto |
|---|---|---|---|---|
| ≤ 430 px | menu lateral com painel Produtos (atalhos de 92 px, acordeões, aparência); atalhos de categoria em pílulas roláveis; seletor de aparência só no menu | hero empilhado: slogan → H1 → CTAs de largura total → fatos → palco; universos em linha (foto 38% + chips) | 2 colunas, botão de 40 px | barra de compra fixa depois do botão real; WhatsApp sobe |
| 431–767 px | idem | universos em 1 coluna | 2 colunas | idem |
| 768–1023 px | menu horizontal; mega menu em 2 colunas; 1º toque abre e o 2º navega | hero lado a lado; o slogan acompanha a coluna (container query); universos em 2 colunas | **3 colunas** com o filtro lateral | barra de compra desligada |
| 1024–1180 px | mega menu sem o card de destaque | universos em 4 colunas | 4 colunas | — |
| ≥ 1181 px | mega menu completo (universos, camisetas/casa, comunidade, destaque, cores) | composição completa | 4 colunas | — |

## Detalhes

- **Áreas seguras:** a barra de compra usa `env(safe-area-inset-*)`, para aparelhos com entalhe e barra de gestos.
- **Alvos de toque:** ≥ 40 px no menu do celular; 36 px nos botões de compartilhar; 44 px nas variações.
- **Slogan:** cada linha tem até 9 caracteres e o tamanho é 10,4% da largura da coluna, então não quebra de 320 a 1920 px.
- **Fita:** gira −1,4° e é cortada nas bordas de propósito; a seção esconde o excesso (sem rolagem horizontal).
