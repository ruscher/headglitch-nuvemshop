# 10. Testes e correções

Todos os testes rodaram na prévia local ([`testes/`](../testes/)), com a loja publicada recebendo o CSS, o núcleo e as seções
novas do repositório. A partir desta fase, a prévia **retira o núcleo publicado** antes de injetar o novo; antes, em categoria
e busca o núcleo antigo rodava primeiro.

## Resultados

| Teste | Escopo | Resultado |
|---|---|---|
| `nuvemshop theme check` | arquivos do tema | todos válidos |
| Funcional (`npm run funcional`) | aparência (sistema, persistência, Esc, clique fora); mega menu (foco, seta, Esc, `aria-expanded`); **todos os links** do menu, hero, universos e manifesto (200); busca com sugestões e resultados; filtro; variações pelo teclado; compra rápida pelo teclado com variação e carrinho; menu do celular (painel, acordeão, alvos ≥ 40 px, aparência, atalhos); barra de compra (aparece depois do botão, aviso de cookies por cima, adiciona ao carrinho) | **42 de 42** |
| Regressão (`npm run regressao`) | 10 páginas × 12 larguras (320–1920) no claro + 3 larguras no escuro e no Automático: **180 carregamentos** | 0 rolagem horizontal, 0 imagem quebrada, 0 erro de JS do tema; 1 tempo esgotado na página de contato (captcha do Cloudflare segura a rede; carrega normalmente em outra rodada) |
| Acessibilidade (`npm run acessibilidade`) | axe-core, WCAG 2.2 AA, 3 páginas × claro/escuro | home e produto **sem violações**; categoria só com `list` (estrutura do tema) |
| Desempenho (`npm run desempenho`) | antes × depois | ver [08-PERFORMANCE.md](08-PERFORMANCE.md) |
| Lighthouse (`npm run lighthouse`) | loja publicada | linha de base em [01-AUDITORIA-ATUAL.md](01-AUDITORIA-ATUAL.md) |
| Contraste | 26 pares de tokens nos dois modos + fixos da marca | todos AA |
| Segurança | busca por credenciais nos arquivos versionados; `npm audit`; revisão do HTML gerado pelo núcleo | nenhum segredo; o núcleo só usa dados próprios |

Nenhum teste finaliza compra: o carrinho é de sessão anônima, sem checkout. Os pixels de marketing ficam bloqueados.

## Bugs encontrados e corrigidos nesta fase

| Bug | Onde | Correção |
|---|---|---|
| Grade da categoria pulava 216 px no celular (CLS 0,12) | tema | filtros do desktop escondidos desde o `<head>` |
| Página descia 43 px no desktop | tema | navegação visível desde o 1º quadro |
| Variações sem foco e "não rastreáveis" | tema | botões acessíveis |
| Variação sem estoque igual às disponíveis | nosso CSS | estado próprio (tracejado, riscado, anunciado) |
| Botões de compartilhar com 20 px | seletor errado no nosso CSS | `.social-share-link` com 36 px |
| Busca com `aria-hidden` recolocado pelo JS do tema | tema | atributo vigiado |
| Slogan com `aria-label` proibido em `<p>` | nosso, nesta fase | removido |
| Barra de compra não aparecia se a rolagem pulava o botão de uma vez | nosso, nesta fase | verificação por rolagem em vez de `IntersectionObserver` |
| CLS do hero novo por troca de fonte | nosso, nesta fase | alias `optional` com fallback do sistema |
| Pré-carregamento de fontes piorava o LCP | nosso, nesta fase | removido |
| Faixa "Compre por produto" desalinhada | configuração | largura de página + fundo pelo CSS |
| Prévia testava o núcleo antigo em categoria/busca | teste | núcleo publicado retirado antes da injeção |

## Dados do catálogo (painel, com autorização)

| Ação | Verificação |
|---|---|
| 6 categorias "BigCommunity" → **BIGCOMMUNITY** | título das páginas na loja |
| Tamanhos sem "cm" padronizados: **94 produtos** | cada um conferido na loja (mesmos IDs, SKU e estoque, só o texto mudou); o lote para no primeiro desvio. 1 mantido de propósito (Gojo/Sukuna) |
| "Cor" usada como tamanho nos 3 CSGO | **recriadas como "Tamanho"** com preço, SKU, estoque, código de barras, peso, medidas e imagem iguais (conferência antes de salvar e na loja). IDs novos em `analise/catalogo/csgo-mapa-ids-variacoes.tsv`. Filtro Cor: só Azul e Preto |
| Logo e favicon | logo horizontal branco e favicon do ícone oficial enviados no painel; anteriores guardados em `backups/marca-anterior/` |
