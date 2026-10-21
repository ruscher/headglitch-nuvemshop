// A pedido do dono da loja: oculta categorias vazias (reversível). Uso: node cathide.mjs id ...
import { chromium } from 'playwright';
const b = await chromium.connectOverCDP('http://127.0.0.1:9333');
const p = b.contexts()[0].pages()[0];
for (const id of process.argv.slice(2)) {
  await p.goto(`https://headglitch.lojavirtualnuvem.com.br/admin/categories/${id}`, { waitUntil: 'domcontentloaded' });
  await p.waitForSelector('#visibility', { state: 'attached', timeout: 30000 }); await p.waitForTimeout(1500);
  const nome = await p.locator('#name').inputValue();
  if (await p.locator('#visibility').isChecked()) {
    await p.locator('label[for="visibility"]').click(); await p.waitForTimeout(600);
    await p.getByRole('button', { name: 'Salvar', exact: true }).last().click(); await p.waitForTimeout(3500);
    await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForSelector('#visibility', { state: 'attached' }); await p.waitForTimeout(1200);
  }
  console.log(id, nome, '→ visível na loja:', await p.locator('#visibility').isChecked());
}
process.exit(0);
