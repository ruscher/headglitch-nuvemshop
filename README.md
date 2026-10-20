# HeadGlitch – Nuvemshop

Análises, textos e scripts de manutenção da loja [headglitch.com.br](https://headglitch.com.br) (Nuvemshop).

## Estrutura

- [`analise/`](analise/) – análise da loja
  - [`RELATORIO.md`](analise/RELATORIO.md) – diagnóstico e lista de melhorias por prioridade
  - `prints/` – capturas de tela da loja (desktop e celular)
  - `lighthouse-home-mobile.json` – relatório do Lighthouse da home no celular

## Segurança

Tokens da API da Nuvemshop e outras credenciais vão no arquivo `.env`, que não é versionado (ver `.gitignore`).
