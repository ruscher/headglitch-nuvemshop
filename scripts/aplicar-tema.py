#!/usr/bin/env python3
"""Aplica a identidade HeadGlitch Premium em tema/config/settings_data.json.

Altera só valores de configuração (o que o lojista escolheria no editor) e o
campo css_code, que recebe o conteúdo de estilos/headglitch.css. Nenhum desses
arquivos exige fork do tema.

Uso: python3 scripts/aplicar-tema.py   (depois: cd tema && nuvemshop theme check)
"""
import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
DADOS = RAIZ / 'tema' / 'config' / 'settings_data.json'
CSS = RAIZ / 'estilos' / 'headglitch.css'

AJUSTES = {
    # Cores
    'background_color': '#FFFFFF',
    'text_color': '#15151B',
    'accent_color': '#3E3F86',
    'header_background_color': '#0E0E12',
    'header_foreground_color': '#FFFFFF',
    'featured_link_color': '#D66F71',
    'footer_background_color': '#0E0E12',
    'footer_foreground_color': '#C9C9D3',
    'stock_foreground_color': '#9E3B3F',
    # Tipografia
    'font_headings': '"Space Grotesk", sans-serif',
    'headings_bold': True,
    'font_rest': '"Inter", sans-serif',
    'font_rest_size': 13,
    'font_base_size': 15,
    # Botões
    'button_primary_background_color': '#0E0E12',
    'button_primary_foreground_color': '#FFFFFF',
    'button_primary_style': 'filled',
    'button_primary_border_radius': 40,
    'button_secondary_background_color': '#FFFFFF',
    'button_secondary_foreground_color': '#0E0E12',
    'button_secondary_style': 'outline',
    'button_secondary_border_radius': 40,
    'button_tertiary_foreground_color': '#3E3F86',
    'button_tertiary_style': 'underlined',
    # Selos: desconto em coral, frete em índigo
    'label_background_color': '#FBE9E9',
    'label_foreground_color': '#9E3B3F',
    'label_border_radius': 20,
    'label_shipping_background_color': '#F0F0F8',
    'label_shipping_foreground_color': '#2F3070',
    'label_shipping_border_radius': 20,
    # Layout e cards
    'page_width': 1280,
    'product_aspect_ratio': 'square',
    'product_item_slider': False,
    'promotion_labels_position': 'over',
    'labels_on_image_position': 'top',
    # Página de produto: sem escassez artificial nem SKU na vitrine
    'last_product': False,
    'last_product_category': False,
    'product_sku': False,
    'product_stock': False,
    # Cards: sem troca de foto no hover (a foto principal é a protagonista)
    'product_hover': False,
    'compare_price_saved_money': True,
    'payment_discount_price': True,
    'product_detail_installments': True,
    'shipping_calculator_product_page': True,
    # Aba do navegador sem mensagem chamativa
    'inactive_tab_message': False,
}


LIMITE_CSS = 15000  # limite do campo custom_css na Nuvemshop
ESTILOS = RAIZ / 'estilos'
HOME = RAIZ / 'tema' / 'templates' / 'pages' / 'home.json'
PAGINAS = RAIZ / 'tema' / 'templates' / 'pages'
COMPONENTES = RAIZ / 'componentes'
# Seções cuja prioridade de carregamento depende da posição (section.index): o núcleo vai depois delas
NUCLEO_NO_FIM = {'category.json', 'search.json'}


def minificar(css):
    """Remove comentários e espaços supérfluos (o CSS-fonte continua legível em estilos/)."""
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    css = re.sub(r'\s+', ' ', css)
    css = re.sub(r'\s*([{};,])\s*', r'\1', css)
    css = re.sub(r':\s+', ':', css)
    css = css.replace(';}', '}')
    return css.strip()


def compactar_js(js):
    """Tira o comentário de abertura, comentários de linha inteira e a indentação (sem mexer no código)."""
    js = re.sub(r'^/\*.*?\*/\s*', '', js, flags=re.S)
    linhas = [l.strip() for l in js.splitlines()]
    return '\n'.join(l for l in linhas if l and not l.startswith('//'))


