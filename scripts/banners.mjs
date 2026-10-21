// Gera banners/ a partir de componentes/campanha-biglinux.html + estilos/headglitch.css (precisa de playwright).
// Renderiza a campanha BigLinux (mesmo HTML/CSS do site) como imagens finais
import { chromium } from 'playwright';
import fs from 'fs';
const R = '/home/ruscher/Documentos/Git/headglitch-nuvemshop';
const css = fs.readFileSync(`${R}/estilos/headglitch.css`, 'utf8');
const html = fs.readFileSync(`${R}/componentes/campanha-biglinux.html`, 'utf8');
const page = (extra) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap">
<style>${css}
html,body{margin:0;background:#0E0E12;font-family:'Inter',sans-serif}
.hg-campaign{border-radius:0;min-height:100vh;display:flex;align-items:center}
.hg-campaign__inner{width:100%;box-sizing:border-box}
${extra}</style></head><body>${html}</body></html>`;
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome' });
const alvos = [
  { nome: 'biglinux-campanha-desktop', w: 1920, h: 720, extra: '.hg-campaign__inner{padding:48px 120px;gap:72px}.hg-campaign__title{font-size:68px}.hg-tile{aspect-ratio:4/3}.hg-tile img{object-fit:contain;background:#fff}.hg-campaign__grid{gap:18px}' },
  { nome: 'biglinux-campanha-celular', w: 1080, h: 1350, extra: '.hg-campaign__inner{grid-template-columns:1fr;padding:56px 72px;gap:40px}.hg-campaign__title{font-size:84px}.hg-campaign__lead{font-size:30px}.hg-campaign__facts li{font-size:26px;padding:14px 24px}.hg-btn{font-size:28px;min-height:84px;padding:0 44px}.hg-eyebrow{font-size:40px}.hg-tile span{font-size:20px;padding:6px 14px}.hg-campaign__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.hg-tile{aspect-ratio:4/3}.hg-tile img{object-fit:contain;background:#fff}' },
  { nome: 'biglinux-campanha-quadrado', w: 1080, h: 1080, extra: '.hg-campaign__inner{grid-template-columns:1fr 1fr;padding:64px;gap:40px}.hg-campaign__title{font-size:64px}.hg-campaign__lead{font-size:22px}.hg-campaign__facts li{font-size:19px}.hg-btn{font-size:22px;min-height:66px}.hg-tile{aspect-ratio:4/5}.hg-campaign__grid{gap:12px}' },
];
for (const a of alvos) {
  const p = await b.newPage({ viewport: { width: a.w, height: a.h }, deviceScaleFactor: 1 });
  await p.setContent(page(a.extra), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${R}/banners/${a.nome}.png` });
  await p.close();
}
await b.close();
