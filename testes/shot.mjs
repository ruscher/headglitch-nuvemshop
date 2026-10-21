// Uso: node shot.mjs <saida> <largura> <tema:auto|light|dark> <url> [acao]
import { chromium } from 'playwright';
import { preparar, chrome } from './lib.mjs';
const [, , out, w, tema, url, acao] = process.argv;
const b = await chromium.launch({ executablePath: chrome });
const mobile = +w < 768;
const c = await b.newContext({ viewport: { width: +w, height: mobile ? 844 : 900 }, isMobile: mobile, hasTouch: mobile, userAgent: mobile ? 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Mobile Safari/537.36' : 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36', colorScheme: tema === 'dark' ? 'dark' : 'light' });
await preparar(c, { novo: process.env.NOVO !== '0', tema: tema === 'auto' ? null : tema });
const p = await c.newPage();
const erros = []; p.on('console', m => m.type() === 'error' && !/ERR_FAILED/.test(m.text()) && erros.push(m.text().slice(0, 140))); p.on('pageerror', e => erros.push('JS: ' + e.message.slice(0, 140)));
await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(() => {});
await p.waitForTimeout(800);
if (acao === 'mega') { await p.locator('.js-nav-desktop-list > .nav-main-item > a').filter({ hasText: /Produtos/ }).first().hover(); await p.waitForTimeout(900); }
if (acao === 'menu') { await p.locator('[data-target="#nav-hamburger"]').first().click(); await p.waitForTimeout(700); const b2 = p.locator('#nav-hamburger .nav-list > .item-with-subitems > button').filter({ hasText: /Produtos/ }).first(); await b2.click(); await p.waitForTimeout(800); }
if (acao === 'menuraiz') { await p.locator('[data-target="#nav-hamburger"]').first().click(); await p.waitForTimeout(900); }
if (acao === 'tema') { await p.locator('[data-hg-theme-btn]').click(); await p.waitForTimeout(500); }
if (process.env.ACEITAR === '1') { const e = p.locator('.js-notification-cookie-private').getByText('Entendi'); if (await e.isVisible().catch(() => false)) { await e.click(); await p.waitForTimeout(400); } }
if (acao && acao.startsWith('scroll')) { await p.evaluate(y => window.scrollTo(0, y), +acao.slice(6)); await p.waitForTimeout(700); }
if (acao === 'hovercard') { await p.evaluate(() => window.scrollTo(0, 420)); await p.waitForTimeout(500); await p.locator('.product-item').nth(1).hover(); await p.waitForTimeout(800); }
await p.screenshot({ path: out });
console.log(out, 'erros:', erros.length, erros.slice(0, 4).join(' | '));
await b.close();
