// Avalia uma expressão JS numa página da prévia. Uso: node inspecionar.mjs <url> <largura> "<expressão>"
import { chromium } from 'playwright';
import { preparar, chrome } from './lib.mjs';
const [, , url, w, js] = process.argv;
const b = await chromium.launch({ executablePath: chrome });
const c = await b.newContext({ viewport: { width: +w || 1366, height: 900 }, isMobile: +w < 768, hasTouch: +w < 768 });
await preparar(c, { novo: process.env.NOVO !== '0', tema: process.env.TEMA || null });
const p = await c.newPage();
await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
console.log(JSON.stringify(await p.evaluate(js), null, 1));
await b.close();
