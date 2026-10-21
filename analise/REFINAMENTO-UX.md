# Refinamento de UX/UI: aparência clara/escura, cards e menu Produtos

Data: 21/10/2026. Branch `feature/refinamento-ux-dark-mode`.

**Situação:** mudanças no repositório e na `main`. **O tema ativo da loja (14700418) não foi alterado.** A publicação
depende da autorização do dono da loja. Todos os testes rodaram na prévia local ([`testes/`](../testes/)): a loja publicada
foi aberta no Chromium com o CSS e o núcleo do repositório aplicados antes do carregamento.

## 1. Cards de produto

| Antes | Depois |
|---|---|
| Hover trocava a foto pela 2ª imagem, deslizando | `product_hover` desligado. A foto principal fica fixa, com zoom de 3,5% em 0,6 s |
| Zoom com `transform` empurrava a foto pela metade (o tema centraliza com `translate(-50%)`) | Zoom com a propriedade `scale`, que não briga com o `translate` do tema |
| Borda e sombra fixas | Elevação de 4 px, sombra difusa e borda mais firme no hover (só em dispositivos com mouse) |
| — | Linha índigo→coral (as duas cores do logo) cresce na base da foto no hover |
| Botão "Comprar" com contorno preto e altura variável (52 px em produto simples, 42 px com variação) | Botão suave em repouso, sólido quando o card está em foco, índigo no hover. Altura única: 42 px (40 px no celular) |
| Botão "Comprar" de produto com variação era um `<span>` fora do teclado | `role="button"`, `tabindex="0"`, Enter/Espaço abrem a compra rápida |
| 4 colunas no tablet com filtro lateral, nome cortado em duas palavras | 3 colunas entre 768 e 1023 px |

O preço fica em Space Grotesk 700, com o preço antigo esmaecido e o selo de desconto em pílula coral. O Pix aparece em índigo.

## 2. Aparência: Automático, Claro e Escuro

- **Tokens** em [`estilos/headglitch.css`](../estilos/headglitch.css):
  - cada cor é um par `light-dark(claro, escuro)`;
  - as variáveis do próprio Ipanema (`--main-background`, `--main-foreground`, botões, selos, opacidades) apontam para esses
    tokens, então modais, filtros, formulários, carrinho, busca e dropdowns trocam junto, sem regras por componente.
- **Automático** (padrão): `color-scheme: light dark` segue `prefers-color-scheme` e acompanha mudanças do sistema em tempo
  real, só com CSS.
- **Claro/Escuro**: `data-hg-theme` no `<html>`. A escolha fica em `localStorage` (`hg-theme`) e é sincronizada entre abas.
  Sem armazenamento (aba anônima bloqueada), vale só na página.
- **Seletor**:
  - no desktop, um ícone no cabeçalho (☀/☾/◐) abre um popover com três opções de rádio, que fecha com Esc e com clique fora;
  - no celular, um controle segmentado no fim do menu lateral.
- **Cabeçalho, rodapé, hero e campanha** ficam escuros nos dois modos, porque o logo é um quadro preto. Assim o logo
  funciona igual nos dois modos.
- **Fotos** com fundo branco ficam em placas arredondadas no modo escuro.
- **Contraste** WCAG AA em todos os pares de tokens. O menor é 5,57:1 (texto branco no índigo do hover, no escuro).
  O axe não acusou contraste depois da correção da seção de franquias.
- **Navegadores sem `light-dark()`** (anteriores a 2024) ficam no modo claro, que é o visual atual.

**Limite conhecido (sem cabeçalho de código na plataforma):**
- o núcleo só roda dentro da página, não no `<head>`. O modo Automático não pisca;
- quem escolhe um modo diferente do sistema pode ver um lampejo do outro modo no carregamento. Esse risco é maior em
  categoria e busca, onde o núcleo fica no fim da página (ver abaixo);
- o cabeçalho escuro nos dois modos reduz esse efeito.

## 3. Menu Produtos

**Antes:** "Produtos" apontava para "todas as categorias". O dropdown listava as 89 subcategorias de mouse pad em colunas,
em caixa alta, e outras 8 categorias abriam submenus no celular.

**Depois (desktop):** o painel abre direto, sem submenus.
- **Mouse pads por universo**:
  - games: League of Legends, Valorant, World of Warcraft, CS:GO, GTA, Minecraft, Street Fighter;
  - animes: One Piece, Demon Slayer, Naruto, Dragon Ball, Dandadan, Spy x Family, Solo Leveling;
  - filmes e séries: Arcane, Harry Potter, Star Wars, Coringa, Aranhaverso, Disney, O Senhor dos Anéis;
  - escolhidos pelo número de produtos no catálogo exportado, mais "Ver todos os universos".
