// A pedido do dono da loja: cria redirecionamentos 301. Uso: node redirect.mjs /antiga/=/nova/ ...
import { chromium } from 'playwright';
const b = await chromium.connectOverCDP('http://127.0.0.1:9333');
const p = b.contexts()[0].pages()[0];
await p.goto('https://headglitch.lojavirtualnuvem.com.br/admin/settings/seo-redirects', { waitUntil: 'domcontentloaded' });
await p.waitForSelector('input[name="urlOld"]', { timeout: 30000 }); await p.waitForTimeout(1500);
for (const par of process.argv.slice(2)) {
  const [de, para] = par.split('=');
  await p.locator('input[name="urlOld"]').fill(de);
  await p.locator('input[name="urlNew"]').fill(para);
  await p.getByRole('button', { name: 'Adicionar', exact: true }).click();
  await p.waitForTimeout(2500);
  const erro = await p.evaluate(() => [...document.querySelectorAll('[role=alert], [class*="danger"], [class*="error"]')].map(e => e.innerText.trim()).filter(Boolean)[0] || '');
  console.log(de, '→', para, erro ? `ERRO: ${erro}` : 'ok');
}
process.exit(0);
