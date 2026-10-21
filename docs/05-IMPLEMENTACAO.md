# 5. Implementação

## Home

| Antes | Depois |
|---|---|
| Hero com título em Space Grotesk e botões nativos | Slogan **BREAK THE / ORDINARY. / OWN THE / GLITCH.** em Orbitron 900 com glitch RGB e entrada curta; H1 descritivo; CTAs "Ver mais vendidos" e "Explorar universos"; fatos em linha de terminal |
| Palco de cenas simples | Palco como janela de terminal (`~/drop/destaques`, contador 01/05), sombra RGB do logo |
| — | Fita coral inclinada com fatos reais |
| "Franquias mais procuradas" (5 imagens) | **Universos**: Anime, Games, Filmes e séries, Linux e comunidade, com 4 a 8 franquias reais cada |
| Campanha com título em Space Grotesk | Título em Orbitron, caixa alta |
| — | **Manifesto** com três pilares verdadeiros e link para "Quem somos" |
| Faixa "Compre por produto" desalinhada das outras seções | Conteúdo alinhado (largura de página); fundo de ponta a ponta pelo CSS |

## Componentes globais

- **Títulos de seção** (`.hg-section-title`, `.heading-block.h2`): Orbitron 800, caixa alta.
- **Cards:** hover com sombra RGB índigo/coral, elevação e zoom de 3,5% com `scale`. Sem troca de foto.
- **Variações:**
  - viram botões acessíveis (`role="button"`, foco, Enter/Espaço, `aria-pressed`);
  - sem estoque fica tracejada, riscada e anunciada.
- **Rodapé:** faixa técnica `> headglitch.com.br // break the ordinary // own the glitch`.
- **Compartilhar:** alvos de 36 px.

## Produto

- **Barra de compra fixa no celular:**
  - aparece quando o botão real sai da tela, com nome, preço atualizado pela variação e "Comprar";
  - o "Comprar" aciona o botão real;
  - o botão do WhatsApp sobe;
  - o aviso de cookies fica por cima.
- **Descrição:** recebe nível de título 2 para leitores de tela.
- **Link "Não sei meu CEP":** https.

## Categoria e busca

- **CLS corrigido:**
  - os filtros do desktop ficam escondidos no celular desde o primeiro quadro;
  - a barra de navegação do desktop não nasce com altura 0.
- **Botões rastreáveis:** "Limpar" do filtro de preço e variações da compra rápida.

## Páginas secundárias

- **Contato, conta (login, cadastro, senha), páginas institucionais e 404:**
  - recebem o núcleo (menu, aparência);
  - recebem os tokens de cor;
  - foram conferidas na regressão (sem rolagem horizontal, sem erro de JS).
- **A 404** ainda é servida de um cache antigo da plataforma (ver relatório final).

## Marca (arquivos prontos, dependem do painel)

Em [`marca/`](../marca/), gerados da arte oficial sem redesenhar:
- `logo-horizontal-branco-88/132.png|webp`: caveira + "HEADGLITCH." lado a lado, traço branco com o glitch original, para o
  cabeçalho escuro;
- `icone-branco.png` / `icone-preto.png`;
- `favicon-32/48/180/192/512.png`, do ícone oficial em quadro preto.

O logo e o favicon do cabeçalho são definidos no painel da Nuvemshop. A troca é feita junto com a publicação, mediante
autorização.
