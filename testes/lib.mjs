// Prévia local: aplica o CSS/núcleo do repositório sobre a loja publicada, sem publicar nada.
import { readFileSync, mkdirSync } from 'fs';
const R = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const settings = () => JSON.parse(readFileSync(`${R}/tema/config/settings_data.json`, 'utf8')).settings;
mkdirSync(new URL('./saida/', import.meta.url), { recursive: true });
const tpl = (n) => JSON.parse(readFileSync(`${R}/tema/templates/pages/${n}`, 'utf8'));
export async function preparar(context, { novo = true, tema = null, igual = false } = {}) {
  if (tema) await context.addInitScript(t => { try { localStorage.setItem('hg-theme', t); } catch (e) {} }, tema);
  // Testes não disparam eventos de marketing (não poluem as métricas da loja)
  await context.route(/(facebook\.(com|net)|analytics\.tiktok\.com|google-analytics\.com|googletagmanager\.com\/gtag|doubleclick\.net|clarity\.ms|hotjar)/, r => r.abort());
  if (!novo && !igual) return;
  const css = settings().css_code;
  const nucleo = tpl('home.json').sections.hg_core.blocks.hg_core_code.settings.code;
  const home = tpl('home.json').sections;
  const heroCss = (home.hero.blocks.hero_stage.settings.code.match(/^<style>[\s\S]*?<\/style>/) || [''])[0];
  const campCss = (home.campaign.blocks.campaign_code.settings.code.match(/^<style>[\s\S]*?<\/style>/) || [''])[0];
  await context.route(/^https:\/\/headglitch\.com\.br\/(?!.*\.(js|css|png|jpe?g|webp|svg|woff2?|json)(\?|$)).*/, async (route) => {
    const req = route.request();
    if (req.resourceType() !== 'document') return route.continue();
    const resp = await route.fetch();
    let html = await resp.text();
    if (!novo) return route.fulfill({ response: resp, body: html, headers: { ...resp.headers(), 'content-type': 'text/html; charset=utf-8' } });
    // product_hover desligado: a plataforma deixa de gerar a 2ª foto (aqui, simulado)
    html = html.replace(/<img\s[^>]*product-item-image-secondary[^>]*>/g, '').replace(/js-product-item-private-with-secondary-images/g, '');
    html = html.replace(/(<style id="custom-theme-css">)[\s\S]*?(<\/style>)/, (_, a, b) => a + css + b);
    const fim = /template-(category|search)\b/.test(html.slice(0, html.indexOf('<main')));
    const bloco = `<div class="hg-preview-core">${nucleo}${heroCss}${campCss}</div>`;
    if (fim) html = html.replace('</main>', bloco + '</main>');
    else html = html.replace(/(<main id="MainContent"[^>]*>)/, `$1${bloco}`);
    route.fulfill({ response: resp, body: html, headers: { ...resp.headers(), 'content-type': 'text/html; charset=utf-8' } });
  });
}
// Chromium do Playwright; CHROME aponta outro executável se preciso
export const chrome = process.env.CHROME || undefined;
