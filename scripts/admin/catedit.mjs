// A pedido do dono da loja: edita nome e/ou URL de categorias. Uso: node catedit.mjs id:nome[:handle] ...
import { chromium } from 'playwright';
const b = await chromium.connectOverCDP('http://127.0.0.1:9333');
const p = b.contexts()[0].pages()[0];
for (const arg of process.argv.slice(2)) {
  const [id, nome, handle] = arg.split(':');
  await p.goto(`https://headglitch.lojavirtualnuvem.com.br/admin/categories/${id}`, { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#name', { timeout: 30000 }); await p.waitForTimeout(1500);
  const antes = { nome: await p.locator('#name').inputValue(), handle: await p.locator('#handle').inputValue() };
  if (nome) await p.locator('#name').fill(nome);
  if (handle) await p.locator('#handle').fill(handle);
  await p.waitForTimeout(600);
  const salvar = p.getByRole('button', { name: 'Salvar', exact: true }).last();
  if (!(await salvar.isEnabled())) { console.log(id, 'sem mudança'); continue; }
  await salvar.click(); await p.waitForTimeout(4000);
  await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForSelector('#name'); await p.waitForTimeout(1500);
  console.log(id, JSON.stringify(antes), '→', JSON.stringify({ nome: await p.locator('#name').inputValue(), handle: await p.locator('#handle').inputValue() }));
}
process.exit(0);
