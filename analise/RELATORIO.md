# Análise da loja HeadGlitch (headglitch.com.br)

Data: 20/10/2026 · Escopo: só a parte pública da loja (vitrine). O painel admin não foi acessado.

Como foi feito: download da home, de uma categoria, das páginas institucionais e de 16 páginas de produto
(14 delas sorteadas do sitemap), Lighthouse rodado localmente (mobile) e prints em desktop e celular.

## Números gerais

| Item | Valor |
|---|---|
| Produtos no sitemap | 944 (845 são mouse pads, ~90%) |
| URLs no sitemap | 1.079 |
| Lighthouse mobile (home) | Desempenho **36** · Acessibilidade 100 · Boas práticas 79 · SEO 92 |
| LCP (maior elemento visível) | **11,6 s** (o bom é até 2,5 s) |
| Tempo de bloqueio (TBT) | 1.920 ms (o bom é até 200 ms) |
| Elementos na página (DOM) | **11.048** (o recomendado é até ~1.500) |
| HTML da home | 3,4 MB · categoria Mouse Pad 0,9 MB · produto 0,6–1 MB |
| Scripts de terceiros que travam a página | Facebook 1.044 ms · TikTok 487 ms · Nuvemshop 375 ms |

---

## 🔴 Prioridade alta (resolve rápido e tem impacto direto)

### 1. A página "Trocas e Devoluções" está com o texto modelo da Nuvemshop
O conteúdo atual começa com *"Explique em detalhes como seus clientes podem fazer trocas. Por exemplo: ... Em qualquer
um de nossas lojas, com o ticket de compra"*. Isso aparece também como descrição no Google.
- Passa uma imagem de loja abandonada e não informa o direito de arrependimento de **7 dias** (CDC, art. 49),
  obrigatório para compra online.
- **Ação:** escrever uma política real: prazo de arrependimento (7 dias), prazo para defeito (30/90 dias), como pedir
  (WhatsApp/e-mail), quem paga o frete de volta, regra para produto personalizado e prazo do estorno.

### 2. Endereço incompleto e CNPJ sem formatação no rodapé
O rodapé mostra só "Rua Capitão Acácio, 159", sem cidade, UF e CEP. O Decreto 7.962/2013 pede endereço completo e
CNPJ visíveis em loja online, e isso também pesa na confiança do comprador.
- **Ação:** completar o endereço e formatar o CNPJ (38.021.521/0001-06). Formatar o telefone como (21) 97236-5725.

### 3. Link do Facebook quebrado
O link é `https://www.facebook.com/Head Glitch`, com espaço no meio, e não abre a página.
- **Ação:** trocar pelo endereço real da página, ou remover o link.

### 4. Título da categoria Mouse Pad errado no Google
A página `/mousepad/` tem como título SEO **"Mouse pad Gamer - Harry Potter Mapa do Maroto 1"**. Essa é a principal
categoria da loja, e aparece no Google com o nome de um produto.
- **Ação:** Admin → Produtos → Categorias → Mouse Pad → SEO: algo como
  "Mouse Pad Gamer Grande – Anime, Games e Filmes | HeadGlitch".

### 5. Números de vendas diferentes em cada lugar
O banner diz "+ de 2500 vendas", a página Quem Somos diz "+4.000" no título e no texto, e a descrição para o Google diz
"mais de 3.000". Números diferentes tiram a credibilidade da prova social.
- **Ação:** usar um número só, e atualizar sempre que ele mudar.

### 6. Título e descrição da home são o padrão da plataforma
Título: "Loja online de HeadGlitch". Descrição: "Compre produtos de HeadGlitch por internet..." (tradução automática
do espanhol). É o texto que aparece no Google e quando alguém compartilha o link.
- **Ação:** por exemplo, título "HeadGlitch – Mouse Pad Gamer, Camisetas e Presentes Geek" e uma descrição de verdade
  com os diferenciais (envio em 4 dias, Pix com desconto, mais de X vendas).

