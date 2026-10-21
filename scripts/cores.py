#!/usr/bin/env python3
"""Deduz a cor de cada produto (para o campo personalizado "Cor") a partir do backup do catálogo.

Fontes, em ordem: variação "Cor" com valor de cor real; cor escrita no nome (PRETA, BRANCA...).
Mouse pads, quadros, adesivos e luminárias ficam de fora: a "cor" deles é a da estampa, não do produto.
Uso: python3 scripts/cores.py backups/catalogo-original.csv analise/catalogo/cores.csv
"""
import csv
import re
import sys
sys.path.insert(0, 'scripts')
import catalogo

CORES = {'preto': 'Preto', 'preta': 'Preto', 'branco': 'Branco', 'branca': 'Branco', 'azul': 'Azul',
         'vermelho': 'Vermelho', 'vermelha': 'Vermelho', 'verde': 'Verde', 'cinza': 'Cinza', 'rosa': 'Rosa',
         'roxo': 'Roxo', 'roxa': 'Roxo', 'amarelo': 'Amarelo', 'amarela': 'Amarelo'}

# Palavras de cor que, nestes produtos, são nome de personagem ou estampa (não a cor do produto)
FALSOS_POSITIVOS = {'mouse-pad-gamer-grande-sakura-rosa-1-90x40-80x40-60x40-70x30-e-45x40',
                    'mouse-pad-gamer-grande-lol-seraphine-rosa-de-cristal-90x40-80x40-60x40-70x30'}

cab, lin = catalogo.ler(sys.argv[1])
i, grupos = catalogo.produtos(cab, lin)
saida = []
for url, ls in grupos.items():
    nome = ls[0][i['Nome']]
    cores, fonte = [], ''
    for l in ls:
        for n in (1, 2, 3):
            if l[i[f'Nome da variação {n}']].strip().lower() == 'cor':
                v = CORES.get(l[i[f'Valor da variação {n}']].strip().lower())
                if v and v not in cores:
                    cores.append(v); fonte = 'variação'
    if not cores:
        for palavra in re.findall(r'[a-zà-ú]+', nome.lower()):
            if palavra in CORES and CORES[palavra] not in cores:
                cores.append(CORES[palavra]); fonte = 'nome'
    if cores and url not in FALSOS_POSITIVOS:
        saida.append((url, nome, ' + '.join(cores), fonte))
with open(sys.argv[2], 'w', newline='', encoding='utf-8') as f:
    csv.writer(f).writerows([('identificador', 'nome', 'cor', 'fonte')] + saida)
from collections import Counter
print(len(saida), 'produtos com cor |', dict(Counter(c for _, _, c, _ in saida)), '|', dict(Counter(f for *_, f in saida)))
