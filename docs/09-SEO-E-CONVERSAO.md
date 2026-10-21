# 9. SEO e conversão

## SEO

| Item | Antes | Depois |
|---|---|---|
| H1 da home | "Seu setup tem comunidade." (slogan) | "Mouse pads gamer, camisetas e acessórios de anime, games, filmes e Linux." (descritivo); o slogan fica num `<p>` com `aria-label` |
| Links não rastreáveis (Lighthouse) | 63 na categoria, 20 no produto (variações e "Limpar" sem `href`) | recebem `role="button"`; o Lighthouse ignora âncoras com papel definido, e elas passam a funcionar no teclado |
| Links internos | menu nativo com 89 franquias em caixa alta | mega menu + seção Universos com 30 links estáticos para as franquias com mais produtos; todos testados (200) |
| Hierarquia de títulos | descrição do produto em `h3` logo após o `h1` | `aria-level="2"` |
| Categorias vazias | — | nenhuma visível (ver [AUDITORIA-CATALOGO.md](../analise/AUDITORIA-CATALOGO.md)); as de cor e BIGCOMMUNITY respondem 200 |
| Filtros | "Cor" com tamanhos; "Tamanho" com grafias duplicadas | tamanhos padronizados com "cm" (95 produtos); CSGO pendente |

**Dados estruturados:**
- produto, oferta e organização vêm do próprio tema (`snippets/structured-data`), com o preço e o estoque reais da
  plataforma;
- nada foi inventado: sem avaliações e sem preço fictício.

**Sem mudança em:** URLs, `canonical`, sitemap e meta descrições. As configurações de SEO do painel foram feitas antes, ver
[RELATORIO.md](../analise/RELATORIO.md).

## Conversão

- **Barra de compra fixa no celular:**
  - preço sempre visível e "Comprar" a um toque depois que o cliente rola até a descrição;
  - aciona o botão real (mesma variação e carrinho).
- **Universos:** atalho direto do interesse (anime, games, filmes, Linux) para a franquia.
- **CTA do hero:** "Ver mais vendidos" leva à listagem ordenada por vendas.
- **Variação sem estoque:**
  - fica clara antes do clique (tracejada e riscada);
  - é anunciada no leitor de tela.
- **Card:** o botão "Comprar" ganha cor sólida quando o card está em foco, e o preço fica em destaque (Space Grotesk 700).
- **Fatos de confiança:** só os reais:
  - envio em até 4 dias úteis;
  - promoção vigente até 31/12;
  - Pix;
  - produção nacional;
  - apoio ao BigLinux.
