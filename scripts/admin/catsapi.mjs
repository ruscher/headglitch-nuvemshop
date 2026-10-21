// Lê a árvore de categorias pelo próprio painel (somente leitura) e salva em JSON
import { chromium } from 'playwright';
import fs from 'fs';
const b = await chromium.connectOverCDP('http://127.0.0.1:9333');
const p = b.contexts()[0].pages()[0];
const bodies = [];
p.on('response', async r => { if (/cirrus\.tiendanube\.com\/v1\/categor/.test(r.url()) && r.request().method() === 'GET') { try { bodies.push({ u: r.url(), j: await r.json() }); } catch {} } });
await p.goto('https://headglitch.lojavirtualnuvem.com.br/admin/categories', { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(9000);
fs.writeFileSync('../audit/categorias-admin.json', JSON.stringify(bodies, null, 1));
console.log(bodies.map(x => x.u.slice(0, 90) + ' → ' + JSON.stringify(x.j).length + ' bytes').join('\n'));
process.exit(0);
