# Auditoria do catálogo: categorias, filtro de cores e BigCommunity

Data: 20/10/2026. Método: rastreamento público de todas as categorias do sitemap, na loja publicada (tema HeadGlitch Premium),
cruzado com os nomes e as páginas dos produtos publicados. A leitura do painel foi feita somente em modo leitura.
Os dados brutos estão em [`dados/categorias-2026-10-20.json`](dados/categorias-2026-10-20.json).

**Limitação:** produtos ocultos ou sem estoque não aparecem no sitemap. A exportação do catálogo pelo painel confirma
os casos marcados com "confirmar na exportação".

## 1. Categorias

129 categorias rastreadas. Todas respondem (status 200), 24 estão vazias e 40 têm apenas 1 ou 2 produtos.
Nas vazias, o tema exibe a mensagem "Em breve".

### 1.1 Vazias por erro de vínculo (há produtos que deveriam aparecer)

| Categoria | Produtos que deveriam estar nela | Onde estão hoje |
|---|---|---|
| `/camisas/oversized/big-community2/` | Camisa Oversized Preta e Branca – Big Community Logo 1 | Camisas › **T-shirt** › **Big Linux** (tipo e parceiro errados) |
| `/camisas/t-shirt/big-community1/` | nenhuma t-shirt BigCommunity publicada | — |

Os 3 mouse pads BigCommunity estão em *Mouse Pad › Big Linux*. Não existe subcategoria BigCommunity em Mouse Pad.

### 1.2 Vazias porque não existe produto (22)

| Grupo | Categorias |
|---|---|
| Chaveiros | `/chaveiros/`, `/chaveiros/impressos-3d/`, `/chaveiros/impressos-3d/biglinux1/`, `/chaveiros/metalicos/` |
| Adesivos | `/adesivos/metalizado/`, `/adesivos/vinil-solido/`, `/adesivos/vinil-transparente/` |
| Quadros | `/quadros-de-acrilico/big-linux1/` |
| Mouse pads de franquia | `hora-de-aventura`, `house-of-dragon`, `overwatch`, `star-trek`, `steven-universo` |
| Parceiros por tipo | t-shirt `games-no-linux2` e `bate-papo-nerd2`; `/comum/bate-papo-nerd6/`; copos `bate-papo-nerd4`, `bate-papo-nerd5`, `games-no-linux4`, `games-no-linux5`, `big-coomunity`; `/luminaria-acrilico/games-no-linux6/` |

São categorias criadas para produtos futuros. Não há modelo nem filtro escondendo produtos, nem erro de paginação: elas
simplesmente não têm itens. Confirmar na exportação se existe algum produto oculto.

**Proposta (aguarda aprovação):**
- ocultar da loja (opção "Mostrar essa categoria na loja") em vez de apagar, o que é reversível;
- criar um redirecionamento 301 de cada uma para a categoria-mãe, para não gerar página "Em breve" nem 404 para quem tiver o link;
- reativar quando houver produto.

### 1.3 Duplicadas e mal posicionadas

- `/copos/` (1 produto) e `/copos-termicos/` (1 produto) são duas árvores para o mesmo tipo de produto.
- `/comum/` está na raiz, mas é um tipo de camiseta e deveria ficar em *Camisas*. É isso que faz "COMUM" aparecer no menu do celular.
- `/big-linux4/` existe na raiz e dentro de Parceiros.
- Grafia: "BIG COOMUNITY" (`/copos-termicos/big-coomunity/`), "DEADPOLL", "THE WEENKD".

## 2. Filtro de cores

**Causa principal:** a cor das camisetas está só no nome, e não como variação.

| Teste (loja publicada) | Resultado |
|---|---|
| `/produtos/?Cor=Preto` | **5 produtos**: copo térmico Big Linux e 4 almofadas Big Linux, os únicos com variação "Cor" |
| Produtos com "preto/preta" no nome | **64**, a maioria camisetas, que o filtro não encontra |
| Produtos com "branco/branca" no nome | 6, também sem variação de cor |
| Produtos com "azul" no nome | 0. "Azul" só existe como variação do copo térmico |
| Filtro "Cor" em Camisas | não aparece, porque nenhuma camiseta tem a variação |

**Solução nativa:** em *Loja online › Filtros › Campos personalizados*, criar o campo de produto **Cor** (lista: Preto, Branco,
Azul…), preencher os produtos e ativá-lo como filtro. Isso não altera variações, SKUs nem estoque. As cores seriam tiradas
do nome do produto e da variação existente, e só entram valores com produto real. Como é uma alteração em ~70 produtos,
fica pendente de aprovação, com amostra e backup.

## 3. BigCommunity

| Item | Situação |
|---|---|
| Produtos publicados | 3 mouse pads (Big Community 1, 2 e 3) e 2 camisas oversized (preta e branca, Logo 1) |
| Categorias | `/camisas/oversized/big-community2/`, `/camisas/t-shirt/big-community1/`, `/almofadas/big-community/`, `/copos-termicos/big-coomunity/` |
| Problema | Nenhum dos 5 produtos está nas categorias BigCommunity: as camisas estão em T-shirt › Big Linux e os mouse pads em Mouse Pad › Big Linux |
| Grafia | "BIG COOMUNITY" na categoria de copos (com dois "O"). Nos produtos aparece "Big Community", que deve virar "BigCommunity" |

