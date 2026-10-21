# 1. Auditoria do estado atual (21/10/2026)

Ponto de partida: tema publicado com o refinamento de UX do PR #14 + #15 (modo claro/escuro, mega menu, cards sem troca de
foto). Medições feitas na **loja ao vivo**.

## Repositório e tema

| Item | Estado |
|---|---|
| Tema | Ipanema seccionável, sem fork, ID 14700418 (publicado); Amazonas 6025602 de reserva |
| Envio | `tema/templates/**` e `tema/config/settings_data.json`; o resto do tema (`static/`, `snippets/`) é só leitura |
| CSS personalizado | 11,4 mil de 15 mil caracteres antes desta fase; o build recusa passar do limite |
| Código próprio | `estilos/` (CSS), `componentes/` (HTML/JS dos blocos "code"), `scripts/aplicar-tema.py` (build) |
| Testes | `testes/`: prévia local, funcional, regressão, axe, desempenho (sem Lighthouse até aqui) |
| Marca | `material/LOGO HEADGLITCH/`: caveira com glitch índigo/coral, palavra "HEADGLITCH." em fonte pixel, versões B (traço preto, fundo transparente) e P (fundo preto); fontes Orbitron e VT323 (com todos os acentos do português) |

O logo e o favicon do cabeçalho vêm do **painel** (imagem enviada), não do tema. Hoje o cabeçalho usa o ícone em quadro
preto, que fica "colado" no cabeçalho escuro.

## Lighthouse ao vivo (mediana de 3 rodadas, Lighthouse 12.6.1, celular com limitação simulada)

| Página | Perf | Acess. | Boas práticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Home | 67 | 100 | 79 | 92 | 3,7 s | 0,018 | 857 ms |
| Categoria | **40** | 100 | 79 | 92 | **9,6 s** | **0,202** | 714 ms |
| Produto | 68 | 95 | 79 | 92 | 4,1 s | 0,021 | 541 ms |
| Home (desktop) | 97 | 96 | 78 | 92 | 1,0 s | 0,062 | 50 ms |
| Categoria (desktop) | 86 | 91 | 78 | 92 | 2,3 s | 0,083 | 45 ms |
| Produto (desktop) | 95 | 92 | 78 | 92 | 1,1 s | 0,110 | 65 ms |

Relatórios completos: `testes/saida/lighthouse/publicado-21-10-*.json` (não versionados; recrie com `npm run lighthouse`).

## Causas encontradas

| Problema | Evidência | Causa | Origem |
|---|---|---|---|
| CLS 0,12 na categoria (celular) | rastreamento: grade sobe 216 px em 1,6 s | o tema esconde a coluna de filtros do desktop só no CSS **assíncrono**; até ele chegar, a coluna ocupa espaço | tema |
| CLS no desktop (0,03 por página) | `main` desce 43 px | a barra de navegação nasce com `visibility:hidden; height:0` inline e só aparece quando o JS do tema roda | tema |
| SEO 92: "links não rastreáveis" (63 na categoria) | `<a class="js-variant-button">` e `js-price-filter-empty` sem `href` | variações e "Limpar" são âncoras sem destino; também **não recebem foco do teclado** | tema |
| "Nome acessível ≠ texto visível" | `product-item-link` com `aria-label` só com o nome; "Comprar" com `aria-label` "Compra rápida…" | HTML do tema | tema |
| Alvos de toque pequenos | botões de compartilhar 20 px | o seletor do CSS anterior não pegava `.social-share-link` | nosso |
| Ordem de títulos | `h3.product-description-heading` logo após o `h1` | HTML do tema | tema |
| Variação sem estoque igual às outras | estilo `.btn-variant` com `!important` apagava `.btn-variant-no-stock` | nosso | nosso |
| Boas práticas 78–79 | `third-party-cookies`, `inspector-issues` | pixels do Meta, TikTok e Google | terceiros |
| TBT alto no celular | 540–860 ms | JS do tema + pixels de terceiros | tema/terceiros |
| Página 404 sem o tema novo | `x-cache: hit` com conteúdo antigo | cache da plataforma | Nuvemshop |
| Lista de categorias no filtro (`<ul>` com `<div>` e `<a>` dentro) | axe `list` | HTML do tema; mexer quebraria o acordeão | tema (documentado) |

## Dados do catálogo

| Problema | Produtos | Situação |
|---|---|---|
| Filtro "Cor" mostrando tamanhos | 3 mouse pads CSGO (Logo 1, Mapas 1, Imperatriz Empress 2) com propriedade **Cor** preenchida com 60x40…90x40cm | o painel não troca o tipo da propriedade (só "Eliminar"); recriar muda os IDs das variações. Autorizado recriar mantendo SKU e estoque; ver relatório final |
| Filtro "Tamanho" com grafias separadas ("70x30" e "70x30cm") | 95 produtos com valores sem "cm" (o filtro já ignora maiúsculas) | **padronizado** pelo painel, editando só o texto do valor (IDs, SKU e estoque conferidos produto a produto) |
| "45X40cm" e "45X40" no mesmo produto | Jujutsu Kaisen Gojo e Sukuna 1 (duas estampas no mesmo tamanho) | mantido: são variações distintas; renomear criaria duplicata |
| "BigCommunity" | 6 categorias | renomeadas para **BIGCOMMUNITY** (endereços mantidos) |
