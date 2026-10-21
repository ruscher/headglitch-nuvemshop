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

## Pendências

| Item | Por que ficou | O que fazer |
|---|---|---|
| **Publicar esta fase** | publicar exige autorização do dono da loja | autorizar; depois rodar `ROTULO=publicado-next npm run lighthouse` para a comparação real |
| **Logo horizontal branco e favicon** | o logo do cabeçalho e o favicon são configurados no painel (imagem enviada), não no tema | arquivos prontos em [`marca/`](../marca/); envio no painel junto com a publicação, mediante autorização |
| **Filtro "Cor" com tamanhos (3 mouse pads CSGO)** | o painel não troca o tipo da propriedade; recriar muda os IDs das variações | recriação autorizada com SKU e estoque iguais; feita depois do lote de tamanhos, com lista dos 12 SKUs para revincular no Bling/UpSeller/HubNoov |
| Jujutsu Kaisen Gojo e Sukuna 1 ("45X40cm" e "45X40") | duas estampas no mesmo tamanho; padronizar criaria duplicata | separar as estampas em outra propriedade (ex.: "Estampa") ou em dois produtos; decisão comercial |
| Lista de categorias do filtro (`axe list`) | estrutura HTML do tema controlada pelo JS do acordeão | só com fork ou correção da Nuvemshop |
| TBT e "cookies de terceiros" | JS do tema e pixels do Meta, TikTok e GA4 | revisar quais pixels são usados |
| LCP da categoria no Lighthouse celular | fade da primeira foto controlado pelo JS do tema | só com fork |
| Página 404 em cache antigo | cache da plataforma | conferir depois do envio; se persistir, chamado no suporte |

## Publicação e reversão

Ver [04-ARQUITETURA.md](04-ARQUITETURA.md#publicação-e-reversão). O merge na `main` não publica nada.
