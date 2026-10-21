# 4. Arquitetura

## Restrições da plataforma

- **Sem fork:**
  - o tema continua recebendo as atualizações da Nuvemshop;
  - só templates JSON e `settings_data.json` vão no envio.
- **CSS personalizado:**
  - vai no `<head>` (`css_code`);
  - limite de 15 mil caracteres, que `scripts/aplicar-tema.py` confere e recusa passar.
- **HTML/JS próprios:**
  - só em blocos "code" dentro de seções "custom";
  - não há `<head>` editável.
- **Posição das seções:**
  - o tema usa `section.index` para decidir quais fotos carregam com prioridade;
  - em categoria e busca, o núcleo vai no **fim** da página para não atrasar o LCP.

## Fluxo de build

```
estilos/*.css ─┐
componentes/*  ├─► scripts/aplicar-tema.py ─► tema/config/settings_data.json (css_code, ajustes)
dados.json  ───┘                            └► tema/templates/pages/*.json (blocos code)
```

| Marcador no componente | O build troca por |
|---|---|
| `<style>/*@css arquivo.css*/</style>` | CSS minificado de `estilos/arquivo.css` |
| `<script>/*@js arquivo.js*/</script>` | JS de `componentes/` sem comentários de linha nem recuo |
| `/*@json dados.json*/ {}` | JSON compacto de `componentes/dados.json` (sem chaves `_`) |

## Peças

| Peça | Onde entra | Conteúdo |
|---|---|---|
| `nucleo.html` (+ `nucleo.js`, `nucleo.css`) | seção `hg_core` em todas as páginas (exceto senha) | aparência, mega menu, menu do celular, atalhos, barra de compra, correções de acessibilidade/SEO do HTML do tema, faixa do rodapé |
| `hero-texto.html` (+ `hero.css`) e `hero-palco.html` | home › `hero` | slogan, H1, CTAs, fatos; palco de cenas |
| `fita.html` (+ `home.css`) | home › `fita` | fita inclinada |
| Universos (gerado de `dados.json`) | home › `universos` | 4 universos com links reais |
| `campanha-biglinux.html` (+ `campanha.css`) | home › `campaign` | campanha BigLinux |
| `manifesto.html` | home › `manifesto` | manifesto da marca |
| `dados.json` | menu (JS) e universos (HTML estático) | **fonte única** das categorias usadas na navegação |

Ordem da home:
1. `hg_core`;
2. `hero`;
3. `fita`;
4. `trust`;
5. `universos`;
6. `community`;
7. `campaign`;
8. `new_arrivals`;
9. `product_types`;
10. `manifesto`.

A seção nativa "Franquias" foi trocada por Universos.

## Princípios do núcleo

- **Progressivo:**
  - sem JS, o menu nativo funciona;
  - o modo de cor segue o sistema;
  - os links de Universos são HTML estático.
- **Sem dados de fora:**
  - o HTML injetado vem só de constantes do próprio script;
  - o `localStorage` guarda apenas `hg-theme` (`light`/`dark`).
- **Itens que chegam depois** (rolagem infinita, compra rápida) recebem as correções por um `MutationObserver` limitado a
  um quadro de animação.
- **Barra de compra:**
  - aciona o **botão real** do formulário, com a mesma variação, carrinho e notificação;
  - não simula compra.

## Prévia e testes

Não há vaga de tema para rascunho (2 de 2). [`testes/lib.mjs`](../testes/lib.mjs) abre a loja publicada no Chromium e, antes
do carregamento:
- troca o `css_code` e o núcleo;
- recria as seções novas da home a partir de `tema/templates/pages/home.json`;
- bloqueia os pixels de marketing.

`NOVO=0` testa a loja como está publicada.

## Publicação e reversão

```bash
python3 scripts/aplicar-tema.py && cd tema && nuvemshop theme check && nuvemshop theme diff
nuvemshop theme push --theme-id 14700418 -y          # só com autorização
# reverter: voltar tema/ ao commit anterior e enviar de novo
git checkout <commit-anterior> -- tema/ && nuvemshop theme push --theme-id 14700418 -y
```
