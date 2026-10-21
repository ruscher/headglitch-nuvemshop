# Automação do painel (Playwright)

Scripts usados para as correções de catálogo, rodando sobre um Chromium **já logado pelo dono da loja**. Eles se conectam
por CDP em `127.0.0.1:9333`; nenhum guarda ou pede senha.

```bash
chromium --user-data-dir=/tmp/perfil-temporario --remote-debugging-address=127.0.0.1 --remote-debugging-port=9333 \
  https://headglitch.lojavirtualnuvem.com.br/admin/
# login feito à mão na janela; depois, num diretório com `npm i playwright`:
node prodcat-edit.mjs <idProduto> "+PARCEIROS/BigCommunity" "-CAMISAS/T-SHIRT"   # sem SALVAR=1 é só simulação
```

| Script | Faz |
|---|---|
| `export2.mjs <pasta>` | exporta o catálogo completo (com descrições), usado como backup e para comparação |
| `prodcat-edit.mjs` | marca e desmarca categorias de um produto; só salva com `SALVAR=1` |
| `catedit.mjs id:nome[:url]` | renomeia uma categoria e/ou troca a URL |
| `cathide.mjs id ...` | oculta categorias na loja (reversível) |
| `redirect.mjs /antiga/=/nova/ ...` | cria redirecionamentos 301 |
| `setcor.mjs id=Cor ...` | preenche o campo personalizado "Cor" |
| `catsapi.mjs` | lê a árvore de categorias do painel (somente leitura) |

Ao terminar, feche o navegador e apague o perfil temporário, porque ele guarda a sessão.
