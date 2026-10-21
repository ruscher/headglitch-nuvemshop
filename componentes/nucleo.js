/*
 * HeadGlitch — núcleo de interface (vai num bloco "code" no topo de cada página).
 * 1. Seletor de aparência: Automático (segue o sistema), Claro e Escuro.
 * 2. Mega menu "Produtos" no desktop e painel "Produtos" no menu do celular.
 * 3. Atalhos de categoria no celular.
 * Sem JS a loja continua com o menu nativo da Nuvemshop.
 */
(function () {
  if (window.hgNucleo) return;
  window.hgNucleo = true;

  var doc = document, root = doc.documentElement, CHAVE = 'hg-theme';

  /* ---------- Dados do menu: componentes/dados.json (o build embute aqui) ---------- */
  var D = /*@json dados.json*/ {};
  var TIPOS = D.tipos, CAMISETAS = D.camisetas, CORES = D.cores, DESTAQUE = D.destaque;
  var UNIVERSOS = D.universos.filter(function (u) { return u.id !== 'linux'; }).map(function (u) { return [u.rotulo, u.links.slice(0, 7)]; });
  var COMUNIDADE = D.universos.filter(function (u) { return u.id === 'linux'; })[0].links;

  /* ---------- Ícones (um sprite só) ---------- */
  var ICONES = {
    pad: '<rect x="2" y="6" width="20" height="12" rx="3"/><path d="M15 10.5a2 2 0 0 1 4 0v2a2 2 0 0 1-4 0z"/>',
    shirt: '<path d="M8 3 3.5 5.5 5 10l2-.8V21h10V9.2l2 .8 1.5-4.5L16 3a4 4 0 0 1-8 0z"/>',
    frame: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m3 16 5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="8.5" r="1.5"/>',
    lamp: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    cup: '<path d="M6 3h12l-1.5 17a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1z"/><path d="M6.5 8h11"/>',
    pillow: '<path d="M5 6c3-2 11-2 14 0 2 3 2 9 0 12-3 2-11 2-14 0-2-3-2-9 0-12z"/>',
    sticker: '<path d="M4 4h16v9l-7 7H4z"/><path d="M13 20v-5a2 2 0 0 1 2-2h5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    auto: '<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>',
    light: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    dark: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'
  };
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">';
  for (var nome in ICONES) sprite += '<symbol id="hg-i-' + nome + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ICONES[nome] + '</symbol>';
  doc.body.insertAdjacentHTML('afterbegin', sprite + '</svg>');

  function ico(n, cls) { return '<svg class="hg-ico ' + (cls || '') + '" aria-hidden="true"><use href="#hg-i-' + n + '"/></svg>'; }
  function links(lista, cls) {
    return lista.map(function (l) { return '<li><a class="' + (cls || '') + '" href="' + l[1] + '">' + l[0] + '</a></li>'; }).join('');
  }
  function cores() {
    return CORES.map(function (c) { return '<a class="hg-swatch" href="' + c[1] + '"><span style="background:' + c[2] + '"></span>' + c[0] + '</a>'; }).join('');
  }

  /* ---------- Aparência ---------- */
  var OPCOES = [['auto', 'Automático'], ['light', 'Claro'], ['dark', 'Escuro']];
  function lerTema() { try { var v = localStorage.getItem(CHAVE); return v === 'light' || v === 'dark' ? v : 'auto'; } catch (e) { return 'auto'; } }
  function aplicarTema(v) {
    if (v === 'auto') root.removeAttribute('data-hg-theme'); else root.setAttribute('data-hg-theme', v);
    [].forEach.call(doc.querySelectorAll('input[name^="hg-theme"]'), function (r) { r.checked = r.value === v; });
    [].forEach.call(doc.querySelectorAll('[data-hg-theme-btn] use'), function (u) { u.setAttribute('href', '#hg-i-' + v); });
    [].forEach.call(doc.querySelectorAll('[data-hg-theme-btn]'), function (b) {
      b.setAttribute('aria-label', 'Aparência: ' + OPCOES.filter(function (o) { return o[0] === v; })[0][1]);
    });
  }
  function salvarTema(v) {
    try { if (v === 'auto') localStorage.removeItem(CHAVE); else localStorage.setItem(CHAVE, v); } catch (e) { /* sem armazenamento: vale só nesta página */ }
    aplicarTema(v);
  }
  function grupoTema(sufixo) {
    return '<fieldset class="hg-appearance"><legend>Aparência</legend><div class="hg-appearance__opts">' +
      OPCOES.map(function (o) {
        return '<label><input type="radio" name="hg-theme' + sufixo + '" value="' + o[0] + '">' + ico(o[0]) + '<span>' + o[1] + '</span></label>';
      }).join('') + '</div></fieldset>';
  }
  doc.addEventListener('change', function (e) {
    if (e.target.name && e.target.name.indexOf('hg-theme') === 0) salvarTema(e.target.value);
  });
  // Outra aba mudou a preferência
  window.addEventListener('storage', function (e) { if (e.key === CHAVE) aplicarTema(lerTema()); });

  function montarSeletorDesktop() {
    var grupo = doc.querySelector('.js-head-main .utilities-group');
    if (!grupo || grupo.querySelector('.hg-theme')) return;
    var w = doc.createElement('div');
    w.className = 'hg-theme header-utility';
    w.innerHTML = '<button type="button" class="hg-theme__btn header-icon" data-hg-theme-btn aria-expanded="false" aria-controls="hg-theme-pop">' + ico('auto', 'utility-icon') + '</button>' +
      '<div class="hg-theme__pop" id="hg-theme-pop" hidden>' + grupoTema('-d') + '</div>';
    var antes = grupo.querySelector(':scope > .header-account') || grupo.querySelector(':scope > .js-cart-container');
    grupo.insertBefore(w, antes);
    var btn = w.querySelector('button'), pop = w.querySelector('.hg-theme__pop');
    function abrir(sim) {
      pop.hidden = !sim; btn.setAttribute('aria-expanded', sim ? 'true' : 'false');
      if (sim) { var r = pop.querySelector('input:checked') || pop.querySelector('input'); r.focus(); }
    }
    btn.addEventListener('click', function () { abrir(pop.hidden); });
    w.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pop.hidden) { abrir(false); btn.focus(); } });
    pop.addEventListener('change', function () { setTimeout(function () { abrir(false); btn.focus(); }, 120); });
    doc.addEventListener('click', function (e) { if (!pop.hidden && !w.contains(e.target)) abrir(false); });
  }

  /* ---------- Mega menu (desktop) ---------- */
  function htmlMega() {
    var cols = UNIVERSOS.map(function (u) {
      return '<div><p class="hg-mega__label">&gt; ' + u[0] + '</p><ul>' + links(u[1]) + '</ul></div>';
    }).join('');
    var outros = TIPOS.slice(2).map(function (t) {
      return '<li><a class="hg-mega__type" href="' + t[1] + '">' + ico(t[2]) + '<span>' + t[0] + '</span></a></li>';
    }).join('');
    return '<div class="hg-mega">' +
      '<section class="hg-mega__group hg-mega__group--pads">' +
        '<a class="hg-mega__head" href="/mousepad/">' + ico('pad') + '<span>Mouse pads<small>' + TIPOS[0][3] + '</small></span></a>' +
        '<div class="hg-mega__cols">' + cols + '</div>' +
        '<a class="hg-mega__more" href="/mousepad/">Ver todos os universos' + ico('arrow') + '</a>' +
      '</section>' +
      '<section class="hg-mega__group">' +
        '<a class="hg-mega__head" href="/camisas/">' + ico('shirt') + '<span>Camisetas<small>' + TIPOS[1][3] + '</small></span></a>' +
        '<ul>' + links(CAMISETAS) + '</ul>' +
        '<p class="hg-mega__label hg-mega__label--gap">&gt; casa e setup</p><ul class="hg-mega__types">' + outros + '</ul>' +
      '</section>' +
      '<section class="hg-mega__group">' +
        '<a class="hg-mega__head" href="/parceiros/">' + ico('users') + '<span>Comunidade<small>Coleções dos parceiros</small></span></a>' +
        '<ul>' + links(COMUNIDADE) + '</ul>' +
      '</section>' +
      '<a class="hg-mega__card" href="' + DESTAQUE.href + '"><img data-src="' + DESTAQUE.img + '" alt="' + DESTAQUE.alt + '" width="480" height="480" decoding="async">' +
        '<span class="hg-mega__card-body"><span class="hg-mega__card-tag">' + DESTAQUE.tag + '</span><strong>' + DESTAQUE.titulo + '</strong><span class="hg-mega__card-cta">' + DESTAQUE.cta + ico('arrow') + '</span></span></a>' +
      '<div class="hg-mega__foot"><span class="hg-mega__foot-label">Compre por cor</span>' + cores() +
        '<a class="hg-mega__all" href="/produtos/">Ver todos os produtos' + ico('arrow') + '</a></div>' +
    '</div>';
  }
  function montarMega() {
    var itens = doc.querySelectorAll('.js-nav-desktop-list > .nav-main-item.nav-dropdown');
    var item = [].filter.call(itens, function (li) { var a = li.querySelector(':scope > a'); return a && /^\s*Produtos\s*$/i.test(a.textContent); })[0];
    if (!item || item.classList.contains('hg-has-mega')) return;
    var cont = item.querySelector('.desktop-dropdown-container');
    if (!cont) return;
    item.classList.add('hg-has-mega');
    // o painel só é montado na 1ª abertura: até lá fica o HTML nativo (menos trabalho no carregamento)
    var montado = false;
    function preparar() { if (!montado) { montado = true; cont.innerHTML = htmlMega(); } }
    var link = item.querySelector(':scope > a');
    link.setAttribute('aria-haspopup', 'true');
    link.setAttribute('aria-expanded', 'false');
    var carregou = false;
    function estado(aberto) {
      if (aberto) preparar();
      link.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      if (aberto && !carregou) {
        carregou = true;
        var img = cont.querySelector('img[data-src]'); img.src = img.getAttribute('data-src');
      }
    }
    item.addEventListener('mouseenter', function () { item.classList.remove('hg-closed'); estado(true); });
    item.addEventListener('pointerenter', preparar);
    item.addEventListener('mouseleave', function () { item.classList.remove('hg-closed', 'hg-open'); estado(false); });
    item.addEventListener('focusin', function () { if (!item.classList.contains('hg-closed')) estado(true); });
    item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) { item.classList.remove('hg-closed', 'hg-open'); estado(false); } });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { item.classList.add('hg-closed'); item.classList.remove('hg-open'); estado(false); link.focus(); }
      if (e.key === 'ArrowDown' && e.target === link) {
        e.preventDefault(); item.classList.remove('hg-closed'); item.classList.add('hg-open'); estado(true);
        var p = cont.querySelector('a'); if (p) p.focus();
      }
    });
    // Toque (tablet): o 1º toque abre o painel, o 2º segue o link
    link.addEventListener('click', function (e) {
      if (window.matchMedia('(hover: none)').matches && !item.classList.contains('hg-open')) {
        e.preventDefault(); item.classList.remove('hg-closed'); item.classList.add('hg-open'); estado(true);
      }
    });
    doc.addEventListener('click', function (e) { if (item.classList.contains('hg-open') && !item.contains(e.target)) { item.classList.remove('hg-open'); estado(false); } });
  }

  /* ---------- Menu do celular ---------- */
  function htmlPainel() {
    var tipos = TIPOS.concat([['Parceiros', '/parceiros/', 'users']]).map(function (t) { return '<li><a class="hg-mnav__tile" href="' + t[1] + '">' + ico(t[2]) + '<span>' + t[0] + '</span></a></li>'; }).join('');
    var univ = UNIVERSOS.map(function (u) { return '<p class="hg-mnav__label">&gt; ' + u[0] + '</p><ul class="hg-mnav__chips">' + links(u[1]) + '</ul>'; }).join('');
    return '<div class="hg-mnav">' +
      '<a class="hg-mnav__all" href="/produtos/">Ver todos os produtos' + ico('arrow') + '</a>' +
      '<ul class="hg-mnav__tiles">' + tipos + '</ul>' +
      '<details class="hg-mnav__acc"><summary>Mouse pads por universo</summary><div>' + univ + '<a class="hg-mnav__more" href="/mousepad/">Ver todos os universos' + ico('arrow') + '</a></div></details>' +
      '<details class="hg-mnav__acc"><summary>Camisetas</summary><div><ul class="hg-mnav__list">' + links(CAMISETAS) + '</ul></div></details>' +
      '<details class="hg-mnav__acc"><summary>Comunidade</summary><div><ul class="hg-mnav__list">' + links(COMUNIDADE) + '</ul></div></details>' +
      '<p class="hg-mnav__label">&gt; compre por cor</p><div class="hg-mnav__swatches">' + cores() + '</div>' +
    '</div>';
  }
  function montarMenuCelular() {
    var ham = doc.getElementById('nav-hamburger');
    if (!ham) return false;
    var botao = [].filter.call(ham.querySelectorAll('.nav-list > .item-with-subitems > button'), function (b) { return /^\s*Produtos\s*$/i.test(b.textContent); })[0];
    var corpo = botao && botao.parentNode.querySelector('.nav-hamburger-body');
    var base = ham.querySelector(':scope > .modal-body');
    // monta o painel e a aparência quando o menu é aberto (o modal começa oculto)
    function construir() {
      if (corpo && !corpo.querySelector('.hg-mnav')) corpo.innerHTML = htmlPainel();
      if (base && !base.querySelector('.hg-appearance')) { base.insertAdjacentHTML('beforeend', '<div class="hg-mnav__appearance">' + grupoTema('-m') + '</div>'); aplicarTema(lerTema()); }
    }
    doc.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-target="#nav-hamburger"]')) construir(); }, true);
    if (ham.classList.contains('modal-show')) construir();
    return true;
  }
  function montarAtalhos() {
    var lista = doc.querySelector('.nav-categories-mobile');
    if (!lista || lista.classList.contains('hg-chips')) return;
    lista.classList.add('hg-chips');
    lista.innerHTML = TIPOS.map(function (t) { return [t[0].replace(' de acrílico', ''), t[1]]; })
      .concat([['Parceiros', '/parceiros/'], ['Cores', '/cores/']])
      .map(function (l) { return '<li class="nav-item list-item"><a class="nav-list-link" href="' + l[1] + '">' + l[0] + '</a></li>'; }).join('');
  }

  /* ---------- Correções de acessibilidade e segurança no HTML do tema ---------- */
  // "Comprar" de produto com variação é um <span>: vira botão acessível pelo teclado
  function botoesAcessiveis() {
    [].forEach.call(doc.querySelectorAll('span.js-quickshop-modal-open:not([tabindex])'), function (s) {
      s.setAttribute('role', 'button');
      s.setAttribute('tabindex', '0');
    });
  }
  doc.addEventListener('keydown', function (e) {
    var t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t.matches && t.matches('span.js-quickshop-modal-open[role="button"]')) {
      e.preventDefault();
      t.click();
    }
  });
  // Link "Não sei meu CEP" do tema aponta para http:// e abre aba sem rel
  function linksExternos() {
    [].forEach.call(doc.querySelectorAll('a.js-shipping-zipcode-help'), function (a) {
      a.href = 'https://buscacepinter.correios.com.br/app/endereco/index.php';
      a.rel = 'noopener noreferrer';
    });
  }
  // Variações e "Limpar" do filtro de preço são <a> sem href: viram botões (teclado + rastreáveis pelo Google)
  function ancorasBotao() {
    [].forEach.call(doc.querySelectorAll('a.js-variant-button:not([role]), a.js-price-filter-empty:not([role])'), function (a) {
      a.setAttribute('role', 'button');
      a.setAttribute('tabindex', '0');
    });
    [].forEach.call(doc.querySelectorAll('a.js-variant-button[role="button"]'), function (a) {
      a.setAttribute('aria-pressed', a.classList.contains('selected') ? 'true' : 'false');
      if (a.classList.contains('btn-variant-no-stock')) a.setAttribute('aria-label', (a.textContent.trim() || a.title) + ' (sem estoque)');
    });
  }
  // Nome acessível precisa conter o texto visível (WCAG 2.5.3)
  function nomesAcessiveis() {
    [].forEach.call(doc.querySelectorAll('.product-item-link[aria-label]'), function (a) { a.removeAttribute('aria-label'); });
    [].forEach.call(doc.querySelectorAll('.js-quickshop-modal-open[aria-label]:not([data-hg-nome])'), function (s) {
      var item = s.closest('.product-item'), nome = item && item.querySelector('.js-item-name');
      s.setAttribute('aria-label', s.textContent.trim() + (nome ? ': ' + nome.textContent.trim() : ''));
      s.setAttribute('data-hg-nome', '1');
    });
    // h1 do produto seguido de h3 na descrição: o leitor de tela recebe nível 2
    [].forEach.call(doc.querySelectorAll('h3.product-description-heading:not([aria-level])'), function (h) { h.setAttribute('aria-level', '2'); });
  }
  // Busca do cabeçalho: o tema deixa aria-hidden="true" mesmo com o campo visível (foco em conteúdo oculto)
  function buscaVisivel() {
    [].forEach.call(doc.querySelectorAll('.js-search-expand-form'), function (f) {
      var visivel = f.offsetParent !== null && getComputedStyle(f).visibility !== 'hidden';
      if (visivel && f.hasAttribute('aria-hidden')) f.removeAttribute('aria-hidden');
      else if (!visivel && f.getAttribute('aria-hidden') !== 'true') f.setAttribute('aria-hidden', 'true');
      // o JS do tema recoloca o atributo depois de carregar: vigia e corrige
      if (!f.hgVigiado) { f.hgVigiado = true; new MutationObserver(buscaVisivel).observe(f, { attributes: true, attributeFilter: ['aria-hidden', 'class', 'style'] }); }
    });
  }
  doc.addEventListener('keydown', function (e) {
    var t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t.matches && t.matches('a[role="button"]:not([href])')) { e.preventDefault(); t.click(); }
  });
  doc.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('.js-variant-button, .js-search-trigger')) setTimeout(function () { ancorasBotao(); buscaVisivel(); }, 60);
  });
  window.addEventListener('resize', buscaVisivel);

  /* ---------- Barra de compra fixa no celular (página de produto) ---------- */
  function barraCompra() {
    if (!doc.body.classList.contains('template-product') || doc.querySelector('.hg-buybar')) return;
    var botao = doc.querySelector('.js-product-form [data-store="product-buy-button"]');
    var preco = doc.getElementById('price_display');
    var nome = doc.querySelector('.js-product-name, h1');
    if (!botao || !preco) return;
    var barra = doc.createElement('div');
    barra.className = 'hg-buybar';
    barra.hidden = true;
    barra.innerHTML = '<div class="hg-buybar__info"><span class="hg-buybar__nome"></span><span class="hg-buybar__preco"></span></div>' +
      '<button type="button" class="hg-buybar__btn"></button>';
    doc.body.appendChild(barra);
    var bNome = barra.querySelector('.hg-buybar__nome'), bPreco = barra.querySelector('.hg-buybar__preco'), bBtn = barra.querySelector('button');
    function sincronizar() {
      bNome.textContent = nome ? nome.textContent.trim() : '';
      bPreco.textContent = preco.textContent.trim();
      bBtn.textContent = botao.value || 'Comprar';
      bBtn.disabled = botao.disabled;
    }
    sincronizar();
    new MutationObserver(sincronizar).observe(preco, { childList: true, characterData: true, subtree: true });
    new MutationObserver(sincronizar).observe(botao, { attributes: true, attributeFilter: ['value', 'disabled', 'class'] });
    // a barra aciona o botão real: mesma variação, mesmo carrinho, mesma notificação
    bBtn.addEventListener('click', function () { if (!botao.disabled) botao.click(); });
    // aparece quando o botão real já passou para cima da tela (rolagem passiva, uma leitura por quadro)
    var celular = window.matchMedia('(max-width: 767px)'), pendente = false;
    function avaliar() {
      pendente = false;
      var mostrar = celular.matches && botao.getBoundingClientRect().bottom < 0;
      if (barra.hidden === mostrar) { barra.hidden = !mostrar; doc.body.classList.toggle('hg-buybar-on', mostrar); }
    }
    function agendar() { if (!pendente) { pendente = true; requestAnimationFrame(avaliar); } }
    window.addEventListener('scroll', agendar, { passive: true });
    window.addEventListener('resize', agendar);
    avaliar();
  }

  function corrigirHtml() { botoesAcessiveis(); linksExternos(); ancorasBotao(); nomesAcessiveis(); buscaVisivel(); barraCompra(); }
  // itens que chegam depois (rolagem infinita, compra rápida): observa só esses contêineres
  var agendado = false, obs = new MutationObserver(function () {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(function () { agendado = false; botoesAcessiveis(); ancorasBotao(); nomesAcessiveis(); });
  });
  doc.addEventListener('DOMContentLoaded', function () {
    corrigirHtml();
    [].forEach.call(doc.querySelectorAll('.js-product-table, #quickshop-modal'), function (el) { obs.observe(el, { childList: true, subtree: true }); });
  });

  function montar() {
    montarSeletorDesktop();
    montarMega();
    montarAtalhos();
    var ok = montarMenuCelular();
    aplicarTema(lerTema());
    return ok;
  }
  if (!montar()) doc.addEventListener('DOMContentLoaded', montar);
})();
