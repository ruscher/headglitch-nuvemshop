# 8. Performance

## Metodologia

Dois instrumentos, porque esta fase ainda não foi publicada:

1. **Lighthouse 12.6.1 na loja publicada** (`npm run lighthouse`):
   - celular com limitação simulada e desktop;
   - 3 páginas × 3 rodadas, mediana;
   - é a linha de base real.
2. **Prévia antes × depois** (`npm run desempenho`):
   - mesmo método nas duas colunas: o documento passa pela rota do Playwright nos dois casos;
   - celular: 412 px, 4G lento (1,6 Mbps, 150 ms) e CPU 4×; desktop sem limitação;
   - mediana de 3 rodadas;
   - pixels de marketing bloqueados;
   - o LCP absoluto fica abaixo do real porque o documento chega inteiro; vale a comparação.

INP: a loja ainda não tem dados de campo suficientes (CrUX) e o laboratório não mede INP sem interação real. TBT é o
indicador de laboratório usado.

## Linha de base ao vivo (Lighthouse, celular)

| Página | Perf | LCP | CLS | TBT |
|---|---|---|---|---|
| Home | 67 | 3,7 s | 0,018 | 857 ms |
| Categoria | 40 | 9,6 s | **0,202** | 714 ms |
| Produto | 68 | 4,1 s | 0,021 | 541 ms |

Tabela completa (desktop, acessibilidade, SEO e boas práticas) em [01-AUDITORIA-ATUAL.md](01-AUDITORIA-ATUAL.md).

## Correções de desempenho

| Problema | Correção | Efeito medido |
|---|---|---|
| Grade da categoria pulava 216 px no celular quando chegava o CSS assíncrono | regra de esconder os filtros do desktop repetida no CSS do `<head>` | rastreamento sem a mudança de 0,12 |
| Página descia 43 px no desktop quando o JS do tema mostrava a navegação | navegação visível desde o 1º quadro | CLS do desktop caiu pela metade (abaixo) |
| Troca de fonte mudava as quebras de linha do hero novo | H1 e subtítulo do hero com alias `font-display: optional` e fallback do sistema | CLS do hero no celular de 0,031 para 0,006 |
| Pré-carregar 4 fontes (testado) | **descartado**: competia com a imagem do LCP no 4G lento (+240 a +600 ms) | — |

## Prévia antes × depois (versão final)

| Perfil | Página | LCP | CLS | TBT |
|---|---|---|---|---|
| Celular | Home | 856 → 848 ms | 0,001 → 0,006 | 176 → 210 ms |
| Celular | Categoria | 952 → 924 ms | 0,006 → 0,006 | 177 → 262 ms |
| Celular | Produto | 2352 → 2516 ms | 0,008 → 0,008 | 186 → 190 ms |
| Desktop | Home | 352 → 352 ms | **0,039 → 0,011** | 0 → 0 |
| Desktop | Categoria | 456 → 444 ms | **0,051 → 0,024** | 0 → 0 |
| Desktop | Produto | 348 → 356 ms | **0,054 → 0,028** | 0 → 0 |

Leitura:
- **LCP:** fica dentro da variação entre rodadas (±200 ms já observados na mesma versão).
- **CLS do desktop:** caiu pela metade nas três páginas.
- **TBT da categoria no celular:** subiu (~+85 ms). O núcleo agora corrige cada item que a rolagem infinita adiciona (por um
  `MutationObserver` limitado a 1 quadro).

## Peso do código próprio

| Item | Tamanho | gzip |
|---|---|---|
| `css_code` (no `<head>`) | 11,97 mil de 15 mil caracteres | 3,2 KB |
| Núcleo (todas as páginas) | 32,4 KB | 9,5 KB |
| Seções da home (hero, fita, universos, campanha, manifesto) | 26,9 KB | 7,5 KB |
| Fontes novas | Orbitron (woff2, 1 arquivo variável) | — |
| Imagens novas | nenhuma: universos e hero usam fotos que o CDN da loja já serve; o destaque do mega menu só carrega quando o painel abre | — |

Sem bibliotecas, sem frameworks e sem requisições a domínios novos (só `fonts.gstatic.com`, já usado).

## O que ainda pesa (fora do alcance do tema)

- **JS do próprio tema e da plataforma:** a maior parte do TBT.
- **Pixels de terceiros** (Meta, TikTok, GA4, Cloudflare Insights):
  - aumentam o TBT;
  - geram os avisos de "cookies de terceiros" em Boas práticas (78–79).
  - Revisar o que é usado de fato é decisão de marketing.
- **LCP da categoria no Lighthouse celular (9,6 s):** a primeira foto da grade já tem `fetchpriority="high"`, mas aparece com
  efeito de fade controlado pelo JS do tema (lazysizes). Mexer nisso exige fork.

## Lighthouse ao vivo depois da publicação (21/10, 7 rodadas, celular)

**Atenção à metodologia:**
- o Lighthouse local tem rodadas "lentas": a primeira pintura fica presa em ~1,3 s, depois do evento `load`, e o LCP simulado
  pula para 9–11 s;
- isso acontece **antes e depois** (a categoria "antes" tinha 2 de 3 rodadas lentas);
- por isso o script agora separa as rodadas rápidas (`rapidas`, `lcpRapidas`).

| Página | Perf antes → depois (mediana) | Perf nas rodadas rápidas | CLS antes → depois | TBT antes → depois | SEO | Acess. |
|---|---|---|---|---|---|---|
| Home | 67 → **72** | 75 | 0,018 → 0,031 | 857 → **503 ms** | 92 → **100** | 100 |
| Categoria | 40 → **52** | 82 | **0,202 → 0,038** | 714 → 675 ms | 92 | 100 |
| Produto | 68 → 63 | 64 | 0,021 → 0,022 | 541 → 520 ms | 92 → **100** | 95 → **100** |

No desktop: home 97 → 98, categoria 86, produto 95 → 96. Acessibilidade 100 em home e produto, 95 na categoria.

## Correção pós-publicação: núcleo sob demanda

O produto no celular piorou (LCP das rodadas rápidas de ~4,0–4,7 s para ~4,1–5,2 s). A fase que cresceu foi o
"render delay": o núcleo montava o mega menu e o painel do celular durante a leitura da página e observava todo o DOM.

Correção:
- o mega menu é montado na 1ª passagem ou foco em "Produtos";
- o painel do celular é montado quando o menu abre;
- o observador fica só nas grades de produto e na compra rápida.

Até lá, o HTML nativo do menu continua na página, o que também ajuda o Google. Medido na prévia contra a versão publicada
(celular 4G lento, CPU 4×):

| Página | LCP | FCP | TBT |
|---|---|---|---|
| Produto | 3108 → **2508 ms** | 1252 → **640 ms** | 152 → 156 ms |
| Home | 836 → **752 ms** | 680 → 656 ms | 184 → **158 ms** |
| Categoria | 888 → 860 ms | 760 → 720 ms | 146 → 140 ms |

Desktop sem diferença. Funcional 42/42 com a mudança.
