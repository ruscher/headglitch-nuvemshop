// Testes funcionais na prévia (sem publicar). Cada verificação imprime OK/FALHA.
import { chromium } from 'playwright';
import { preparar, chrome } from './lib.mjs';
const UA_D = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36';
const UA_M = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Mobile Safari/537.36';
const b = await chromium.launch({ executablePath: chrome });
let falhas = 0;
const ok = (cond, msg, extra = '') => { console.log(cond ? 'OK   ' : 'FALHA', msg, extra); if (!cond) falhas++; };
const go = (p, u) => p.goto('https://headglitch.com.br' + u, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});

// 1. Aparência no desktop: Automático segue o sistema, Escuro persiste, volta ao Automático
{
  const c = await b.newContext({ viewport: { width: 1366, height: 900 }, userAgent: UA_D, colorScheme: 'dark' });
  await preparar(c);
  const p = await c.newPage();
  await go(p, '/');
  const bg = () => p.evaluate(() => getComputedStyle(document.body).backgroundColor);
  ok(await bg() === 'rgb(12, 12, 17)', 'Automático + sistema escuro → fundo escuro', await bg());
  await p.emulateMedia({ colorScheme: 'light' }); await p.waitForTimeout(300);
  ok(await bg() === 'rgb(255, 255, 255)', 'Automático acompanha mudança do sistema para claro', await bg());
  const btn = p.locator('[data-hg-theme-btn]');
  ok(await btn.getAttribute('aria-expanded') === 'false', 'botão de aparência com aria-expanded');
  await btn.click(); await p.waitForTimeout(300);
  ok(await p.locator('#hg-theme-pop').isVisible(), 'popover abre no clique');
  await p.keyboard.press('Escape'); await p.waitForTimeout(200);
  ok(!(await p.locator('#hg-theme-pop').isVisible()), 'Esc fecha o popover');
  ok(await p.evaluate(() => document.activeElement && document.activeElement.hasAttribute('data-hg-theme-btn')), 'foco volta ao botão após Esc');
  await btn.click(); await p.locator('#hg-theme-pop label', { hasText: 'Escuro' }).click(); await p.waitForTimeout(400);
  ok(await p.evaluate(() => document.documentElement.dataset.hgTheme) === 'dark', 'Escuro aplica data-hg-theme=dark');
  ok(await bg() === 'rgb(12, 12, 17)', 'Escuro com sistema claro → fundo escuro', await bg());
  await go(p, '/mousepad/');
  ok(await p.evaluate(() => document.documentElement.dataset.hgTheme) === 'dark' && await bg() === 'rgb(12, 12, 17)', 'Escuro persiste em outra página (localStorage)');
  ok(await p.evaluate(() => document.querySelector('input[name="hg-theme-d"][value="dark"]').checked), 'opção Escuro marcada após recarregar');
  await btn.click(); await p.locator('#hg-theme-pop label', { hasText: 'Automático' }).click(); await p.waitForTimeout(300);
  ok(await p.evaluate(() => !document.documentElement.hasAttribute('data-hg-theme') && localStorage.getItem('hg-theme') === null), 'Automático remove atributo e preferência salva');
  await btn.click(); await p.waitForTimeout(200);
  await p.mouse.click(30, 600); await p.waitForTimeout(200);
  ok(!(await p.locator('#hg-theme-pop').isVisible()), 'clique fora fecha o popover');

  // 2. Mega menu: teclado, Esc, links
  const link = p.locator('.hg-has-mega > a');
  await link.focus(); await p.waitForTimeout(400);
  const visivel = () => p.evaluate(() => getComputedStyle(document.querySelector('.hg-has-mega .desktop-dropdown')).visibility);
  ok(await visivel() === 'visible', 'mega menu abre com foco do teclado');
  ok(await link.getAttribute('aria-expanded') === 'true', 'aria-expanded=true ao abrir');
  await p.keyboard.press('ArrowDown'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !!document.activeElement.closest('.hg-mega')), 'Seta para baixo leva o foco para dentro do painel');
  await p.keyboard.press('Escape'); await p.waitForTimeout(400);
  ok(await visivel() === 'hidden', 'Esc fecha o mega menu', await visivel());
  ok(await p.evaluate(() => document.activeElement === document.querySelector('.hg-has-mega > a')), 'foco volta para "Produtos"');
  const hrefs = await p.evaluate(() => [...new Set([...document.querySelectorAll('.hg-mega a, .hg-mnav a, .hg-universos a, .hg-hero a, .hg-manifesto a')].map(a => a.getAttribute('href')).filter(h => h && !h.startsWith('#')))]);

  const ruins = [];
  for (const h of hrefs) { const r = await p.request.get('https://headglitch.com.br' + h, { maxRedirects: 0 }).catch(() => null); if (!r || r.status() !== 200) ruins.push(h + ' ' + (r && r.status())); }
  ok(ruins.length === 0, `todos os ${hrefs.length} links do menu, hero, universos e manifesto respondem 200`, ruins.join(', '));
  await link.hover(); await p.waitForTimeout(500);
  await p.locator('.hg-mega a', { hasText: 'Naruto' }).click(); await p.waitForLoadState('domcontentloaded');
  ok(/\/mousepad\/naruto\/$/.test(p.url()), 'clique em link do mega menu navega', p.url());

  // 3. Home (universos) e busca
  await go(p, '/');
  ok(await p.locator('#universos .hg-uni').count() === 4, 'seção Universos com 4 universos');
  ok(await p.locator('.hg-hero__slogan').isVisible() && await p.locator('h1.hg-hero__title').count() === 1, 'hero com slogan e um único h1');
  const busca = p.locator('header input.search-input').first();
  await busca.click(); await busca.pressSequentially('naruto', { delay: 80 }); await p.waitForTimeout(3000);
  ok(await p.locator('.js-search-form-suggestions a, .search-suggestions a').count() > 0, 'busca mostra sugestões');
  await busca.press('Enter'); await p.waitForLoadState('networkidle').catch(() => {});
  ok(/search/.test(p.url()) && await p.locator('.product-item').count() > 0, 'busca retorna produtos', p.url());

  // 4. Filtro na categoria
  await go(p, '/mousepad/');
  const n0 = await p.locator('.product-item').count();
  const filtro = p.locator('label.js-filter-checkbox:visible').filter({ hasText: /120.40/ }).first();
  if (await filtro.count()) { await filtro.click(); await p.waitForTimeout(3000); ok(/120/.test(decodeURIComponent(p.url())) || await p.locator('.product-item').count() !== n0, 'filtro de tamanho aplica', p.url()); }
  else ok(false, 'filtro de tamanho encontrado');

  // 4b. Variações pelo teclado na página de produto
  await go(p, '/produtos/mouse-pad-gamer-grande-big-linux-1-90x40-80x40-60x40-70x30-e-45x40/');
  const varTeclado = p.locator('.js-product-form .js-variant-button:not(.btn-variant-no-stock)').nth(1);
  ok(await varTeclado.getAttribute('role') === 'button' && await varTeclado.getAttribute('tabindex') === '0', 'variações são botões focáveis');
  await varTeclado.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(800);
  ok(await varTeclado.evaluate(e => e.classList.contains('selected')) && await varTeclado.getAttribute('aria-pressed') === 'true', 'Enter seleciona a variação e atualiza aria-pressed');

  // 5. Quickshop: variação + adicionar ao carrinho
  await go(p, '/mousepad/big-linux/');
  const qs = p.locator('.product-item .js-quickshop-modal-open').first();
  ok(await qs.getAttribute('tabindex') === '0' && await qs.getAttribute('role') === 'button', '"Comprar" com variação é focável (role=button)');
  await qs.focus(); await p.keyboard.press('Enter'); await p.waitForTimeout(2500);
  const modal = p.locator('#quickshop-modal');
  ok(await modal.isVisible(), 'Enter no "Comprar" abre a compra rápida');
  const variantes = modal.locator('.btn-variant');
  if (await variantes.count() > 1) { await variantes.nth(1).click(); await p.waitForTimeout(500); ok(await variantes.nth(1).evaluate(e => e.classList.contains('selected')), 'variação selecionada na compra rápida'); }
  await modal.locator('.js-addtocart:not(.js-addtocart-placeholder)').first().click(); await p.waitForTimeout(3500);
  const qtd = await p.evaluate(() => document.querySelector('.js-cart-widget-amount').textContent.trim());
  ok(+qtd >= 1, 'produto adicionado pela compra rápida', 'itens: ' + qtd);
  await c.close();
}

