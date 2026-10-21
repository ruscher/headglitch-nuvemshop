// Regressão na prévia: larguras × páginas × aparência. Mede rolagem horizontal, erros de JS, imagens quebradas, tema aplicado.
import { chromium } from 'playwright';
import { preparar, chrome } from './lib.mjs';
import { writeFileSync } from 'fs';
const PAGINAS = {
  home: '/', categoria: '/mousepad/', vazia: '/cores/azul/', produto: '/produtos/mouse-pad-gamer-grande-big-linux-1-90x40-80x40-60x40-70x30-e-45x40/',
  busca: '/search/?q=naruto', carrinho: '/comprar/', pagina: '/quem-somos/', contato: '/contato/', p404: '/nao-existe-hg/', login: '/account/login/'
};
const LARG = (process.env.LARG || '320,375,430,768,1024,1366,1920').split(',').map(Number);
const TEMAS = (process.env.TEMAS || 'light').split(',');
const UA_D = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36';
const UA_M = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Mobile Safari/537.36';
const b = await chromium.launch({ executablePath: chrome });
const res = [];
async function um(w, tema, nome) {
  const mobile = w < 768;
  const c = await b.newContext({ viewport: { width: w, height: mobile ? 844 : 900 }, isMobile: mobile, hasTouch: mobile, userAgent: mobile ? UA_M : UA_D, colorScheme: tema === 'dark' || tema === 'auto-dark' ? 'dark' : 'light' });
  await preparar(c, { tema: tema.startsWith('auto') ? null : tema });
  const p = await c.newPage();
  const erros = [];
  p.on('pageerror', e => erros.push('JS ' + e.message.slice(0, 120)));
  p.on('console', m => { if (m.type() === 'error' && !/ERR_FAILED/.test(m.text())) erros.push(m.text().slice(0, 120)); });
  p.on('response', r => { const u = r.url(); if (r.status() >= 400 && /headglitch|mitiendanube|nuvemshop/.test(u) && !/nao-existe-hg/.test(u)) erros.push(r.status() + ' ' + u.slice(0, 100)); });
  await p.goto('https://headglitch.com.br' + PAGINAS[nome], { waitUntil: 'networkidle', timeout: 60000 }).catch(e => erros.push('goto ' + e.message.slice(0, 60)));
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(600);
  const m = await p.evaluate(() => {
    const se = document.scrollingElement;
    const largos = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > innerWidth + 1 && r.width > 0 && getComputedStyle(e).position !== 'fixed' && !e.closest('.modal, .js-modal, [class*="swiper"], .hg-chips, .nav-categories-mobile, .js-nav-desktop-list, .desktop-dropdown, .nav-desktop, .hg-theme__pop'); }).slice(0, 3).map(e => e.tagName + '.' + String(e.className).slice(0, 40));
    const quebradas = [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.src && !i.src.startsWith('data:') && i.offsetParent).map(i => i.src.slice(-50));
    return { overflow: se.scrollWidth - innerWidth, largos, quebradas: quebradas.slice(0, 3), tema: document.documentElement.getAttribute('data-hg-theme') || 'auto', bg: getComputedStyle(document.body).backgroundColor, nucleo: !!window.hgNucleo, mega: !!document.querySelector('.hg-mega'), mnav: !!document.querySelector('.hg-mnav') };
  });
  res.push({ w, tema, nome, ...m, erros: [...new Set(erros)].slice(0, 4) });
  console.log(w, tema, nome, 'overflow', m.overflow, m.largos.join(','), 'imgs', m.quebradas.length, 'bg', m.bg, 'erros', erros.length, [...new Set(erros)].slice(0, 2).join(' | '));
  await c.close();
}
const fila = [];
for (const w of LARG) for (const t of TEMAS) for (const n of (process.env.PAGS || Object.keys(PAGINAS).join(',')).split(',')) fila.push([w, t, n]);
const N = 3;
await Promise.all(Array.from({ length: N }, async () => { while (fila.length) { const [w, t, n] = fila.shift(); try { await um(w, t, n); } catch (e) { console.log('FALHA', w, t, n, e.message.slice(0, 80)); } } }));
writeFileSync(process.env.SAIDA || './saida/regressao.json', JSON.stringify(res, null, 1));
await b.close();
console.log('FIM', res.length);