---

## 🟠 Prioridade média (catálogo e conversão)

### 7. Variações cadastradas de jeitos diferentes, o que bagunça os filtros
No filtro da categoria Mouse Pad aparecem ao mesmo tempo: **Tamanho**, **Tamanhos**, **Tamanha** (erro de digitação),
**Cor** (com tamanhos dentro), **Cs Go** e **Mousepad Gamer**. Os valores também se repetem: "60x40" (70 produtos) e
"60x40cm" (517). O cliente vê filtros duplicados e confusos.
- **Ação:** padronizar todas as variações como **Tamanho**, com valores no formato `60x40cm`. São centenas de produtos,
  então vale fazer em lote (planilha de importação ou API, ver o final deste relatório).

### 8. A descrição é igual em todos os mouse pads, com marcadores quebrados
Em todos os mouse pads da amostra a descrição é o mesmo texto, com "o" no lugar dos marcadores (sobrou da colagem do
Word ou do Mercado Livre): *"o Mouse pad gamer disponível nas medidas..."*. A descrição do Google também é a mesma em
todos os produtos.
- **Ação:** trocar o "o" por "✅" ou "•" e incluir 1 ou 2 frases próprias de cada estampa (personagem e obra). Também
  vale um bloco fixo com material, espessura, tipo de costura e prazo de produção.

### 9. Nomes dos produtos longos, com tamanhos repetidos e sem padrão
Exemplo: "Mouse pad Gamer - STAR WARS STORMTROOPER 2 - Mousepad Grande 90x40 80x40 60x40 70x30". Esse formato faz
sentido no Mercado Livre, mas na loja própria ele fica cortado nos cards (dá para ver nos prints) e os tamanhos já
aparecem como variação. As maiúsculas e minúsculas também variam ("Mouse pad" / "Mouse Pad", "DC - HARLEY QUINN").
Alguns títulos SEO terminam pela metade, como "Mouse Pad Gamer Grande - Games no Linux -".
- **Ação:** padronizar como `Mouse Pad Gamer – Star Wars Stormtrooper 2` e deixar os tamanhos só na variação e no
  título SEO.

### 10. Erros de digitação em categorias e URLs
"DEADPOLL" (o certo é Deadpool), "THE WEENKD" (The Weeknd), "BIG COOMUNITY", além de URLs como `big-linux1`…`big-linux10`
e `bate-papo-nerd1`…`6`, criadas porque a mesma subcategoria se repete em várias categorias.
- **Ação:** corrigir os nomes. Se trocar alguma URL, criar o redirecionamento 301 no admin.

### 11. Menu gigante (~70 franquias) que pesa a página
O menu "Produtos" lista todas as franquias de mouse pad e repete Big Linux, Bate-Papo Nerd e Games no Linux em cada
categoria. Ele vai inteiro no HTML de **todas** as páginas, o que explica boa parte dos 11 mil elementos e dificulta
a navegação no celular. No menu principal do desktop, "Trocas e Devoluções" e "Política de privacidade" ocupam o lugar
das categorias que vendem.
- **Ação:** deixar no menu só as categorias principais (Mouse Pad, Camisetas, Quadros, Copos, Adesivos, Parceiros), com
  as franquias mais vendidas e um "ver todas". Levar as políticas para o rodapé.

### 12. Desconto permanente e preços com centavos estranhos
Todos os produtos mostram "10% OFF" ou "15% OFF" fixo (exemplo: ~~R$40,95~~ R$36,85), mais 5% no Pix, o que gera preços
como R$28,21 e R$34,93. Desconto que nunca acaba perde o efeito, e "de/por" permanente pode ser visto como propaganda
enganosa (CDC, art. 37).
- **Ação:** definir preço cheio redondo (R$34,90, R$39,90), manter o Pix com desconto e usar o "OFF" só em promoções
  com data para acabar (Black Friday, lançamentos).

