# Diagnóstico atualizado (fase 3)

Data: 20/10/2026. Complementa o [RELATORIO.md](RELATORIO.md), agora com a leitura do painel (somente leitura, sessão supervisionada)
e com uma nova medição da loja publicada. Dados pessoais e segredos do painel não foram registrados.

## Plataforma

| Item | Situação | Consequência |
|---|---|---|
| Plano | **Essencial** (R$ 69/mês) | Não inclui "Acesso ao código fonte (HTML/CSS)", que é do plano Impulso (R$ 164/mês) |
| Limite de temas | 2 | Ocupados pelo Amazonas publicado (6025602) e pelo rascunho HeadGlitch Premium (14700418) |
| Tema publicado | Amazonas, legado, variante Clothing-2 | Sem rascunho nem histórico; não será editado e fica como rollback |
| Rascunho do redesign | Ipanema, seccionável, sem fork | Seções, configurações e **CSS personalizado** (`css_code` em `config/settings_data.json`) podem ser enviados **sem fork**, o que deve funcionar no plano atual |
| Apps | Super Frete, Melhor Envio, UpSeller ERP, Bling, Marketplaces by HubNoov, Mercado Pago, Whatsplaid, Pinterest | Nenhum app de avaliações |
| Medição | GA4 configurado; pixel do Facebook pela integração nativa; TikTok e Pinterest pelos canais | Os scripts de Facebook e TikTok continuam sendo o maior bloqueio da página |
| Pagamentos | Nuvem Pago (cartão, boleto, Pix) e Mercado Pago | O desconto de 5% no Pix vem da configuração de pagamento |

## Promoções em vigor

| Promoção | Aplica a | Vigência | Observação |
|---|---|---|---|
| FIRSTGLITCH (desconto sobre preço) | **Todos os produtos** | Ilimitada | É a origem do "10% OFF" permanente em toda a loja |
| BIG LINUX | Parceiros / Big Linux | Ilimitada | Origem do "15% OFF". O banner diz "15% no Pix", mas o desconto vale para qualquer forma de pagamento |
| Bate-Papo Nerd | Parceiros / Bate-Papo Nerd | Ilimitada | |
| Games no Linux | Camisas / Games no Linux | 01–06/12/2025 | Vencida |
| Cupom FIRSTGLITCH (30%) | | | Ativo, com limite de 1 uso |
| Cupom BIGBRINDE (5%) | | | Desativado |

## O que realmente vende

"Mais vendidos" da loja pública (ordenação da própria plataforma):

1. Adesivo cartela DTF UV – Logos Linux
2. Mouse Pad Big Linux 1
3. Camisa T-shirt preta – Big Linux Logo 1
4. Camiseta comum preta Big Linux – Big Simple 2
5. Mouse Pad Games no Linux 3
6. Adesivo cartela – Logos Big Linux e KDE
7. Mouse Pad Big Linux JapaBoy 1
8. Mouse Pad Big Community 1
9. Camisa T-shirt branca – Big Linux Logo 1
10. Mouse Pad Big Linux 3
11. Mouse Pad Cyberpunk 1
12. Camiseta comum preta Big Linux – Os 10 Mandamentos

**11 dos 12 mais vendidos são da comunidade Linux e dos parceiros**, embora cerca de 90% do catálogo sejam mouse pads de franquias.
Na loja própria, a audiência é a comunidade. As franquias provavelmente vendem mais nos marketplaces.

## Nova medição (Lighthouse mobile, home publicada, 2 execuções)

| Métrica | 20/10, 1ª medição | 20/10, nova medição | Meta |
|---|---|---|---|
| Performance | 36 | **41** | > 90 |
| Acessibilidade | 100 | 100 | > 95 |
| Boas práticas | 79 | 79 | |
| SEO | 92 | 92 | > 95 |
| LCP | 11,6 s | **11,2 s** | ≤ 2,5 s |
| TBT | 1.920 ms | **1.030 ms** | ≤ 200 ms |
| CLS | 0,001 | 0 | ≤ 0,1 |
| Elementos no DOM | 11.048 | 11.048 | ~1.500 |

Rascunho Ipanema ainda com conteúdo de exemplo: 1.558 elementos e 250 KB de HTML, sem rolagem horizontal em 375, 768 e 1366 px.

## Problemas classificados

Severidade e impacto: A = alto, M = médio, B = baixo. Dificuldade: F = fácil, M = média, D = difícil.

| # | Problema | Severidade | Impacto comercial | Dificuldade | Prioridade | Onde resolver |
|---|---|---|---|---|---|---|
| 1 | Página de trocas com o texto modelo e sem o prazo de 7 dias do CDC | A | A (confiança e risco legal) | F | P1 | Painel → Páginas |
| 2 | Endereço incompleto e CNPJ sem formatação no rodapé | A | M (Decreto 7.962/2013) | F | P1 | Painel → Informação de contato |
| 3 | Página lenta no celular (LCP 11 s, DOM com 11 mil elementos) | A | A (conversão e SEO) | M | P1 | Novo tema (Ipanema) e revisão dos pixels |
| 4 | Identidade da loja desalinhada com quem compra (11 dos 12 mais vendidos são da comunidade Linux) | A | A | M | P1 | Redesign: home, navegação, coleções |
| 5 | Menu principal ocupado por políticas e menu com ~70 franquias | M | A (descoberta de produtos) | F | P1 | Painel → Menus e categorias |
| 6 | Desconto FIRSTGLITCH permanente em toda a loja ("de/por" que nunca acaba) | M | M (credibilidade; CDC art. 37) | F | P2, **precisa de decisão comercial sua** | Painel → Promoções |
| 7 | Banner "15% no Pix" diferente da regra real (15% em qualquer pagamento + 5% no Pix) | M | M | F | P2 | Banner no novo tema |
| 8 | Variações e filtros inconsistentes (Tamanho / Tamanhos / Tamanha / Cor) | M | M | M (em lote) | P2 | Planilha de produtos |
| 9 | Descrições repetidas com marcadores quebrados e nomes longos | M | M (SEO) | M (em lote) | P2 | Planilha de produtos |
| 10 | Título SEO da categoria Mouse Pad errado; home com título padrão | M | M | F | P2 | Painel → Categorias / SEO |
| 11 | Números de vendas diferentes no banner, no Quem Somos e na descrição | B | M | F | P2 | Conteúdo |
| 12 | Sem avaliações de clientes | M | A | M (app) | P3, **avaliar custo** | App de avaliações |
| 13 | Link do Facebook quebrado | B | B | F | P2 | Novo tema (redes sociais) |
| 14 | Rolagem horizontal no tablet (819 px em 768) | M | B | F | Resolvido no rascunho Ipanema | Novo tema |
| 15 | Licenciamento das estampas de franquias | A | A (risco de notificação) | D | Decisão de negócio | Estratégia de catálogo |
