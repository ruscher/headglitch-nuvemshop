# 3. Design system

Fonte da verdade: [`estilos/headglitch.css`](../estilos/headglitch.css) (tokens e componentes globais). Componentes de página
em [`estilos/`](../estilos/) (`nucleo.css`, `hero.css`, `home.css`, `campanha.css`).

## Tokens de cor (claro / escuro)

Definidos com `light-dark()`: o modo Automático segue o sistema só com CSS; Claro/Escuro fixam `data-hg-theme` no `<html>`.
Navegadores sem `light-dark()` ficam no claro.

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--hg-bg` | `#FFFFFF` | `#0C0C11` | fundo da página |
| `--hg-surface` | `#FFFFFF` | `#15151C` | cards, painéis |
| `--hg-surface-2` | `#F5F5F8` | `#1D1D26` | placas, botões suaves |
| `--hg-line` / `--hg-line-strong` | `#E7E7EE` / `#D6D6E0` | `#272732` / `#3A3A48` | bordas |
| `--hg-text` | `#15151B` | `#ECECF3` | texto |
| `--hg-muted` | `#5B5B67` | `#A9A9BA` | texto secundário |
| `--hg-accent` | `#3E3F86` | `#B4B5F3` | links, foco |
| `--hg-sale-bg` / `--hg-sale-fg` | `#FBE9E9` / `#9E3B3F` | `#3B2126` / `#F5ACAE` | desconto |
| `--hg-cta-bg` / `--hg-cta-fg` | `#0E0E12` / `#FFFFFF` | `#F1F1F6` / `#0E0E12` | botão de compra |
| `--danger` / `--success` / `--warning` | `#B4383C` / `#1F7A55` / `#93560F` | `#F0928F` / `#5FD3A2` / `#F0B061` | alertas (AA nos dois modos) |
| fixos da marca | índigo `#6061A8`, coral `#D66F71`, tinta `#0E0E12`, verde terminal `#3DDC97` | — | glitch, fita, status |

As variáveis do Ipanema (`--main-background`, `--main-foreground`, botões, selos, opacidades) apontam para esses tokens, então
modais, filtros, busca, carrinho e formulários trocam de modo sem regra por componente.
Contraste: todos os pares texto/fundo passam no WCAG AA (mínimo 5,29:1).

## Tipografia

| Estilo | Fonte | Tamanho | Uso |
|---|---|---|---|
| Slogan | Orbitron 900, caixa alta | 10,4 % da largura da coluna (`cqi`), 28–76 px | hero |
| Manifesto | Orbitron 900 | 32–84 px | manifesto |
| Título de seção | Orbitron 800, caixa alta | 24–38 px | `.hg-section-title`, `.heading-block.h2` |
| Título de universo | Orbitron 800 | 18–22 px | cards de universo |
| Preço | Space Grotesk 700 | 20 px (card), 17 px (celular) | cards, barra de compra |
| Interface | Space Grotesk 600–700 | 15–22 px | botões, H1 do hero |
| Texto | Inter | 13–18 px | descrições |
| Terminal | VT323 | 17–24 px | rótulos `> …`, fatos `[✓]` |

Fontes externas: só `fonts.gstatic.com` (Orbitron e VT323 com `@font-face`, `font-display: swap`).

## Forma, espaço e elevação

| Token | Valor |
|---|---|
| Raios | 999 px (pílulas e botões), 18–20 px (cards, palco), 12–14 px (campos, placas) |
| Espaço entre seções | 48–80 px (padding vertical das seções) |
| Grade técnica | 48 px |
| Elevação no hover | `translateY(-4px)` + sombra RGB −3/+3 px + sombra difusa `0 22px 44px -18px` |
| Curva | `cubic-bezier(.2,.7,.2,1)`, 0,22–0,6 s |

## Componentes

| Componente | Arquivo | Estados |
|---|---|---|
| Card de produto | headglitch.css | repouso, hover (mouse), foco (teclado), sem estoque |
| Botão de compra (card) | headglitch.css | suave → sólido no hover do card → índigo no hover do botão; 42 px (40 no celular) |
| CTA (`.hg-cta--solid`, `--ghost`) | hero.css | hover com glitch |
| Variação | headglitch.css | normal, selecionada, **sem estoque (tracejada + riscada + "(sem estoque)" no leitor de tela)** |
| Seletor de aparência | nucleo.css | popover (desktop), segmentado (celular) |
| Mega menu / painel do celular | nucleo.css | aberto por hover, foco ou toque; fecha com Esc |
| Universo | home.css | hover com glitch, chips de franquia |
| Fita | home.css | estática |
| Barra de compra | nucleo.css | aparece depois que o botão real sai da tela; desabilitada sem estoque |
| Faixa técnica do rodapé | nucleo.css | — |
