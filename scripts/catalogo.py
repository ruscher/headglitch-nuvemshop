"""Leitura do catálogo exportado da Nuvemshop (CSV ';' em latin-1, uma linha por variação)."""
import csv
import io
from collections import OrderedDict


def ler(caminho):
    texto = open(caminho, 'rb').read().decode('latin-1')
    linhas = list(csv.reader(io.StringIO(texto), delimiter=';'))
    return linhas[0], linhas[1:]


def produtos(cabecalho, linhas):
    """Agrupa as linhas por produto; a 1ª linha de cada produto traz nome, categorias etc."""
    i = {c: n for n, c in enumerate(cabecalho)}
    grupos = OrderedDict()
    for l in linhas:
        grupos.setdefault(l[i['Identificador URL']], []).append(l)
    return i, grupos


def escrever(caminho, cabecalho, linhas):
    buf = io.StringIO()
    csv.writer(buf, delimiter=';', lineterminator='\n').writerows([cabecalho] + linhas)
    open(caminho, 'wb').write(buf.getvalue().encode('latin-1'))
