# HeadGlitch – Nuvemshop

Tema, conteúdo, análises e manutenção da loja [headglitch.com.br](https://headglitch.com.br) (Nuvemshop, store id 4667366).

## O que o tema faz

Tema **HeadGlitch Premium** (Ipanema seccionável, sem fork), publicado desde 20/10/2026.
Direção atual: **BREAK THE ORDINARY. OWN THE GLITCH.** (ver [`docs/`](docs/), em especial
[direção criativa](docs/02-DIRECAO-CRIATIVA.md) e [design system](docs/03-DESIGN-SYSTEM.md)).

| Recurso | Onde está |
|---|---|
| Identidade (índigo `#6061A8`, coral `#D66F71`, Space Grotesk, Inter, VT323) em tokens CSS | [`estilos/headglitch.css`](estilos/headglitch.css) |
| **Aparência Automático / Claro / Escuro**: segue `prefers-color-scheme` e guarda a escolha no navegador | tokens com `light-dark()` + [`componentes/nucleo.js`](componentes/nucleo.js) |
| **Mega menu "Produtos"** (mouse pads por universo, camisetas, casa e setup, comunidade, cores, destaque) | [`componentes/nucleo.js`](componentes/nucleo.js), [`estilos/nucleo.css`](estilos/nucleo.css) |
| **Menu do celular**: painel com atalhos grandes, acordeões e seletor de aparência; atalhos de categoria abaixo do cabeçalho | idem |
| Cards de produto: foto em destaque (sem troca no hover), elevação, zoom sutil, linha índigo→coral, botão de compra | [`estilos/headglitch.css`](estilos/headglitch.css) |
| Hero editorial: slogan em Orbitron com o glitch do logo, H1 descritivo, palco de cenas como janela de terminal | [`componentes/hero-texto.html`](componentes/hero-texto.html), [`componentes/hero-palco.html`](componentes/hero-palco.html), [`estilos/hero.css`](estilos/hero.css) |
| Fita, **Universos** (anime, games, filmes, Linux) e manifesto na home | [`componentes/fita.html`](componentes/fita.html), [`componentes/manifesto.html`](componentes/manifesto.html), [`estilos/home.css`](estilos/home.css); Universos é gerado de [`componentes/dados.json`](componentes/dados.json) |
| Barra de compra fixa no celular (aciona o botão real) | [`componentes/nucleo.js`](componentes/nucleo.js) |
| Correções de acessibilidade/SEO/CLS no HTML do tema (variações e "Limpar" como botões, nomes acessíveis, busca, filtros e navegação sem pulo) | [`componentes/nucleo.js`](componentes/nucleo.js), [`estilos/headglitch.css`](estilos/headglitch.css) |
| Campanha BigLinux na home | [`componentes/campanha-biglinux.html`](componentes/campanha-biglinux.html), [`estilos/campanha.css`](estilos/campanha.css) |
| Correções do HTML do tema: botão "Comprar" de produto com variação acessível pelo teclado, link "Não sei meu CEP" em https | [`componentes/nucleo.js`](componentes/nucleo.js) |

Sem JavaScript, a loja continua funcionando com o menu nativo da Nuvemshop, e o modo de cor segue o sistema.

## Estrutura

- [`estilos/`](estilos/): CSS-fonte, legível
  - `headglitch.css` vai no `<head>` (campo `css_code`, limite de 15 mil caracteres, minificado pelo script)
  - `nucleo.css`, `hero.css` e `campanha.css` vão junto dos componentes
- [`componentes/`](componentes/): HTML/JS dos blocos "code"
  - `nucleo.html` (+ `nucleo.js`) entra em todas as páginas
  - hero e campanha entram na home
- [`scripts/aplicar-tema.py`](scripts/aplicar-tema.py): gera `tema/config/settings_data.json` e os blocos dos templates a partir de `estilos/` e `componentes/`
- [`tema/`](tema/): tema sincronizado com a CLI oficial. Só `templates/` e `config/settings_data.json` vão no envio
- [`testes/`](testes/): prévia local e testes funcionais, de regressão, de acessibilidade (axe) e de desempenho (ver [`testes/LEIA-ME.md`](testes/LEIA-ME.md))
- [`analise/`](analise/): relatórios
  - [`RELATORIO.md`](analise/RELATORIO.md)
  - [`DIAGNOSTICO.md`](analise/DIAGNOSTICO.md)
  - [`VALIDACAO.md`](analise/VALIDACAO.md)
  - [`AUDITORIA-CATALOGO.md`](analise/AUDITORIA-CATALOGO.md)
  - [`REFINAMENTO-UX.md`](analise/REFINAMENTO-UX.md)
- [`docs/`](docs/): plano, auditoria, direção criativa, design system, arquitetura, testes e relatório final desta fase
- [`marca/`](marca/): logo horizontal e ícone em traço branco (para o cabeçalho escuro) e favicons, gerados da arte oficial
- [`scripts/`](scripts/): análise do catálogo exportado (`catalogo.py`, `cores.py`, `plano-*.py`). Em [`scripts/admin/`](scripts/admin/) ficam as automações do painel ([LEIA-ME](scripts/admin/LEIA-ME.md))
- [`conteudo/`](conteudo/): textos publicados (política de trocas) e o roteiro do vídeo do hero
- [`banners/`](banners/): banners da campanha BigLinux (desktop, celular e quadrado)
- [`material/`](material/): kit da marca (logo em .ai, PDF e PNG; fontes Orbitron e VT323)

## Como mexer no visual

O plano Essencial não inclui código-fonte e o tema não tem fork.

```bash
# 1. editar estilos/*.css, componentes/* e/ou os AJUSTES em scripts/aplicar-tema.py
python3 scripts/aplicar-tema.py          # falha se o css_code passar de 15 mil caracteres
# 2. conferir na prévia local (nada é publicado)
cd testes && npm run funcional && npm run regressao
# 3. validar o tema
cd ../tema && nuvemshop theme check && nuvemshop theme diff
# 4. publicar só com autorização do dono da loja (o 14700418 é o tema ativo)
nuvemshop theme push --theme-id 14700418
```

Não edite o `css_code` nem os blocos `hg_core`, `hero_stage` e `campaign_code` direto no JSON: o script sobrescreve esses campos.

O núcleo fica no **início** das páginas, exceto em `category` e `search`, onde vai no fim. O tema usa a posição da seção
(`section.index`) para decidir quais fotos da grade carregam primeiro, e o núcleo no início atrasaria o LCP dessas páginas.

### Dados do menu

As categorias do mega menu, do menu do celular e da seção Universos estão em [`componentes/dados.json`](componentes/dados.json)
(tipos, universos com imagem e franquias, camisetas, cores, destaque). O build embute o JSON no `nucleo.js` e gera o HTML
estático de Universos. Para trocar uma franquia ou um destaque, edite o JSON, rode o script e o teste funcional (ele confere
se todos os links respondem 200).

## Temas da loja

| ID | Tema | Situação |
|---|---|---|
| 14700418 | HeadGlitch Premium (Ipanema) | **publicado** |
| 6025602 | Amazonas (legado) | reserva para voltar atrás (`nuvemshop theme publish --theme-id 6025602`) |

O plano permite 2 temas, então não há vaga para um rascunho. As mudanças são testadas na prévia local de [`testes/`](testes/).

## Desenvolvimento

Pré-requisitos:

- Node.js 24.15 ou mais recente;
- a CLI `npm install -g @tiendanube/cli`;
- Python 3.

```bash
cd tema
nuvemshop theme authorize      # só na primeira vez; cria tema/.nuvem (não versionado)
nuvemshop theme check          # valida os arquivos sem enviar
nuvemshop theme diff           # mostra o que o push mudaria
```

Cuidados:

- `theme pull` sobrescreve os arquivos locais: faça commit antes.
- `theme push` apaga do tema remoto os arquivos que não existem localmente.
- `theme fork` faz o tema parar de receber atualizações automáticas. Só com aprovação.
- Publicar ou enviar para o tema ativo exige autorização explícita do dono da loja. O merge na `main` não publica nada: não
  há integração automática entre o GitHub e a loja.

## Fluxo no GitHub

Cada mudança vai numa branch própria, depois num PR para a `main`, depois merge.

## Segurança

- `tema/.nuvem` guarda o token da CLI e nunca deve ser versionado nem exibido.
- Também ficam fora do repositório (ver [`.gitignore`](.gitignore)):
  - sessões de navegador e `.env`;
  - exportações de clientes e pedidos;
  - backups do catálogo e saídas de testes.
- Nenhum script do tema carrega código de terceiros. O núcleo só usa `localStorage` para guardar a preferência de aparência
  (`hg-theme`), sem dados pessoais.
