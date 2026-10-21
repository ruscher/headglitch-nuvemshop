# HeadGlitch Next Generation: plano

Branch `feature/headglitch-next-generation`. Início: 21/10/2026.
Conceito: **BREAK THE ORDINARY. OWN THE GLITCH.**

## Regras do projeto

- **Plataforma:**
  - plano Essencial;
  - tema Ipanema seccionável sem fork (14700418, publicado);
  - Amazonas (6025602) reservado para voltar atrás.
- **O que dá para mexer:**
  - só `tema/templates/**` e `tema/config/settings_data.json` entram no envio;
  - CSS personalizado (`css_code`) limitado a 15 mil caracteres, com validação no build;
  - blocos "code" só dentro de seções "custom".
- **Autorização do dono da loja** para:
  - publicar o tema ativo;
  - alterar catálogo;
  - trocar logo ou favicon no painel.
- **Merge na `main` ≠ publicação.**

## Fases

| Fase | Situação | Documento |
|---|---|---|
| 1. Auditoria (repositório, tema, catálogo, Lighthouse real da loja) | feita | [01-AUDITORIA-ATUAL.md](01-AUDITORIA-ATUAL.md) |
| 2. Direção criativa | feita | [02-DIRECAO-CRIATIVA.md](02-DIRECAO-CRIATIVA.md) |
| 3. Design system (tokens claro/escuro, tipografia, componentes) | feita | [03-DESIGN-SYSTEM.md](03-DESIGN-SYSTEM.md) |
| 4. Componentes estruturais (menus, cards, rodapé, botões, variações) | feita | [04-ARQUITETURA.md](04-ARQUITETURA.md), [05-IMPLEMENTACAO.md](05-IMPLEMENTACAO.md) |
| 5. Páginas principais (home, categoria, produto, busca, carrinho) | feita | [05-IMPLEMENTACAO.md](05-IMPLEMENTACAO.md) |
| 6. Páginas secundárias (contato, conta, 404, institucionais) | revisadas | [05-IMPLEMENTACAO.md](05-IMPLEMENTACAO.md) |
| 7. Responsividade (320 a 1920) | feita | [06-RESPONSIVIDADE.md](06-RESPONSIVIDADE.md) |
| 8. Performance (CLS do tema, medições antes/depois) | feita na prévia; nova medição ao vivo depois da publicação | [08-PERFORMANCE.md](08-PERFORMANCE.md) |
| 9. Auditoria funcional | feita | [10-TESTES-E-CORRECOES.md](10-TESTES-E-CORRECOES.md) |
| 10. Correções finais | feita | [10-TESTES-E-CORRECOES.md](10-TESTES-E-CORRECOES.md) |
| 11. Documentação e entrega | feita | [11-RELATORIO-FINAL.md](11-RELATORIO-FINAL.md) |

Dados do catálogo, que andaram em paralelo com autorização:
- filtro de tamanhos padronizado;
- BIGCOMMUNITY em maiúsculas;
- CSGO pendente, com a variação "Cor" usada como tamanho.

Ver [01-AUDITORIA-ATUAL.md](01-AUDITORIA-ATUAL.md#dados-do-catálogo) e [11-RELATORIO-FINAL.md](11-RELATORIO-FINAL.md).

Relatórios anteriores continuam em [`analise/`](../analise/). O mais recente é [REFINAMENTO-UX.md](../analise/REFINAMENTO-UX.md).
