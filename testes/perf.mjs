// Comparativo antes × depois com a mesma rota de prévia (o documento passa pelo Playwright nos dois casos).
import { chromium } from 'playwright';
import { preparar, chrome } from './lib.mjs';
import { writeFileSync } from 'fs';
const UA_D = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36';
const UA_M = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Mobile Safari/537.36';
const PAG = { home: '/', categoria: '/mousepad/', produto: '/produtos/mouse-pad-gamer-grande-big-linux-1-90x40-80x40-60x40-70x30-e-45x40/' };
const RUNS = +(process.env.RUNS || 3);
const b = await chromium.launch({ executablePath: chrome });
async function medir(novo, perfil, pag) {
  const mob = perfil === 'celular';
  const c = await b.newContext({ viewport: mob ? { width: 412, height: 823 } : { width: 1366, height: 900 }, isMobile: mob, hasTouch: mob, userAgent: mob ? UA_M : UA_D });
  await preparar(c, { novo, igual: !novo });
  const p = await c.newPage();
  await p.addInitScript(() => {
    window.__m = { lcp: 0, cls: 0, lt: [] };
    new PerformanceObserver(l => l.getEntries().forEach(e => { window.__m.lcp = e.startTime; })).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__m.cls += e.value; })).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver(l => l.getEntries().forEach(e => window.__m.lt.push([e.startTime, e.duration]))).observe({ type: 'longtask', buffered: true });
  });
  const cdp = await c.newCDPSession(p);
  await cdp.send('Network.enable');
  if (mob) { await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8 }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 }); }
  let bytes = { js: 0, css: 0, img: 0, doc: 0, outros: 0 }, req = 0;
  p.on('response', async r => { req++; const t = r.request().resourceType(); const len = +(r.headers()['content-length'] || 0); const k = t === 'script' ? 'js' : t === 'stylesheet' ? 'css' : t === 'image' ? 'img' : t === 'document' ? 'doc' : 'outros'; bytes[k] += len; });
  await p.goto('https://headglitch.com.br' + PAG[pag], { waitUntil: 'load', timeout: 180000 });
  await p.waitForTimeout(mob ? 7000 : 4000);
  const m = await p.evaluate(() => { const fcp = (performance.getEntriesByName('first-contentful-paint')[0] || {}).startTime || 0; const tbt = window.__m.lt.filter(([s]) => s > fcp).reduce((a, [, d]) => a + Math.max(0, d - 50), 0); const html = document.documentElement.outerHTML.length; return { lcp: Math.round(window.__m.lcp), cls: +window.__m.cls.toFixed(3), tbt: Math.round(tbt), fcp: Math.round(fcp), htmlKB: Math.round(html / 1024) }; });
  await c.close();
  return { ...m, req, jsKB: Math.round(bytes.js / 1024), cssKB: Math.round(bytes.css / 1024) };
}
const med = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const out = [];
for (const perfil of ['celular', 'desktop']) for (const pag of Object.keys(PAG)) for (const novo of [false, true]) {
  const rs = []; for (let i = 0; i < RUNS; i++) rs.push(await medir(novo, perfil, pag));
  const r = { perfil, pag, versao: novo ? 'depois' : 'antes', lcp: med(rs.map(x => x.lcp)), fcp: med(rs.map(x => x.fcp)), cls: med(rs.map(x => x.cls)), tbt: med(rs.map(x => x.tbt)), req: med(rs.map(x => x.req)), htmlKB: rs[0].htmlKB, jsKB: med(rs.map(x => x.jsKB)), cssKB: med(rs.map(x => x.cssKB)) };
  out.push(r); console.log(JSON.stringify(r));
}
writeFileSync('./saida/perf.json', JSON.stringify(out, null, 1));
await b.close();
