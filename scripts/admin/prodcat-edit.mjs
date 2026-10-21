// A pedido do dono da loja: ajusta categorias de um produto pelo painel.
// Uso: node prodcat-edit.mjs <idProduto> "+CAMINHO/A" "-CAMINHO/B" ...   (caminho como aparece no painel, ex. PARCEIROS/BigCommunity)
import { chromium } from 'playwright';
const [, , id, ...ops] = process.argv;
const b = await chromium.connectOverCDP('http://127.0.0.1:9333');
const p = b.contexts()[0].pages()[0];
await p.goto(`https://headglitch.lojavirtualnuvem.com.br/admin/products/${id}`, { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(8000);
const chips = async () => p.evaluate(() => { const ed = [...document.querySelectorAll('button')].find(e => /^(Editar|Adicionar)$/.test(e.textContent.trim()) && /^Categorias/.test(((e.parentElement || {}).parentElement || {}).innerText || '')); let c = ed; for (let i = 0; i < 4; i++) c = c.parentElement; return c.innerText.split('\n').filter(l => l.trim() && !['Categorias', 'Editar', 'Adicionar', 'Para facilitar a busca dos clientes, organize seus produtos.'].includes(l.trim())); });
console.log('antes:', JSON.stringify(await chips()));
await p.evaluate(() => { const ed = [...document.querySelectorAll('button')].find(e => /^(Editar|Adicionar)$/.test(e.textContent.trim()) && /^Categorias/.test(((e.parentElement || {}).parentElement || {}).innerText || '')); ed.setAttribute('data-hg-cat', '1'); ed.scrollIntoView({ block: 'center' }); });
await p.locator('[data-hg-cat="1"]').click();
await p.waitForTimeout(2500);
for (const op of ops) {
  const marcar = op[0] === '+'; const caminho = op.slice(1);
  const busca = p.getByPlaceholder('Buscar categoria');
  await busca.fill(caminho.split('/').pop()); await p.waitForTimeout(1500);
  const r = await p.evaluate(([caminho]) => {
    const rows = [...document.querySelectorAll('label, li, div')].filter(e => e.querySelector('input[type=checkbox]') && e.innerText.replace(/\s+/g, '').toUpperCase() === caminho.replace(/\s+/g, '').toUpperCase());
    if (!rows.length) return { erro: 'linha não encontrada', vistos: [...document.querySelectorAll('input[type=checkbox]')].filter(i => i.offsetParent).map(i => i.closest('label, li, div').innerText.trim()).slice(0, 8) };
    const row = rows[rows.length - 1]; const cb = row.querySelector('input[type=checkbox]');
    row.setAttribute('data-hg-row', '1'); return { marcado: cb.checked };
  }, [caminho]);
  if (r.erro) { console.log(op, r); continue; }
  if (r.marcado !== marcar) { await p.locator('[data-hg-row="1"]').first().click(); await p.waitForTimeout(600); }
  const depois = await p.evaluate(() => { const row = document.querySelector('[data-hg-row="1"]'); const v = row.querySelector('input[type=checkbox]').checked; row.removeAttribute('data-hg-row'); return v; });
  console.log(op, '→', depois ? 'marcado' : 'desmarcado');
}
// fecha o painel pela seta de voltar
await p.keyboard.press('Escape'); await p.waitForTimeout(800);
const voltar = p.locator('[role=dialog] button, aside button').first();
if (await p.getByPlaceholder('Buscar categoria').isVisible().catch(() => false)) await voltar.click().catch(() => {});
await p.waitForTimeout(1200);
console.log('no produto (não salvo):', JSON.stringify(await chips()));
const salvar = p.getByRole('button', { name: /^Salvar/ }).first();
console.log('Salvar habilitado:', await salvar.isEnabled().catch(() => 'não achei'));
if (process.env.SALVAR === '1') { await salvar.click(); await p.waitForTimeout(5000); await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(8000); console.log('salvo, após recarregar:', JSON.stringify(await chips())); }
process.exit(0);