**Proposta (aguarda aprovação):**
- criar a coleção *Parceiros › BigCommunity*;
- vincular os 5 produtos a ela, mantendo os vínculos atuais;
- mover as camisas para Oversized;
- corrigir a grafia, com 301 se o endereço mudar.

## 4. Correções já aplicadas nesta rodada

- Telefone único no rodapé (+55 (21) 97236-5725) e e-mail contato.headglitch@gmail.com.
- Página "Trocas e Devoluções" com a política revisada (7 dias de desistência, troca de tamanho em 30 dias e 90 dias para
  defeito), no lugar do texto modelo da plataforma. Texto-fonte: [`conteudo/trocas-e-devolucoes.html`](../conteudo/trocas-e-devolucoes.html).
- Linha de trocas na página de produto: "Desistência em 7 dias · troca de tamanho em 30 dias".

## 5. Correções aplicadas no catálogo (20/10/2026, autorizadas)

Backup antes de tudo: `backups/catalogo-2026-10-20-original.csv` (fora do Git). Depois de cada lote, o catálogo foi
exportado de novo e comparado com o backup ([`catalogo/diff-categorias.txt`](catalogo/diff-categorias.txt)):
**10 diferenças, todas na coluna Categorias**. Nada mudou em preço, estoque, variações ou descrições dos 944 produtos.

| Correção | Resultado verificado |
|---|---|
| Categoria **Parceiros › BigCommunity** criada (`/parceiros/bigcommunity/`) | Lista os 5 produtos BigCommunity |
| Categorias "BIG COMMUNITY"/"BIG COOMUNITY" renomeadas para **BigCommunity** (endereços mantidos) | 6 categorias |
| Camisas oversized BigCommunity saíram de *T-shirt › Big Linux* e foram para *Oversized › BigCommunity* | `/camisas/oversized/big-community2/` lista as 2 |
| Mouse pads BigCommunity 1, 2 e 3 vinculados a *Parceiros › BigCommunity* | vínculos Big Linux mantidos |
| 4 almofadas **Big Linux** desvinculadas de *Almofadas › BigCommunity* (vínculo errado) | continuam em Almofadas › Big Linux |
| Copo térmico desvinculado da árvore duplicada *Copos* | continua em Copos térmicos › Big Linux |
| **27 categorias ocultadas** (vazias ou duplicadas), sem apagar | 0 categorias visíveis vazias (103 visíveis) |
| **28 redirecionamentos 301** (das ocultas para a categoria-mãe ou para o parceiro, mais os 2 de grafia) | todos testados com resposta 301 |
| DEADPOLL → **DEADPOOL** (`/mousepad/deadpool/`), THE WEENKD → **THE WEEKND** (`/mousepad/the-weeknd/`) | endereços antigos com 301 |
| FIRSTGLITCH passou de ilimitada para **20/10/2026 – 31/12/2026** (10%, toda a loja) | preço com desconto mantido na loja |

**Limitação encontrada:** a importação por planilha da Nuvemshop **não altera categorias de produtos existentes** (testado
duas vezes, sem efeito e sem dano). Por isso os vínculos foram ajustados pela tela de cada produto.

### Pendências
- **"Comum" dentro de Camisas:** a categoria raiz "COMUM" (28 camisetas) precisa ser **arrastada** para dentro de "CAMISAS"
  em *Produtos › Categorias*. É uma ação manual de 5 segundos que a automação não conseguiu fazer com segurança. Depois disso,
  é preciso criar o 301 `/comum/` → `/camisas/comum/`.
- **Filtro de cor:** o campo personalizado **Cor** (Preto, Branco, Azul, Rosa) foi criado e preenchido em 1 produto de teste.
  O serviço de filtros ainda não o oferece (`available_metafields` vazio), e a Central de Atendimento associa campos
  personalizados ao plano Escala. Ver a seção 6.
- Variação "Cor" usada como tamanho em 3 mouse pads CSGO ("Cor: 60x40").
- "Porta Copos" (3 categorias) já estava oculta antes desta rodada. Não foi alterada.

## 6. Filtro de cor: o que foi testado e por que parou

| Caminho | Resultado |
|---|---|
| Campo personalizado **Cor** (lista: Preto, Branco, Azul, Rosa) | Criado e preenchido em 1 produto. O serviço de filtros não o oferece (`available_metafields: []`); a Central de Atendimento associa campos personalizados ao plano Escala. O campo fica criado, sem efeito na loja, para quando o plano permitir |
| **Variação nativa "Cor"** (com amostras de cor) | Testada sem salvar. Ao adicionar a propriedade, a Nuvemshop **recria as variações**: o estoque vira "∞" e SKU e código de barras são perdidos. Os 75 produtos somam 377 variações, todas com SKU (23 com código de barras), e a loja usa **Bling, UpSeller ERP e HubNoov (marketplaces)**, que vinculam por SKU e ID da variação. **Interrompido antes de salvar; nenhum produto foi alterado** |
| Categorias de cor (Cores › Preto…) | Viável sem risco para variações e integrações, mas não combina com outros filtros |

Decisão pendente com o dono da loja: categorias de cor agora e/ou plano Escala para o filtro por campo.
