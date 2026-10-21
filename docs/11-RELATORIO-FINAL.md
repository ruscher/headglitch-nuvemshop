# 11. Relatório final: HeadGlitch Next Generation

## Resumo

- **Identidade:** a loja ganhou uma identidade própria a partir do logo: o defeito RGB índigo/coral vira assinatura em títulos,
  cards e no palco do hero, junto com a Orbitron do kit oficial e a linguagem de terminal.
- **Home:** virou uma composição editorial:
  - slogan **BREAK THE ORDINARY. OWN THE GLITCH.**;
  - fita de fatos reais;
  - Universos para descobrir por paixão;
  - manifesto com fatos verdadeiros.
- **Problemas do tema corrigidos:** mobile, teclado e SEO:
  - a grade da categoria pulava 216 px;
  - variações eram inacessíveis e "não rastreáveis";
  - variação sem estoque era invisível.
- **Celular:** barra de compra fixa.

## O que mudou e onde ler

| Área | Documento |
|---|---|
| Diagnóstico com evidências (Lighthouse real, causas) | [01-AUDITORIA-ATUAL.md](01-AUDITORIA-ATUAL.md) |
| Identidade, paleta, tipografia, imagens, movimento | [02-DIRECAO-CRIATIVA.md](02-DIRECAO-CRIATIVA.md) |
| Tokens claro/escuro, escala tipográfica, componentes | [03-DESIGN-SYSTEM.md](03-DESIGN-SYSTEM.md) |
| Build, núcleo, dados.json, prévia, publicação e reversão | [04-ARQUITETURA.md](04-ARQUITETURA.md) |
| Home, componentes, produto, categoria, secundárias, marca | [05-IMPLEMENTACAO.md](05-IMPLEMENTACAO.md) |
| Larguras testadas e comportamento por faixa | [06-RESPONSIVIDADE.md](06-RESPONSIVIDADE.md) |
| axe, contraste, teclado | [07-ACESSIBILIDADE.md](07-ACESSIBILIDADE.md) |
| Medições antes/depois e metodologia | [08-PERFORMANCE.md](08-PERFORMANCE.md) |
| SEO e conversão | [09-SEO-E-CONVERSAO.md](09-SEO-E-CONVERSAO.md) |
| Testes executados e bugs corrigidos | [10-TESTES-E-CORRECOES.md](10-TESTES-E-CORRECOES.md) |
| Capturas antes/depois | [capturas/](capturas/) |

## Números principais

- **Testes:**
  - funcional: 42/42;
  - regressão: 180 carregamentos em 12 larguras e 3 modos, sem rolagem horizontal, imagem quebrada ou erro de JS;
  - axe: home e produto sem violações.
- **Desempenho (prévia, mesmo método):**
  - CLS do desktop caiu pela metade (home 0,039 → 0,011; categoria 0,051 → 0,024; produto 0,054 → 0,028);
  - LCP no mesmo nível.
- **Peso:**
  - `css_code`: 11,97 mil de 15 mil caracteres;
  - núcleo: 9,5 KB com gzip;
  - sem bibliotecas;
  - nenhuma imagem nova a baixar.

## Situação

- **Publicado** em 21/10/2026 (PR #16, merge `fe847ea`).
- **Logo e favicon:** trocados no painel.
- **Filtros de cor e tamanho:** corrigidos na origem.
- **Lighthouse ao vivo:** ver [08-PERFORMANCE.md](08-PERFORMANCE.md).
- **Núcleo sob demanda (PR #17) e reserva do espaço do logo (PR #18):** publicados.
- **CLS ao vivo:** zerado no celular nas 3 páginas (a categoria vinha de 0,202) e reduzido no desktop.
- **SEO e acessibilidade:** SEO 100 em home e produto; acessibilidade 100 no celular.
- Ver [08-PERFORMANCE.md](08-PERFORMANCE.md#resultado-final-ao-vivo-2110-depois-dos-prs-16-17-e-18).

## Pendências

| Item | Por que ficou | O que fazer |
|---|---|---|
| **Revincular as 12 variações CSGO** no Bling/UpSeller/HubNoov | os IDs mudaram na recriação (SKU iguais) | mapa em `analise/catalogo/csgo-mapa-ids-variacoes.tsv` |
| **Códigos de barras corrompidos** (`7,90E+12`) em 2.809 variações de 702 produtos | importação antiga por planilha; o EAN real se perdeu | reimportar os códigos corretos a partir do Bling/ERP (precisa do arquivo de origem) |
| **"Tamanhos", "CS GO", "Mousepad gamer", "Tamanha"** em 159 produtos | criam filtros separados de "Tamanho"; o painel só corrige recriando as variações (IDs novos) | decidir: recriar como nos CSGO (com o mapa de IDs) ou manter |
| Jujutsu Kaisen Gojo e Sukuna 1 ("45X40cm" e "45X40") | duas estampas no mesmo tamanho | separar por "Estampa" ou em dois produtos |
| Lista de categorias do filtro (`axe list`) | estrutura HTML do tema | só com fork ou correção da Nuvemshop |
| TBT e "cookies de terceiros" | JS do tema e pixels do Meta, TikTok e GA4 | revisar quais pixels são usados |
| LCP da categoria no Lighthouse celular | fade da 1ª foto controlado pelo JS do tema | só com fork |
| Página 404 em cache antigo | cache da plataforma | se persistir, chamado no suporte |

## Publicação e reversão

Ver [04-ARQUITETURA.md](04-ARQUITETURA.md#publicação-e-reversão). O merge na `main` não publica nada.