// 6. Celular: menu, painel Produtos, acordeão, aparência, fechar
{
  const c = await b.newContext({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, userAgent: UA_M, colorScheme: 'light' });
  await preparar(c);
  const p = await c.newPage();
  await go(p, '/');
  ok(await p.locator('.hg-theme').isHidden(), 'seletor do cabeçalho oculto no celular (fica no menu)');
  await p.locator('[data-target="#nav-hamburger"]').first().tap(); await p.waitForTimeout(700);
  ok(await p.locator('#nav-hamburger').isVisible(), 'menu lateral abre');
  await p.locator('#nav-hamburger .nav-list > .item-with-subitems > button', { hasText: 'Produtos' }).tap(); await p.waitForTimeout(700);
  ok(await p.locator('.hg-mnav').isVisible(), 'painel Produtos abre com conteúdo novo');
  await p.evaluate(() => document.querySelectorAll('.hg-mnav details').forEach(d => d.open = true));
const alvo = await p.evaluate(() => Math.min(...[...document.querySelectorAll('.hg-mnav a, .hg-mnav summary')].filter(e => e.offsetParent).map(e => e.getBoundingClientRect().height)));
await p.evaluate(() => document.querySelectorAll('.hg-mnav details').forEach(d => d.open = false));
  ok(alvo >= 40, 'alvos de toque com pelo menos 40 px', alvo + 'px');
  await p.locator('.hg-mnav__acc summary', { hasText: 'universo' }).tap(); await p.waitForTimeout(300);
  ok(await p.locator('.hg-mnav__acc').first().evaluate(d => d.open), 'acordeão "Mouse pads por universo" abre');
  await p.locator('.modal-back:visible').first().tap().catch(e => console.log('voltar:', e.message.slice(0, 60))); await p.waitForTimeout(600);
  await p.locator('.hg-mnav__appearance label', { hasText: 'Escuro' }).tap(); await p.waitForTimeout(400);
  ok(await p.evaluate(() => document.documentElement.dataset.hgTheme === 'dark' && localStorage.getItem('hg-theme') === 'dark'), 'aparência Escuro pelo menu do celular');
  await p.locator('#nav-hamburger .js-modal-close-private').first().tap(); await p.waitForTimeout(700);
  ok(!(await p.locator('#nav-hamburger').evaluate(e => e.classList.contains('modal-show') || e.classList.contains('modal-visible'))), 'menu lateral fecha');
  const chips = await p.evaluate(() => [...document.querySelectorAll('.hg-chips a')].map(a => a.textContent));
  ok(chips.length >= 8, 'atalhos de categoria no celular', chips.join(' · '));

  // 7. Barra de compra fixa no produto (celular)
  await go(p, '/produtos/mouse-pad-gamer-grande-big-linux-1-90x40-80x40-60x40-70x30-e-45x40/');
  ok(await p.locator('.hg-buybar').isHidden(), 'barra de compra oculta enquanto o botão real está visível ou abaixo');
  await p.evaluate(() => { const b = document.querySelector('.js-product-form [data-store="product-buy-button"]'); scrollTo(0, b.getBoundingClientRect().bottom + scrollY + 400); });
  await p.waitForTimeout(600);
  ok(await p.locator('.hg-buybar').isVisible(), 'barra de compra aparece depois que o botão sai da tela');
  const aviso = p.locator('.js-notification-cookie-private').getByText('Entendi');
  ok(await aviso.isVisible().catch(() => false), 'aviso de cookies (LGPD) fica acima da barra de compra');
  if (await aviso.isVisible().catch(() => false)) { await aviso.tap(); await p.waitForTimeout(500); }
  const q0 = +(await p.evaluate(() => document.querySelector('.js-cart-widget-amount').textContent.trim() || 0));
  await p.locator('.hg-buybar__btn').tap(); await p.waitForTimeout(3500);
  const q1 = +(await p.evaluate(() => document.querySelector('.js-cart-widget-amount').textContent.trim() || 0));
  ok(q1 > q0, 'barra de compra adiciona ao carrinho pelo botão real', `${q0} → ${q1}`);
  await c.close();
}
console.log(falhas ? `\n${falhas} FALHA(S)` : '\nTODOS OK');
await b.close();
