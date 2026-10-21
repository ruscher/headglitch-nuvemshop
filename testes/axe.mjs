// Auditoria de acessibilidade (axe-core, WCAG 2.0/2.1/2.2 A e AA) antes × depois, claro e escuro.
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'fs';
import { preparar, chrome } from './lib.mjs';
const AXE = readFileSync(new URL('./node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const PAG = { home: '/', categoria: '/mousepad/', produto: '/produtos/mouse-pad-gamer-grande-big-linux-1-90x40-80x40-60x40-70x30-e-45x40/' };
const b = await chromium.launch({ executablePath: chrome });
const res = [];
for (const [versao, novo, tema] of [['antes', false, 'light'], ['depois', true, 'light'], ['depois', true, 'dark']]) for (const [pag, u] of Object.entries(PAG)) {
  const c = await b.newContext({ viewport: { width: 1366, height: 900 }, colorScheme: tema, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36' });
  await preparar(c, { novo, igual: !novo, tema: novo ? tema : null });
  const p = await c.newPage();
  await p.goto('https://headglitch.com.br' + u, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
  await p.waitForTimeout(1500);
  await p.addScriptTag({ content: AXE });
  const r = await p.evaluate(async () => {
    const out = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }, resultTypes: ['violations'] });
    return out.violations.map(v => ({ id: v.id, impacto: v.impact, n: v.nodes.length, ex: v.nodes.slice(0, 3).map(n => n.target.join(' ').slice(0, 90)) }));
  });
  res.push({ versao, tema, pag, violacoes: r });
  console.log(versao, tema, pag, '→', r.map(v => `${v.id}(${v.impacto},${v.n})`).join(' ') || 'nenhuma');
  await c.close();
}
writeFileSync('./saida/axe.json', JSON.stringify(res, null, 1));
await b.close();