def montar_componente(nome):
    """Lê componentes/<nome> e embute os arquivos indicados por /*@css x*/ e /*@js x*/."""
    html = (COMPONENTES / nome).read_text(encoding='utf-8')
    html = re.sub(r'/\*@css ([\w.-]+)\*/', lambda m: minificar((ESTILOS / m.group(1)).read_text(encoding='utf-8')), html)
    html = re.sub(r'/\*@js ([\w.-]+)\*/', lambda m: compactar_js((COMPONENTES / m.group(1)).read_text(encoding='utf-8')), html)
    return html


def bloco_code(codigo):
    return {'type': 'code', 'settings': {'code': codigo, 'width': 'fill'}}


def aplicar_componentes():
    """Coloca os componentes HTML de componentes/ em blocos "code" da home (fonte da verdade: os .html)."""
    home = json.loads(HOME.read_text(encoding='utf-8'))
    secoes = home['sections']
    # Palco de cenas do hero, no lugar da imagem estática
    texto = secoes['hero']['blocks']
    texto.pop('hero_image', None)
    texto['hero_stage'] = bloco_code(montar_componente('hero-palco.html'))
    secoes['hero']['block_order'] = ['hero_text', 'hero_stage']
    # Campanha BigLinux logo depois da faixa de vantagens
    secoes['campaign'] = {
        'type': 'custom',
        'settings': {'direction': 'column', 'alignment': 'start', 'section_width': 'page', 'gap': 0,
                     'vertical_padding': 48, 'horizontal_padding': 32},
        'blocks': {'campaign_code': bloco_code(montar_componente('campanha-biglinux.html'))},
        'block_order': ['campaign_code'],
    }
    ordem = [s for s in home['order'] if s != 'campaign']
    ordem.insert(ordem.index('trust') + 1, 'campaign')
    home['order'] = ordem
    HOME.write_text(json.dumps(home, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'componentes aplicados em {HOME.relative_to(RAIZ)}: hero_stage, campaign')


def aplicar_nucleo():
    """Põe o núcleo (aparência, mega menu, menu do celular) numa seção "custom" de cada página."""
    codigo = montar_componente('nucleo.html')
    total = 0
    for arq in sorted(PAGINAS.rglob('*.json')):
        if arq.name == 'password.json':
            continue  # página de senha não tem cabeçalho nem menu
        dados = json.loads(arq.read_text(encoding='utf-8'))
        dados['sections']['hg_core'] = {
            'type': 'custom',
            'settings': {'direction': 'column', 'alignment': 'start', 'section_width': 'full', 'gap': 0,
                         'vertical_padding': 0, 'horizontal_padding': 0},
            'blocks': {'hg_core_code': bloco_code(codigo)},
            'block_order': ['hg_core_code'],
        }
        ordem = [s for s in dados['order'] if s != 'hg_core']
        dados['order'] = ordem + ['hg_core'] if arq.name in NUCLEO_NO_FIM else ['hg_core'] + ordem
        arq.write_text(json.dumps(dados, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        total += 1
    print(f'núcleo ({len(codigo)} caracteres) aplicado em {total} páginas')


def main():
    dados = json.loads(DADOS.read_text(encoding='utf-8'))
    ajustes = dados['settings']
    ajustes.update(AJUSTES)
    ajustes['css_code'] = minificar(CSS.read_text(encoding='utf-8'))
    if len(ajustes['css_code']) > LIMITE_CSS:
        raise SystemExit(f'css_code com {len(ajustes["css_code"])} caracteres: passa do limite de {LIMITE_CSS}')
    DADOS.write_text(json.dumps(dados, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'{len(AJUSTES)} ajustes + css_code ({len(ajustes["css_code"])} caracteres) aplicados em {DADOS.relative_to(RAIZ)}')
    aplicar_componentes()
    aplicar_nucleo()


if __name__ == '__main__':
    main()
