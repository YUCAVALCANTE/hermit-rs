# Hermit.rs: renderiza a estação Nacre e os personagens em img/estacao/*.webp.
# Preparar: python3.11 -m venv /tmp/bl && /tmp/bl/bin/pip install bpy==5.0.1 pillow
# Usar:     /tmp/bl/bin/python ferramentas/arte/gerar_estacao.py [setores | boot | hermit | pecas | amigos | fundos | capa]
import os, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from facetas import *
import bichos
from setores import SETORES, VIVA, laje, fundo, capa
from PIL import Image

SAIDA = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'img', 'estacao'); os.makedirs(SAIDA, exist_ok=True)
RASCUNHO = float(os.environ.get('RASCUNHO', 1))  # RASCUNHO=.5 renderiza menor, para conferir rápido


def grava(nome, w, h, amostras=56, q=84, **k):
    t = os.path.join(tempfile.gettempdir(), f'he-{nome}.png'); render(t, int(w * RASCUNHO), int(h * RASCUNHO), max(12, int(amostras * RASCUNHO)), **k)
    Image.open(t).save(os.path.join(SAIDA, nome + '.webp'), quality=q, method=6); print('ok', nome, flush=True)


def palco():
    """sol frio vindo da superfície, lâmpada de cobre de um lado e contraluz petróleo"""
    luz(-3.5, -5, 5, 420, 2.2, '#FFE6CC'); luz(5, -2.5, 2, 130, 3, '#7FD0E0'); luz(1.5, 5, 5, 420, 2, '#9FE4F0')


def quadro_hermit(): camera((-1.2, -9, 2.6), (.03, 0, 1.13), 3.5)


def hermit():
    for nome, fn in (('hermit-corpo', lambda: (bichos.concha(), bichos.corpo(), bichos.preso(bichos.janela, 14, 0))), ('hermit-garra-e', lambda: bichos.garra('e')), ('hermit-garra-d', lambda: bichos.garra('d'))):
        limpa(); fn(); palco(); quadro_hermit(); grava(nome, 720, 672, 64, 86)


def pecas(so=None):
    for nome, (fn, ax, az, esc, gira, modo) in bichos.PECAS.items():
        if so and nome != so: continue
        limpa(); bichos.concha(); bichos.corpo()
        for o in bpy.data.objects: o.is_holdout = True
        if modo == 'topo': grupo(fn, ax, bichos.CY + .12, az, esc, rot=(0, .35, 0))
        else: bichos.preso(fn, ax, az, esc, gira=gira, vista=bool(modo))
        palco(); quadro_hermit(); grava('peca-' + nome, 720, 672, 40, 84)


def amigos():
    for nome, fn, cz, larg, g in (('torque', bichos.torque, .98, 3.0, -24), ('echo', bichos.echo, 1.08, 3.55, 0), ('rivet', bichos.rivet, .98, 2.75, -30)):
        limpa(); grupo(fn, gira=g); palco(); camera((0, -9, 2.8), (.0, 0, cz), larg); grava(nome, 480, 448, 56, 86)


def quadro_setor(): camera((4.2, -9, 6.6), (0, 0, .72), 6.55)


def setor(nome):
    limpa(sum(map(ord, nome))); laje(viva=VIVA[nome]); SETORES[nome](); palco(); quadro_setor(); grava('setor-' + nome, 760, 640, 56, 84)


def fundos():
    """o mar em volta da máquina, um por ato; mesma câmera dos setores"""
    for a in (1, 2, 3, 4): limpa(a * 5); fundo(a); luz(-4, -5, 9, 700, 4, '#D8F0EE'); luz(5, 4, 6, 240, 3, '#7FD0E0'); camera((4.2, -9, 6.6), (0, 0, .72), 8.0); grava(f'fundo-{a}', 1000, 780, 40, 74, transparente=False, mundo=.35)


def capa_estacao():
    limpa(11); capa(); luz(-6, -4, 14, 3200, 7, '#D5EFEF', (2, 6, 0)); luz(9, 14, 10, 500, 5, '#7FD0E0', (2, 6, 1)); camera((1.2, -10.5, 3.6), (1.2, 6, 1.9), lente=38); grava('capa', 1920, 1000, 56, 80, mundo=.4)
    NEVOA['ini'] = None


GRUPOS = dict(fundos=fundos, capa=capa_estacao, hermit=hermit, pecas=pecas, amigos=amigos)

if __name__ == '__main__':
    for a in sys.argv[1:] or ['setores', *GRUPOS]:
        if a == 'setores': [setor(s) for s in SETORES]
        elif a in SETORES: setor(a)
        else: GRUPOS[a]()