### 13. Sem avaliações de clientes
A loja não exibe avaliações. Quem vem do Mercado Livre ou da Shopee está acostumado a decidir pelas avaliações.
- **Ação:** instalar um app de avaliações da Nuvemshop (Lily Reviews, Trustvox, Judge.me etc.) e, se der, importar as
  avaliações do Mercado Livre. Como primeiro passo, um bloco na home com prints das avaliações dos marketplaces.

### 14. Estoque zerado em alguns tamanhos
Vários mouse pads têm um tamanho com estoque 0 (normalmente o 120x40 ou o 45x40), e os outros têm 20 ou 30 unidades.
Se a produção é sob demanda, isso perde vendas sem necessidade.
- **Ação:** para produto sob demanda, usar estoque infinito e informar o prazo de produção.

---

## 🟡 Desempenho (velocidade no celular)

Desempenho 36/100 no celular, com o produto principal aparecendo só em 11,6 s. As causas, em ordem de peso:

1. **Pixels do Facebook e do TikTok** travam a página por cerca de 1,5 s. Ver no admin se estão instalados em
   duplicidade (app + código manual) e manter só a integração oficial.
2. **Home com 3 vitrines × ~13 produtos**, cada um com todas as variações embutidas no HTML (3,4 MB). Reduzir para
   8 produtos por vitrine já ajuda bastante.
3. **Menu gigante** repetido em todas as páginas (item 11).
4. **Imagens maiores que o necessário** (cerca de 425 KB a economizar) e banner principal sem tamanho otimizado
   para celular. Subir um banner específico para mobile (a Nuvemshop permite).

## 🟢 Visual (pelos prints)

- O selo "15% OFF" cobre o texto "MOUSE PAD GAMER SPEED" das imagens da vitrine Promoções.
- Cards de "Lançamentos" com alturas diferentes (imagens com proporções diferentes). Usar todas as fotos quadradas.
- No celular sobra muito espaço em branco entre as vitrines.
- Os ícones de redes sociais no topo do desktop quase não aparecem (cinza sobre cinza).
- O banner com as logos do Mercado Livre e da Shopee funciona como prova social, mas lembra o cliente de que dá para
  comprar lá. Ele pode render mais com o número de vendas, as estrelas e um "compre direto com desconto no Pix".

## ⚠️ Atenção: licenciamento das estampas

A maior parte do catálogo usa personagens de marcas registradas (Disney/Marvel/Star Wars, Pokémon, Nintendo, animes,
Riot etc.). Na loja própria, com CNPJ e endereço publicados, o risco de notificação é maior que no marketplace. Vale
conhecer esse risco e pensar em aumentar a parte do catálogo com estampas próprias e de parceiros (Big Linux,
Games no Linux, Bate-Papo Nerd), que hoje já são o que diferencia a loja.

---

## O que eu (Claude) consigo fazer daqui

| Tarefa | Precisa de quê |
|---|---|
| Escrever os textos: política de trocas, Quem Somos, títulos e descrições SEO da home e das categorias | Nada, só colar no admin |
| Padronizar nomes, variações e descrições dos ~944 produtos em lote | Exportar a planilha de produtos (Admin → Produtos → Exportar) e colocar aqui na pasta. Eu devolvo a planilha corrigida para importar |
| Fazer as mudanças em massa direto na loja | Um token da API da Nuvemshop (app criado no Portal de Parceiros). Aí eu edito produtos, variações e categorias por script |
| Ajustar o tema (CSS, layout, cards) | Acesso ao editor de código do tema, ou o CSS colado aqui |
| Medir de novo depois das mudanças | Nada, eu rodo a mesma análise e comparo |

Arquivos desta análise: `prints/` (capturas de tela) e `lighthouse-home-mobile.json` (relatório completo do Lighthouse).