- **Camisetas** (oversized, t-shirt) e **Casa e setup**, com ícones (quadros, luminárias, copos, almofadas, adesivos).
- **Comunidade**: Big Linux, BigCommunity, Games no Linux, Bate-Papo Nerd.
- **Compre por cor** (Preto, Branco, Azul, Rosa) e **Ver todos os produtos**.
- **Destaque** da campanha BigLinux. A imagem só carrega quando o painel abre pela primeira vez.
- **Acesso:**
  - abre com hover e com foco do teclado;
  - Seta para baixo entra no painel;
  - Esc fecha e devolve o foco;
  - `aria-expanded` acompanha o estado;
  - no tablet com toque, o 1º toque abre e o 2º segue o link.
- **Larguras:** em 1024 px o destaque sai e as colunas se reorganizam.

**Depois (celular):** o painel "Produtos" do menu lateral traz:
- o botão "Ver todos os produtos";
- 8 atalhos grandes com ícone (tipos e Parceiros);
- acordeões só onde há subníveis: mouse pads por universo, camisetas e comunidade;
- amostras de cor.

Os itens principais do menu lateral passam a ter 56 px, sem caixa alta. Os atalhos abaixo do cabeçalho viram pílulas
roláveis, sem caixa alta.

**Arquitetura:**
- os dados do menu ficam num só lugar ([`componentes/nucleo.js`](../componentes/nucleo.js)) e geram o desktop e o celular;
- sem JS, o menu nativo continua funcionando;
- a abertura e o fechamento continuam com o CSS do tema, sem disputa de eventos.

Os 40 links do menu foram testados (todos 200).

## 4. Outras correções

| Problema | Causa | Correção |
|---|---|---|
| Fundo dos modais (compra rápida, carrinho, galeria) claro no modo escuro | O tema usa a cor do texto com 60% de opacidade | Fundo escuro fixo nos dois modos |
| Rolagem horizontal na página de produto em 768 px (10 px) e 1024 px (2 px) | Setas "de fora" do carrossel de relacionados em `right: -48px` (já existia) | Setas para dentro abaixo de 1280 px. Setas travadas (`swiper-button-lock`) ficam ocultas |
| Link "Não sei meu CEP" em `http://` e sem `rel` | HTML do tema | Troca para `https://buscacepinter.correios.com.br/...` com `rel="noopener noreferrer"` |
| Seção de franquias clara no modo escuro | Cor inline em elemento interno (`.js-carousel-section`) | Token de superfície no elemento certo |
| Banners do mega menu presos a "Mouse Pads"/"Camisetas" | Itens que não existem no menu | Removidos (fica o de Parceiros) |
| Campo de CEP e botão "Calcular" com cantos diferentes | — | Par unido (12 px de raio nas pontas) |

## 5. Testes executados (prévia local, 21/10/2026)

| Teste | Escopo | Resultado |
|---|---|---|
| `nuvemshop theme check` | 22 arquivos do tema | **todos válidos** |
| Funcional ([`funcional.mjs`](../testes/funcional.mjs)) | Aparência (Automático acompanha o sistema, Escuro persiste entre páginas, volta ao Automático, Esc, clique fora); mega menu (foco do teclado, `aria-expanded`, seta, Esc, 40 links com 200, clique navega); busca com sugestões e resultados; filtro de tamanho; compra rápida pelo teclado, variação e adição ao carrinho; menu do celular (abre, painel Produtos, acordeão, alvos ≥ 40 px, aparência, fecha, atalhos) | **34 de 34 OK**, em duas rodadas |
| Regressão responsiva ([`regressao.mjs`](../testes/regressao.mjs)) | 10 páginas (home, categoria, cor, produto, busca, carrinho, página, contato, 404, login) × 320/375/430/768/1024/1366/1920 no claro + 320/390/768/1024/1366/1920 no escuro e no Automático com sistema escuro: **190 carregamentos** | sem rolagem horizontal, sem imagem quebrada, sem erro de JS do tema; núcleo presente em todas |
| Acessibilidade (axe-core 4.10, WCAG 2.0/2.1/2.2 A e AA) | home, categoria, produto; antes, depois claro, depois escuro | depois = antes (só violações do HTML do tema, ver seção 7). Nenhuma de contraste no claro nem no escuro |
| Contraste dos tokens | 26 pares de texto/fundo nos dois modos | todos AA (mínimo 5,29:1) |
| Fluxo de compra | produto → Comprar → notificação do carrinho; compra rápida | item adicionado (sessão anônima, sem finalizar). Pixels de marketing bloqueados no teste |
| Segurança | busca de credenciais nos arquivos versionados; `npm audit` dos testes; revisão do núcleo | nenhum segredo; 0 vulnerabilidades; o núcleo só monta HTML a partir de dados fixos do próprio script e só aceita `light`/`dark` do `localStorage` |

