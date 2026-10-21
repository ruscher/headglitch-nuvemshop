#!/usr/bin/env python3
"""Propõe categorias para produtos sem nenhuma categoria (tipo pelo nome + franquia pelas subcategorias existentes).

Saída: analise/catalogo/sem-categoria.tsv (id, nome, operações no formato do scripts/admin/prodcat-edit.mjs).
"""
import csv, json, re, sys, unicodedata, urllib.request
sys.path.insert(0, 'scripts')
import catalogo

def norm(t):
    t = unicodedata.normalize('NFD', t.lower()); t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', ' ', t).strip()

arvore = json.load(open(sys.argv[2]))[0]['j']
por_id = {c['id']: c for c in arvore}
visivel = lambda c: c['visibility'] == 'visible'
def filhos(pai_texto):
    pai = next(c for c in arvore if c['text'] == pai_texto and c['parent'] == '0')
    return [c for c in arvore if c['parent'] == pai['id'] and visivel(c)]
# sinônimos de nomes de produto → nome da subcategoria
SINONIMOS = {'lol': 'LEAGUE OF LEGENDS', 'league of legends': 'LEAGUE OF LEGENDS', 'cs go': 'CSGO', 'csgo': 'CSGO',
             'counter strike': 'CSGO', 'deadpool': 'DEADPOOL', 'spider man': 'HOMEM ARANHA', 'homem aranha': 'HOMEM ARANHA',
             'mario': 'SUPER MÁRIO', 'zelda': None, 'hogwarts': 'HARRY POTTER', 'kimetsu': 'DEMON SLAYER',
             'kakashi': 'NARUTO', 'sasuke': 'NARUTO', 'itachi': 'NARUTO', 'akatsuki': 'NARUTO', 'goku': 'DRAGON BALL',
             'saiajin': 'DRAGON BALL', 'vegeta': 'DRAGON BALL', 'obi wan': 'STAR WARS', 'ahri': 'LEAGUE OF LEGENDS',
             'jinx': 'LEAGUE OF LEGENDS', 'ezreal': 'LEAGUE OF LEGENDS', 'yasuo': 'LEAGUE OF LEGENDS',
             'viper': 'VALORANT', 'jett': 'VALORANT', 'pantera negra': 'MARVEL', 'albedo': 'OVERLORD',
             'shadowlands': 'WORLD OF WARCRAFT', 'reliquias da morte': 'HARRY POTTER', 'onepiece': 'ONE PIECE',
             'luffy': 'ONE PIECE', 'demonslayer': 'DEMON SLAYER', 'mitsuri': 'DEMON SLAYER', 'tanjiro': 'DEMON SLAYER',
             'nezuko': 'DEMON SLAYER', 'harley quinn': 'DC', 'coringa': 'CORINGA JOKER', 'stitch': 'LILO E STITCH'}
TIPOS = [('mouse pad', 'MOUSE PAD'), ('mousepad', 'MOUSE PAD'), ('luminaria', 'LUMINÁRIA ACRÍLICO'),
         ('quadro', 'QUADROS DE ACRÍLICO'), ('almofada', 'ALMOFADAS'), ('copo', 'COPOS TÉRMICOS'), ('adesivo', 'ADESIVOS'),
         ('camis', 'CAMISAS')]

cab, lin = catalogo.ler(sys.argv[1])
i, grupos = catalogo.produtos(cab, lin)
ids = {}
for r in csv.DictReader(open('analise/catalogo/cores.csv')):
    ids[r['identificador']] = r['id']
saida = []
for url, ls in grupos.items():
    if ls[0][i['Categorias']].strip() or ls[0][i['Exibir na loja']] != 'SIM':
        continue
    nome = ls[0][i['Nome']]; n = norm(nome)
    tipo = next((t for k, t in TIPOS if k in n), None)
    ops = []
    if tipo:
        ops.append('+' + tipo)
        sub = None
        for k, alvo in SINONIMOS.items():
            if re.search(r'\b' + k + r'\b', n) and alvo:
                sub = alvo; break
        if not sub:
            for c in sorted(filhos(tipo), key=lambda c: -len(c['text'])):
                if re.search(r'\b' + norm(c['text']) + r'\b', n):
                    sub = c['text']; break
        if sub and any(c['text'] == sub for c in filhos(tipo)):
            ops.append('+' + tipo + '/' + sub)
    saida.append((url, nome, ops))

# IDs dos produtos (página pública)
import time
def pid(url):
    if url in ids and ids[url]: return ids[url]
    for tentativa in range(4):
        try:
            h = urllib.request.urlopen(urllib.request.Request(f'https://headglitch.com.br/produtos/{url}/', headers={'User-Agent': 'Mozilla/5.0'}), timeout=40).read().decode('utf-8', 'replace')
            m = re.search(r'product_id":(\d+)', h)
            if m: return m.group(1)
        except Exception:
            pass
        time.sleep(2 + tentativa * 3)
    return ''
pids = []
for s_ in saida:
    pids.append(pid(s_[0])); time.sleep(0.4)
with open('analise/catalogo/sem-categoria.tsv', 'w', encoding='utf-8') as f:
    for (url, nome, ops), p in zip(saida, pids):
        f.write('\t'.join([p, nome] + ops) + '\n')
from collections import Counter
print(len(saida), 'produtos | sem tipo:', sum(1 for s in saida if not s[2]), '| com franquia:', sum(1 for s in saida if len(s[2]) > 1), '| sem id:', sum(1 for p in pids if not p))
print(Counter(o for s in saida for o in s[2][1:2]).most_common(20))
