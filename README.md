# HeadGlitch – Nuvemshop

Análises, tema e manutenção da loja [headglitch.com.br](https://headglitch.com.br) (Nuvemshop, store id 4667366).

## Estrutura

- [`analise/`](analise/) – análise da loja
  - [`RELATORIO.md`](analise/RELATORIO.md) – diagnóstico inicial e lista de melhorias por prioridade
  - `prints/` e `temas-antes/` – capturas de tela da loja antes do redesign
  - `lighthouse-home-mobile.json` – relatório do Lighthouse da home no celular (linha de base)
  - [`DIAGNOSTICO.md`](analise/DIAGNOSTICO.md) e [`VALIDACAO.md`](analise/VALIDACAO.md) – diagnóstico com o painel e testes do rascunho
  - `rascunho/` – prints do rascunho
- [`tema/`](tema/) – código do tema **HeadGlitch Premium** (Ipanema, seccionável), sincronizado com a CLI oficial
- [`estilos/headglitch.css`](estilos/headglitch.css) – CSS da marca (fonte da verdade)
- [`scripts/aplicar-tema.py`](scripts/aplicar-tema.py) – aplica cores, fontes, ajustes e o CSS em `tema/config/settings_data.json`
- [`material/`](material/) – kit da marca (logo em .ai, PDF e PNG; fontes Orbitron e VT323)

## Como mexer no visual

O plano Essencial não inclui acesso ao código, e o tema não tem fork. Só entram no envio `tema/templates/` (seções de cada
página) e `tema/config/settings_data.json` (cores, fontes, ajustes e CSS personalizado).

```bash
# 1. editar estilos/headglitch.css e/ou os AJUSTES em scripts/aplicar-tema.py
python3 scripts/aplicar-tema.py
# 2. editar seções em tema/templates/pages/*.json ou tema/templates/layout/*.json, se for o caso
cd tema && nuvemshop theme check && nuvemshop theme diff && nuvemshop theme push --theme-id 14700418
```

Não edite o `css_code` direto no `settings_data.json`: o script sobrescreve esse campo com o conteúdo de `estilos/headglitch.css`.

## Temas da loja

| ID | Tema | Situação |
|---|---|---|
| 6025602 | Amazonas (legado) | **publicado**; não é editado e serve de rollback |
| 14700418 | HeadGlitch Premium (Ipanema) | rascunho do redesign |

O plano permite 2 temas.

## Desenvolvimento

Pré-requisitos: Node.js 24.15 ou mais recente e a CLI `npm install -g @tiendanube/cli`.

```bash
cd tema
nuvemshop theme authorize      # só na primeira vez; cria tema/.nuvem (não versionado)
nuvemshop theme current        # confirma o tema vinculado à pasta (14700418)
nuvemshop theme check          # valida os arquivos sem enviar
nuvemshop theme diff           # mostra o que o push mudaria
nuvemshop theme push           # envia para o rascunho
nuvemshop theme preview        # link de prévia (o público continua vendo o tema publicado)
```

Cuidados:

- `theme pull` sobrescreve os arquivos locais. Faça commit antes de rodar.
- `theme push` apaga do tema remoto os arquivos que não existem localmente.
- Não use `--published` nem `--force` sem necessidade.
- `theme fork` faz o tema parar de receber atualizações automáticas. Só com aprovação.
- `theme publish` coloca o tema no ar. Só com autorização explícita. Para voltar atrás, republique o 6025602.

## Fluxo no GitHub

Cada mudança vai numa branch própria, depois num PR para a `main`, depois merge.

## Segurança

`tema/.nuvem` guarda o token da CLI e nunca deve ser versionado nem exibido. Sessões de navegador, `.env`,
exportações de clientes e pedidos e backups também ficam fora do repositório (ver [`.gitignore`](.gitignore)).
