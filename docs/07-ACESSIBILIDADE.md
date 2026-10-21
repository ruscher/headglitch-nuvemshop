# 7. Acessibilidade (WCAG 2.2 AA)

## axe-core 4.10 (WCAG 2.0/2.1/2.2 A e AA), desktop

| Página | Publicado antes desta fase | Depois, claro | Depois, escuro |
|---|---|---|---|
| Home | `aria-hidden-focus` | **nenhuma** | **nenhuma** |
| Categoria | `aria-hidden-focus`, `list` | `list` | `list` |
| Produto | `aria-hidden-focus`, `target-size` ×3 | **nenhuma** | **nenhuma** |

O `list` restante vem da estrutura do tema: o `<ul>` das categorias no filtro contém um `<div>` (acordeão "Ver mais") e um
`<a>`. Corrigir exigiria reescrever o acordeão que o JS do tema controla. Documentado como limitação.

## Correções

| Problema | Critério | Correção |
|---|---|---|
| Variações de produto sem foco (âncoras sem `href`) | 2.1.1 Teclado | `role="button"`, `tabindex="0"`, Enter/Espaço, `aria-pressed` |
| Variação sem estoque só com traço visual | 1.4.1 Uso de cor, 4.1.2 | tracejado + risco + "(sem estoque)" no nome acessível |
| "Comprar" de produto com variação era `<span>` | 2.1.1, 4.1.2 | `role="button"`, foco, Enter/Espaço |
| Nome acessível sem o texto visível | 2.5.3 Rótulo no nome | `aria-label` "Comprar: nome do produto"; link do card sem rótulo divergente |
| Busca visível com `aria-hidden="true"` | 4.1.2 | atributo sincronizado com a visibilidade, mesmo quando o JS do tema o recoloca |
| Botões de compartilhar com 20 px | 2.5.8 Tamanho do alvo | 36 px |
| Descrição em `h3` logo após o `h1` | 1.3.1 | `aria-level="2"` |
| Slogan com `aria-label` em `<p>` (atributo proibido) | 4.1.2 | removido; o texto do slogan é lido normalmente |
| Cores de alerta com 2,4–3:1 | 1.4.3 Contraste | tokens AA nos dois modos |

## Contraste dos tokens

Todos os pares de texto/fundo passam no AA nos dois modos. O menor é 5,29:1.
Inclui os fixos da marca:
- hero e manifesto (branco/`#C9C9D3`/`#B9B9C6` sobre `#0A0A0E`);
- fita (tinta sobre coral, 5,8:1);
- verde terminal (só decorativo, junto de texto).

## Teclado e foco

- Foco visível em índigo (`:focus-visible`) em todo o site.
- **Mega menu:** abre com foco; Seta para baixo entra no painel; Esc fecha e devolve o foco.
- **Seletor de aparência:** rádios nativos (setas), Esc e clique fora.
- **Menu do celular:** botões com ≥ 40 px.
- **Acordeões:** `<details>`.

## Movimento

- `prefers-reduced-motion` zera animações e transições.
- Com movimento reduzido, o palco do hero começa pausado. Ele sempre tem botão de pausa e para com o mouse ou o foco
  sobre ele.
- Nada pisca nem repete infinitamente.

## Limitações

O checkout é da Nuvemshop e não recebe o tema.
