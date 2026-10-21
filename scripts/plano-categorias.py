#!/usr/bin/env python3
"""Gera o CSV de importação com as correções de categorias aprovadas (a partir do backup exportado).

Uso: python3 scripts/plano-categorias.py backups/catalogo-original.csv saida.csv [--so URL]
Só os produtos alterados entram, com apenas as colunas Identificador URL, Nome e Categorias:
preço, estoque e variações ficam de fora para a importação não sobrescrever valores atuais.
"""
import sys
sys.path.insert(0, 'scripts')
import catalogo

BC = 'PARCEIROS > BigCommunity'
REGRAS = [
    # (condição sobre o identificador URL, função que recebe a lista de categorias e devolve a nova)
    (lambda u: u.startswith('camisa-oversized-') and 'big-community' in u,
     lambda cs: [c for c in cs if c != 'CAMISAS > T-SHIRT > BIG LINUX'] + ['CAMISAS > OVERSIZED > BigCommunity', BC]),
    (lambda u: u.startswith('mouse-pad-') and 'big-community' in u,
     lambda cs: cs + [BC]),
    (lambda u: 'almofada' in u and 'big-linux' in u,
     lambda cs: [c for c in cs if c != 'ALMOFADAS > BIG COMMUNITY']),
    (lambda u: u.startswith('copo-termico'),
     lambda cs: [c for c in cs if not c.startswith('COPOS > ')]),
    # "COMUM" para dentro de Camisas: feito arrastando a categoria na árvore do painel
    # (mantém o ID e os vínculos), não por importação.
]


def main():
    origem, destino = sys.argv[1], sys.argv[2]
    so = sys.argv[sys.argv.index('--so') + 1] if '--so' in sys.argv else None
    cab, lin = catalogo.ler(origem)
    i, grupos = catalogo.produtos(cab, lin)
    saida, relatorio = [], []
    for url, linhas in grupos.items():
        if so and url != so:
            continue
        antes = [c.strip() for c in linhas[0][i['Categorias']].split(',') if c.strip()]
        depois = list(antes)
        for cond, fn in REGRAS:
            if cond(url):
                depois = fn(depois)
        depois = list(dict.fromkeys(depois))  # sem duplicatas, ordem preservada
        if depois != antes:
            saida.append([url, linhas[0][i['Nome']], ', '.join(depois)])
            relatorio.append((url, linhas[0][i['Nome']], antes, depois))
    catalogo.escrever(destino, ['Identificador URL', 'Nome', 'Categorias'], saida)
    for url, nome, a, d in relatorio:
        print(f'- {nome}\n    antes:  {", ".join(a)}\n    depois: {", ".join(d)}')
    print(f'\n{len(relatorio)} produtos, {len(saida)} linhas em {destino}')


if __name__ == '__main__':
    main()
