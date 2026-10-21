#!/usr/bin/env python3
"""Compara dois exports do catálogo e lista, por produto, as colunas que mudaram.

Uso: python3 scripts/comparar-catalogo.py antes.csv depois.csv
"""
import sys
sys.path.insert(0, 'scripts')
import catalogo

ca, la = catalogo.ler(sys.argv[1])
cd, ld = catalogo.ler(sys.argv[2])
ia, ga = catalogo.produtos(ca, la)
idd, gd = catalogo.produtos(cd, ld)
mudancas = 0
for url in sorted(set(ga) | set(gd)):
    a, d = ga.get(url), gd.get(url)
    if a is None or d is None:
        print(f'{url}: {"novo" if a is None else "removido"}'); mudancas += 1; continue
    if len(a) != len(d):
        print(f'{url}: nº de variações {len(a)} → {len(d)}'); mudancas += 1
    for la_, ld_ in zip(a, d):
        for col in ca:
            va, vd = la_[ia[col]], ld_[idd[col]] if col in idd else None
            if va != vd:
                print(f'{url[:60]} | {col}: {va[:70]!r} → {(vd or "")[:70]!r}'); mudancas += 1
print(f'\n{mudancas} diferença(s) entre {len(ga)} e {len(gd)} produtos')
