// Prévia local: aplica o CSS/núcleo do repositório sobre a loja publicada, sem publicar nada.
import { readFileSync, mkdirSync } from 'fs';
const R = new URL('..', import.meta.url).pathname.replace(/\/$/, '');
const settings = () => JSON.parse(readFileSync(`${R}/tema/config/settings_data.json`, 'utf8')).settings;
mkdirSync(new URL('./saida/', import.meta.url), { recursive: true });
const tpl = (n) => JSON.parse(readFileSync(`${R}/tema/templates/pages/${n}`, 'utf8'));
export async function preparar(context, { novo = process.env.NOVO !== '0', tema = null, igual = false } = {}) {
  if (tema) await context.addInitScript(t => { try { localStorage.setItem('hg-theme', t); } catch (e) {} }, tema);
  // Testes não disparam eventos de marketing (não poluem as métricas da loja)
  await context.route(/(facebook\.(com|net)|analytics\.tiktok\.com|google-analytics\.com|googletagmanager\.com\/gtag|doubleclick\.net|clarity\.ms|hotjar)/, r => r.abort());
  if (!novo && !igual) return;
  const css = settings().css_code;
  const nucleo = tpl('home.json').sections.hg_core.blocks.hg_core_code.settings.code;
  const home = tpl('home.json').sections;
  await context.route(/^https:\/\/headglitch\.com\.br\/(?!.*\.(js|css|png|jpe?g|webp|svg|woff2?|json)(\?|$)).*/, async (route) => {
    const req = route.request();
    if (req.resourceType() !== 'document') return route.continue();
    const resp = await route.fetch();
    let html = await resp.text();
    if (!novo) return route.fulfill({ response: resp, body: html, headers: { ...resp.headers(), 'content-type': 'text/html; charset=utf-8' } });
    // product_hover desligado: a plataforma deixa de gerar a 2ª foto (aqui, simulado)
    html = html.replace(/<img\s[^>]*product-item-image-secondary[^>]*>/g, '').replace(/js-product-item-private-with-secondary-images/g, '');
    html = html.replace(/(<style id="custom-theme-css">)[\s\S]*?(<\/style>)/, (_, a, b) => a + css + b);
    [html] = cortar(html, 'hg_core'); // tira o núcleo publicado para testar só o do repositório
    if (/template-home\b/.test(html.slice(0, html.indexOf('<main')))) html = montarHome(html, tpl('home.json'));
    const fim = /template-(category|search)\b/.test(html.slice(0, html.indexOf('<main')));
    const bloco = `<div class="hg-preview-core">${nucleo}</div>`;
    if (fim) html = html.replace('</main>', bloco + '</main>');
    else html = html.replace(/(<main id="MainContent"[^>]*>)/, `$1${bloco}`);
    route.fulfill({ response: resp, body: html, headers: { ...resp.headers(), 'content-type': 'text/html; charset=utf-8' } });
  });
}
// Chromium do Playwright; CHROME aponta outro executável se preciso
export const chrome = process.env.CHROME || undefined;

// Recria as seções novas da home a partir de tema/templates/pages/home.json, no mesmo HTML que o tema gera
function secao(chave, dados) {
  const st = dados.settings, codigos = dados.block_order.map(k => `<div class="code-block block-fill" id="ns-block-${k}" data-block-id="${k}" data-block-type="code">${dados.blocks[k].settings.code}</div>`).join('');
  const linha = st.direction === 'row';
  const cor = st.custom_background_color ? `background-color: ${st.custom_background_color};color: ${st.custom_text_color || 'inherit'};` : 'background-color: transparent;';
  return `<section id="ns-section-${chave}" class="ns-section section section-custom-container" data-section-id="${chave}" data-section-type="custom"><div class="section-custom" data-section-id="${chave}" style="padding-top: ${st.vertical_padding}px; padding-bottom: ${st.vertical_padding}px; ${cor}"><div class="${st.section_width === 'full' ? '' : 'container'}"><div class="custom-section-content d-flex ${linha ? 'flex-column flex-md-row' : 'flex-column'} align-items-${st.alignment === 'center' ? 'center' : 'start'} justify-content-center" style="gap: ${st.gap}px; text-align: left;">${codigos}</div></div></div></section>`;
}
function cortar(html, chave) {
  const i = html.indexOf(`<section id="ns-section-${chave}"`); if (i < 0) return [html, ''];
  let j = html.indexOf('<section id="ns-section-', i + 10); if (j < 0) j = html.indexOf('</main>', i);
  return [html.slice(0, i) + html.slice(j), html.slice(i, j)];
}
function inserirAntes(html, chave, trecho) { const i = html.indexOf(`<section id="ns-section-${chave}"`); return i < 0 ? html : html.slice(0, i) + trecho + html.slice(i); }
function montarHome(html, home) {
  const S = home.sections;
  // tira as versões publicadas (antigas ou já novas) antes de inserir as do repositório
  for (const k of ['franchises', 'campaign', 'hero', 'fita', 'universos', 'manifesto']) [html] = cortar(html, k);
  html = inserirAntes(html, 'trust', secao('hero', S.hero) + secao('fita', S.fita));
  html = inserirAntes(html, 'community', secao('universos', S.universos));
  html = inserirAntes(html, 'new_arrivals', secao('campaign', S.campaign));
  const k = html.indexOf('</main>');
  return html.slice(0, k) + secao('manifesto', S.manifesto) + html.slice(k);
}
