# Validação do rascunho HeadGlitch Premium (fase 7)

Data: 20/10/2026. Tema 14700418 (Ipanema, sem fork). Prévia: https://headglitch.com.br/?theme_installation_id=14700418
A loja publicada (Amazonas 6025602) não foi alterada.

## Testes executados

| Teste | Como | Resultado |
|---|---|---|
| Validação dos arquivos | `nuvemshop theme check` antes de cada envio | ✅ todos válidos |
| Rolagem horizontal | Playwright em 320, 390, 768, 1366 e 1920 px | ✅ nenhuma (`scrollWidth = clientWidth` em todas) |
| Fonte VT323 via CSS personalizado | `document.fonts.check` | ✅ carregada |
| LCP e CLS reais | Playwright num celular simulado (4G lento, CPU 4×) | ✅ LCP 1,8 s (texto da faixa principal); nenhum deslocamento de layout acima de 0,005 |
| Lighthouse mobile (2 execuções) | home do rascunho | Performance 66–68, LCP 2,6–3,5 s, TBT 940–1.230 ms, CLS 0,02–0,03, Acessibilidade 96, SEO 92 |
| Visual | Prints em desktop, tablet e celular (`analise/rascunho/`) | ✅ conferidos; ajustes aplicados (busca escura, títulos, foto no celular) |

### Comparação com a loja publicada (Lighthouse mobile, mesma máquina)

| Métrica | Publicada (Amazonas) | Rascunho (Ipanema) |
|---|---|---|
| Performance | 36–41 | **66–68** |
| LCP | 11,2–11,6 s | **2,6–3,5 s** |
| TBT | 1.030–1.920 ms | 940–1.230 ms |
| Elementos no DOM | 11.048 | **~3.000** |
| HTML da home | 3,4 MB | **~680 KB** |

## Limitações conhecidas

- **Acessibilidade 96:** as duas falhas não vêm do redesign. Uma é a barra "Rascunho" da prévia, que não aparece na loja publicada. A outra é o `aria-label` dos cards de produto, que é código da plataforma e só muda com fork. Encurtar os nomes no catálogo deve reduzir a diferença.
- **TBT ainda alto:** a maior parte vem dos pixels do Facebook e do TikTok e do JavaScript da própria plataforma, que valem para a loja inteira e independem do tema.
- **Não testado:** o checkout e uma compra completa, porque nenhum pedido real foi feito. A navegação por leitor de tela também não foi testada.

## Pendências fora do tema (não aplicadas, aguardam decisão)

1. **Menu principal:** tirar as políticas e usar categorias. O menu é compartilhado com a loja publicada, então a mudança deve ser feita junto com a publicação.
2. **Logo da loja:** trocar pela versão horizontal (`material/`). Também é compartilhado, então vai junto com a publicação.
3. **Catálogo:** nomes, variações (filtros "Cor", "Cs Go", "Tamanha"…), descrições e categorias por universo, em lote, com exportação, prévia e aprovação.
4. **Páginas institucionais:** política de trocas com o prazo de 7 dias do CDC e números consistentes no Quem Somos.
5. **Dados de contato:** o telefone aparece duplicado no rodapé (vem dos dados da loja no painel).
6. **Pixels de marketing:** revisar se os do Facebook e do TikTok são necessários do jeito que estão.
7. **Promoção FIRSTGLITCH:** manter ou encerrar o "de/por" permanente. É decisão comercial.