## 6. Desempenho (antes × depois)

Mesma rota de prévia nos dois casos. Celular: 412 px, 4G lento (1,6 Mbps, 150 ms) e CPU 4× mais lenta. Desktop: sem limitação.
Mediana de 3 rodadas. Os pixels de marketing ficaram bloqueados nos dois casos. Como o documento chega inteiro pela rota, o LCP
absoluto fica abaixo do real; vale a comparação entre as duas colunas.

| Perfil | Página | LCP antes → depois | CLS antes → depois | TBT antes → depois | DOM final |
|---|---|---|---|---|---|
| Celular | Home | 800 → 796 ms | 0,002 → 0,001 | 168 → 206 ms | 632 → 600 KB |
| Celular | Categoria | 860 → 904 ms | 0,031 → **0,006** | 199 → 172 ms | 670 → 634 KB |
| Celular | Produto | 2316 → 2308 ms | 0,013 → 0,008 | 183 → 184 ms | 514 → 494 KB |
| Desktop | Home | 332 → 316 ms | 0,041 → 0,038 | 0 → 0 | 632 → 600 KB |
| Desktop | Categoria | 416 → 416 ms | 0,049 → 0,049 | 0 → 0 | 678 → 641 KB |
| Desktop | Produto | 328 → 312 ms | 0,054 → 0,051 | 0 → 0 | 513 → 494 KB |

Diferenças de LCP e TBT dentro da variação entre rodadas. O DOM final ficou menor: o menu de 89 links em caixa alta virou um
painel de 40 links e a 2ª foto dos cards saiu.

Peso do código próprio:
- `css_code`: de 12,2 para 11,2 KB (de 3,3 para 3,1 KB com gzip);
- núcleo: 25,2 KB por página (7,6 KB com gzip), sem bibliotecas e sem requisições extras;
- a imagem do destaque do mega menu só carrega quando o painel abre.

## 7. Limitações e pendências

| Item | Tipo | Impacto | Alternativa |
|---|---|---|---|
| Página 404 servida de cache antigo da plataforma (`x-cache: hit`, anúncios e menu de antes de 20/10) | Nuvemshop | Quem cai num link quebrado vê o menu antigo | Conferir depois do próximo envio do tema; se continuar, abrir chamado no suporte |
| Formulário de contato: erros de CSP no console | Cloudflare Turnstile (`challenges.cloudflare.com`), já existia | Nenhum para o cliente | Não depende do tema |
| Filtro "Cor" lista tamanhos (60×40…) em 3 mouse pads CSGO; filtro "Tamanho" tem "45x40" e "45x40cm" separados | Dados das variações | Filtros confusos | Corrigir o nome da propriedade e os valores nesses produtos com backup e amostra (mexe em variação: só com autorização) |
| Checkout | Nuvemshop | Segue claro, com as cores configuradas | Não é personalizável neste plano |
| Sem `<head>` personalizável | Nuvemshop (sem fork) | Possível lampejo ao forçar um modo diferente do sistema | Aceito; fork só com aprovação |
| aria-hidden-focus na busca, `list` nos filtros, alvos pequenos nos botões de compartilhar | HTML do tema (já existiam) | Leitores de tela e toque | Dependem de fork ou da Nuvemshop |
| Pixels de terceiros (Meta, TikTok, GA4) | Integrações da loja | Peso no TBT | Revisar o que é usado |

## 8. Capturas (antes × depois)

Em [`capturas/refinamento-ux/`](capturas/refinamento-ux/). Os arquivos `antes-*` mostram a loja publicada; os `depois-*`, a prévia
com o código deste PR, no claro e no escuro, em 1366 e 390 px.

| | Antes | Depois |
|---|---|---|
| Menu Produtos | ![](capturas/refinamento-ux/antes-desktop-menu.webp) | ![](capturas/refinamento-ux/depois-desktop-menu-claro.webp) |
| Cards (hover) | ![](capturas/refinamento-ux/antes-desktop-cards.webp) | ![](capturas/refinamento-ux/depois-desktop-cards-escuro.webp) |
| Menu do celular | ![](capturas/refinamento-ux/antes-celular-menu.webp) | ![](capturas/refinamento-ux/depois-celular-menu-escuro.webp) |
