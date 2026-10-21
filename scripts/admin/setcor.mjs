// A pedido do dono da loja: preenche o campo personalizado Cor. Uso: node setcor.mjs id=Cor ...
import { chromium } from 'playwright';
const b = await chromium.connectOverCDP('http://127.0.0.1:9333');
const p = b.contexts()[0].pages()[0];
for (const par of process.argv.slice(2)) {
  const [id, cor] = par.split('=');
  try {
    await p.goto(`https://headglitch.lojavirtualnuvem.com.br/admin/products/${id}`, { waitUntil: 'domcontentloaded' });
    const sel = p.locator('select[name="prop-cor"]');
    await sel.waitFor({ state: 'attached', timeout: 40000 }); await p.waitForTimeout(1200);
    const antes = await sel.evaluate(e => e.options[e.selectedIndex].text);
    if (antes === cor) { console.log(id, 'já estava', cor); continue; }
    await sel.selectOption({ label: cor }); await p.waitForTimeout(700);
    const salvar = p.getByRole('button', { name: /^Salvar/ }).first();
    await salvar.click(); await p.waitForTimeout(3500);
    await p.reload({ waitUntil: 'domcontentloaded' }); await sel.waitFor({ state: 'attached', timeout: 40000 }); await p.waitForTimeout(1200);
    console.log(id, antes, '→', await sel.evaluate(e => e.options[e.selectedIndex].text));
  } catch (e) { console.log(id, 'ERRO', e.message.slice(0, 80)); }
}
process.exit(0);
