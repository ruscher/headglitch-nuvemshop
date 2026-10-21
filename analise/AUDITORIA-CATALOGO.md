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
- **"Comum"**: em vez de mover a categoria (o editor da árvore passou a responder erro 400), ela foi **ocultada**.
  Há 301 de `/comum/` → `/camisas/` e de `/comum/big-linux10/` → `/parceiros/big-linux4/`. As 28 camisetas continuam em
  *Camisas* e em *Parceiros*.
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

Decisão ("faça do seu jeito"): **categorias de cor** (*Cores › Preto, Branco, Azul, Rosa*), sem tocar em variações.
O filtro por campo personalizado fica para quando o plano permitir.

## 7. Produtos sem categoria e categorias de cor (21/10/2026)

Na exportação, **114 produtos não tinham nenhuma categoria**. Eles não apareciam em listagem nenhuma, só na busca.
O plano ([`catalogo/sem-categoria.tsv`](catalogo/sem-categoria.tsv), gerado por
[`scripts/plano-sem-categoria.py`](../scripts/plano-sem-categoria.py)) define o tipo pelo nome do produto e a franquia
pelos nomes das subcategorias existentes, com sinônimos. Não foi criada nenhuma categoria nova.

| Destino | Produtos |
|---|---|
| Mouse Pad + franquia: League of Legends 42, Valorant 14, One Piece 7, Naruto 6, Harry Potter 5, Demon Slayer 4, Star Wars 3, Dragon Ball 3, DC 2, Marvel 1, Overlord 1, World of Warcraft 1 | 89 |
| Só Mouse Pad (franquia sem subcategoria: Como Treinar seu Dragão, Assassins Pride, lisos etc.) | 24 |
| Luminária de acrílico | 1 |

Procedimento:
- amostra de 3 produtos (tipo só, tipo + franquia, tipo + cor), conferida depois de recarregar;
- depois, os 111 restantes, com nova tentativa automática (nenhuma foi necessária);
- cada produto foi conferido depois de salvar: 114 de 114 com as categorias previstas.

As **categorias de cor** foram criadas e os 5 produtos que tinham ficado de fora na rodada anterior entraram nelas
(75 de 75 produtos coloridos).

**Verificação final:** exportação de 21/10 comparada com a de 20/10 ([`catalogo/diff-final-2026-10-21.txt`](catalogo/diff-final-2026-10-21.txt)):
- 944 produtos nas duas exportações;
- **191 diferenças, todas na coluna Categorias** (os 114 acima, as cores e o DEADPOLL → DEADPOOL);
- preço, estoque, SKU e variações sem alteração;
- **0 produtos sem categoria.**

Pendência de dados (não alterada, mexe em variação): "Cor" usada como tamanho em 3 mouse pads CSGO e valores duplicados
de tamanho ("45x40" e "45x40cm"), que dividem o filtro.

## 8. Filtros de cor e tamanho (21/10/2026, autorizados)

| Ação | Resultado verificado |
|---|---|
| Filtro **Cor** mostrava tamanhos | 3 mouse pads CSGO (Logo 1, Mapas 1, Imperatriz Empress 2) tinham a propriedade "Cor" com 60x40…90x40. O painel não troca o tipo da propriedade, então as 12 variações foram **recriadas como "Tamanho"** (60x40cm…90x40cm), com preço, SKU, estoque, código de barras, peso, medidas, visibilidade e imagem de cada variação iguais aos de antes (backup lido no painel, conferência antes de salvar e na loja depois). **Os IDs das variações mudaram**: mapa antigo → novo em [`catalogo/csgo-mapa-ids-variacoes.tsv`](catalogo/csgo-mapa-ids-variacoes.tsv), para revincular no Bling/UpSeller/HubNoov. Filtro Cor na loja: só **Azul** e **Preto** |
| Filtro **Tamanho** com grafias separadas ("70x30" e "70x30cm") | **95 produtos** padronizados editando só o texto do valor (lista em [`catalogo/tamanhos-padronizados.tsv`](catalogo/tamanhos-padronizados.tsv)); cada um conferido na loja com os mesmos IDs, SKU e estoque. Maiúsculas não separam o filtro (a loja ignora). 1 produto mantido (Jujutsu Kaisen Gojo e Sukuna 1: "45X40cm" e "45X40" são duas estampas no mesmo tamanho) |
| BigCommunity | 6 categorias renomeadas para **BIGCOMMUNITY** |

**Verificação final (exportação depois dos filtros × exportação da manhã):**
- comparando por SKU, as 3.593 SKUs continuam todas, sem nenhuma nova;
- preço, preço promocional, estoque, peso, medidas e código de barras estão idênticos;
- as diferenças linha a linha em [`catalogo/diff-pos-filtros-2026-10-21.txt`](catalogo/diff-pos-filtros-2026-10-21.txt) vêm do texto dos tamanhos, do nome
  da propriedade nos 3 CSGO, de BIGCOMMUNITY e da nova ordem das variações recriadas;
- único efeito colateral: o **Custo** das 12 variações CSGO recriadas passou de vazio para `0.00` (padrão da plataforma ao
  criar variação). Não afeta o preço; só aparece em relatórios de margem.

### Achados que dependem de decisão

1. **Códigos de barras corrompidos:**
   - **2.809 das 3.290 variações com código de barras (702 produtos)** estão gravadas como `7,90E+12`;
   - é a notação científica de uma planilha numa importação antiga, e o EAN real se perdeu;
   - para marketplaces é um GTIN inválido;
   - só dá para corrigir com os códigos originais (Bling/ERP ou o arquivo de origem); nada foi alterado.
2. **Nomes de propriedade diferentes criam filtros separados:**
   - "Tamanhos" (151 produtos), "CS GO" (5), "Mousepad gamer"/"Mousepad Gamer" (2) e "Tamanha" (1) são tamanhos fora do filtro "Tamanho";
   - corrigir exige recriar as variações (novos IDs) como foi feito nos CSGO.
   - "Medida" (23 quadros) e "FRASE" (1 luminária) são propriedades legítimas.
