// Lighthouse na loja publicada: 3 páginas × celular/desktop × N rodadas (mediana). Uso: RODADAS=3 ROTULO=antes node lighthouse.mjs
import { execFileSync } from 'child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
const PAG = { home: '/', categoria: '/mousepad/', produto: '/produtos/mouse-pad-gamer-grande-big-linux-1-90x40-80x40-60x40-70x30-e-45x40/' };
const N = +(process.env.RODADAS || 3), ROT = process.env.ROTULO || 'medicao';
mkdirSync('./saida/lighthouse', { recursive: true });
const med = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const out = [];
for (const perfil of (process.env.PERFIS || 'mobile,desktop').split(',')) for (const [nome, u] of Object.entries(PAG)) {
  const rs = [];
  for (let i = 0; i < N; i++) {
    const arq = `./saida/lighthouse/${ROT}-${perfil}-${nome}-${i}.json`;
    const args = ['lighthouse', 'https://headglitch.com.br' + u, '--quiet', '--output=json', `--output-path=${arq}`, '--chrome-flags=--headless=new --no-sandbox', '--only-categories=performance,accessibility,best-practices,seo'];
    if (perfil === 'desktop') args.push('--preset=desktop');
    try { execFileSync('npx', args, { stdio: 'ignore', timeout: 240000, env: process.env }); } catch (e) { console.log('falhou', perfil, nome, i); continue; }
    const j = JSON.parse(readFileSync(arq, 'utf8')); const a = j.audits;
    const m = j.audits.metrics.details.items[0];
    rs.push({ obsFcp: m.observedFirstContentfulPaint, perf: j.categories.performance.score * 100, a11y: j.categories.accessibility.score * 100, bp: j.categories['best-practices'].score * 100, seo: j.categories.seo.score * 100, lcp: a['largest-contentful-paint'].numericValue, cls: a['cumulative-layout-shift'].numericValue, tbt: a['total-blocking-time'].numericValue, fcp: a['first-contentful-paint'].numericValue, si: a['speed-index'].numericValue, kb: a['total-byte-weight'].numericValue / 1024, req: (a['network-requests'].details?.items || []).length });
  }
  if (!rs.length) continue;
  const r = { perfil, pagina: nome, rodadas: rs.length }; for (const k of Object.keys(rs[0])) r[k] = +med(rs.map(x => x[k])).toFixed(k === 'cls' ? 3 : 0);
  // o Lighthouse local tem rodadas "lentas" (1ª pintura presa em ~1,3 s, depois do load): separa os dois modos
  const rapidas = rs.filter(x => x.obsFcp < 800);
  r.rapidas = rapidas.length; if (rapidas.length) { r.lcpRapidas = Math.round(med(rapidas.map(x => x.lcp))); r.perfRapidas = Math.round(med(rapidas.map(x => x.perf))); }
  out.push(r); console.log(JSON.stringify(r));
}
writeFileSync(`./saida/lighthouse-${ROT}.json`, JSON.stringify(out, null, 1));
