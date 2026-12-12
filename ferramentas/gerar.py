#!/usr/bin/env python3
"""Gera js/dados.js a partir de conteudo/ e confere cada missão com o rustc.

Para cada missão de reparo:
  - código inicial + testes ocultos precisa FALHAR do jeito declarado em "falhaInicial"
    (compilacao, resultado ou execucao);
  - solução + testes ocultos precisa compilar, rodar e passar;
  - a previsão mostra o diagnóstico ou a saída reais;
  - o trecho da transferência precisa se comportar como a opção correta diz ("esperado").
Para cada lição, os exemplos rodam de verdade e a saída aparece na tela.

Uso:
  python3 ferramentas/gerar.py              # gera js/dados.js
  python3 ferramentas/gerar.py --verificar  # falha se js/dados.js estiver desatualizado

O texto dos diagnósticos depende da versão do rustc: use a mesma versão do CI (RUST_VERSAO).
"""
import json
import os
import re
import subprocess
import sys
import tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CONTEUDO = os.path.join(RAIZ, 'conteudo')
SAIDA = os.path.join(RAIZ, 'js', 'dados.js')
RUST_VERSAO = '1.97.0'
TOKEN = '__TOKEN__'
TIPOS = {'licao', 'reparo', 'desafio'}
erros = []


def falha(msg):
    erros.append(msg)


def ler(caminho):
    with open(caminho, encoding='utf-8') as f:
        return f.read()


def rodar(codigo):
    """Compila e roda como o Rust Playground faria (src/main.rs, edição 2021)."""
    with tempfile.TemporaryDirectory() as d:
        os.makedirs(os.path.join(d, 'src'))
        with open(os.path.join(d, 'src', 'main.rs'), 'w', encoding='utf-8') as f:
            f.write(codigo)
        c = subprocess.run(['rustc', '--edition', '2021', '-A', 'dead_code', 'src/main.rs', '-o', 'programa'],
                           cwd=d, capture_output=True, text=True)
        if c.returncode != 0:
            return {'compilou': False, 'stderr': c.stderr, 'stdout': '', 'ok': False}
        r = subprocess.run([os.path.join(d, 'programa')], cwd=d, capture_output=True, text=True, timeout=20)
        return {'compilou': True, 'stderr': r.stderr.replace(c.stderr, ''), 'stdout': r.stdout, 'ok': r.returncode == 0, 'avisos': c.stderr}


def limpar_panico(stderr):
    # O número da thread muda a cada execução; tirar deixa o dados.js reproduzível.
    stderr = re.sub(r"thread '([^']*)' \(\d+\) panicked", r"thread '\1' panicked", stderr)
    linhas = [l for l in stderr.split('\n') if not l.startswith('note: run with `RUST_BACKTRACE')]
    return '\n'.join(linhas).strip()


def classificar(r):
    if not r['compilou']:
        return 'compilacao'
    if r['ok'] and TOKEN in r['stdout']:
        return 'aprovado'
    if 'HERMIT_FALHA:' in r['stderr']:
        return 'resultado'
    return 'execucao'


def texto_bilingue(obj, onde):
    if not isinstance(obj, dict) or not obj.get('pt') or not obj.get('en'):
        falha(f'{onde}: falta texto em pt ou en')


def conferir_opcoes(bloco, onde):
    texto_bilingue(bloco.get('texto') or bloco.get('pergunta'), onde + '.pergunta')
    opcoes = bloco.get('opcoes', [])
    if len(opcoes) < 2:
        falha(f'{onde}: precisa de pelo menos 2 opções')
    if sum(1 for o in opcoes if o.get('certa')) != 1:
        falha(f'{onde}: precisa de exatamente 1 opção certa')
    for i, o in enumerate(opcoes):
        texto_bilingue(o, f'{onde}.opcoes[{i}]')
    texto_bilingue(bloco.get('explicacao'), onde + '.explicacao')


def resultado_programa(r):
    """Resumo mostrado ao jogador para um programa de exemplo/previsão."""
    if not r['compilou']:
        return {'tipo': 'compilacao', 'texto': r['stderr'].strip()}
    if r['ok']:
        return {'tipo': 'saida', 'texto': r['stdout'].rstrip()}
    return {'tipo': 'panico', 'texto': (r['stdout'].rstrip() + '\n' + limpar_panico(r['stderr'])).strip()}


def gerar_licao(m, pasta):
    onde = m['id']
    for i, s in enumerate(m.get('slides', [])):
        texto_bilingue(s.get('texto'), f'{onde}.slides[{i}]')
        if s.get('arquivo'):
            codigo = ler(os.path.join(pasta, s['arquivo']))
            r = rodar(codigo)
            if not r['ok']:
                falha(f'{onde}: exemplo {s["arquivo"]} precisa compilar e rodar')
            s['codigo'] = codigo.rstrip()
            s['saida'] = r['stdout'].rstrip()
            del s['arquivo']
    p = m['pergunta']
    conferir_opcoes(p, onde + '.pergunta')
    if p.get('arquivo'):
        codigo = ler(os.path.join(pasta, p['arquivo']))
        p['codigo'] = codigo.rstrip()
        p['resultado'] = resultado_programa(rodar(codigo))
        esperado = p.get('esperado')
        if esperado and esperado != p['resultado']['tipo']:
            falha(f'{onde}: a pergunta esperava "{esperado}" e o programa deu "{p["resultado"]["tipo"]}"')
        del p['arquivo']


def gerar_reparo(m, pasta):
    onde = m['id']
    for campo in ('briefing', 'objetivo', 'pistas', 'solucaoComentario', 'transferencia', 'estado'):
        if campo not in m:
            falha(f'{onde}: falta o campo {campo}')
            return
    texto_bilingue(m['objetivo'], onde + '.objetivo')
    texto_bilingue(m['solucaoComentario'], onde + '.solucaoComentario')
    texto_bilingue(m['estado'].get('antes'), onde + '.estado.antes')
    texto_bilingue(m['estado'].get('depois'), onde + '.estado.depois')
    for i, l in enumerate(m['briefing']):
        texto_bilingue(l, f'{onde}.briefing[{i}]')
    for i, l in enumerate(m['pistas']):
        texto_bilingue(l, f'{onde}.pistas[{i}]')
    inicial = ler(os.path.join(pasta, 'inicial.rs'))
    oculto = ler(os.path.join(pasta, 'oculto.rs'))
    solucao = ler(os.path.join(pasta, 'solucao.rs'))
    if TOKEN not in oculto:
        falha(f'{onde}: oculto.rs precisa imprimir {TOKEN}')
    chaves = set(re.findall(r'HERMIT_FALHA:(\w+)', oculto))
    for k in chaves:
        if k not in m.get('falhas', {}):
            falha(f'{onde}: falta o texto de falhas.{k}')
        else:
            texto_bilingue(m['falhas'][k], f'{onde}.falhas.{k}')

    r_ini = rodar(inicial + oculto)
    tipo_ini = classificar(r_ini)
    if tipo_ini != m.get('falhaInicial'):
        falha(f'{onde}: o código inicial dá "{tipo_ini}", mas falhaInicial diz "{m.get("falhaInicial")}"')
    r_sol = rodar(solucao + oculto)
    if classificar(r_sol) != 'aprovado':
        falha(f'{onde}: a solução não passa nos testes ocultos ({classificar(r_sol)})\n{r_sol["stderr"]}')

    m['codigo'] = {'inicial': inicial, 'oculto': oculto, 'solucao': solucao}

    if m['tipo'] == 'reparo':
        conferir_opcoes(m.get('previsao', {}), onde + '.previsao')
        caminho_prev = os.path.join(pasta, 'previsao.rs')
        if os.path.exists(caminho_prev):
            prev = ler(caminho_prev)
            m['previsao']['codigo'] = prev.rstrip()
            m['previsao']['resultado'] = resultado_programa(rodar(prev))
        else:
            if tipo_ini != 'compilacao':
                falha(f'{onde}: sem previsao.rs, o código inicial precisa dar erro de compilação')
            m['previsao']['codigo'] = inicial.rstrip()
            m['previsao']['resultado'] = {'tipo': 'compilacao', 'texto': r_ini['stderr'].strip()}

    t = m['transferencia']
    conferir_opcoes(t, onde + '.transferencia')
    caminho_t = os.path.join(pasta, 'transferencia.rs')
    if os.path.exists(caminho_t):
        codigo = ler(caminho_t)
        t['codigo'] = codigo.rstrip()
        r = rodar(codigo)
        t['resultado'] = resultado_programa(r)
        esperado = t.get('esperado')
        if esperado not in ('saida', 'compilacao', 'panico'):
            falha(f'{onde}: transferencia.esperado deve ser saida, compilacao ou panico')
        elif esperado != t['resultado']['tipo']:
            falha(f'{onde}: a transferência esperava "{esperado}" e o programa deu "{t["resultado"]["tipo"]}"')


def main():
    verificar = '--verificar' in sys.argv
    versao = subprocess.run(['rustc', '--version'], capture_output=True, text=True).stdout.strip()
    if RUST_VERSAO not in versao:
        print(f'Aviso: use rustc {RUST_VERSAO} (encontrado: {versao}); os diagnósticos podem mudar.')
    pasta_mundos = os.path.join(CONTEUDO, 'mundos')
    mundos = []
    ids = set()
    for nome in sorted(os.listdir(pasta_mundos)):
        if not nome.endswith('.json'):
            continue
        mundo = json.loads(ler(os.path.join(pasta_mundos, nome)))
        texto_bilingue(mundo.get('nome'), nome + '.nome')
        texto_bilingue(mundo.get('tema'), nome + '.tema')
        for m in mundo['missoes']:
            if m['id'] in ids:
                falha(f'id repetido: {m["id"]}')
            ids.add(m['id'])
            if m.get('tipo') not in TIPOS:
                falha(f'{m["id"]}: tipo inválido')
                continue
            texto_bilingue(m.get('titulo'), m['id'] + '.titulo')
            pasta = os.path.join(CONTEUDO, 'codigo', m['id'])
            if m['tipo'] == 'licao':
                gerar_licao(m, pasta)
            else:
                gerar_reparo(m, pasta)
        mundos.append(mundo)

    if erros:
        print('Problemas no conteúdo:')
        for e in erros:
            print(' -', e)
        sys.exit(1)

    dados = {'versaoRustc': RUST_VERSAO, 'mundos': mundos}
    js = ('// Gerado por ferramentas/gerar.py a partir de conteudo/. Não edite à mão.\n'
          'window.HERMIT_DADOS = ' + json.dumps(dados, ensure_ascii=False, indent=1) + ';\n')
    if verificar:
        atual = ler(SAIDA) if os.path.exists(SAIDA) else ''
        if atual != js:
            print('js/dados.js está desatualizado: rode python3 ferramentas/gerar.py')
            sys.exit(1)
        print(f'Conteúdo ok: {len(mundos)} mundos, {len(ids)} missões, dados.js em dia.')
        return
    with open(SAIDA, 'w', encoding='utf-8') as f:
        f.write(js)
    print(f'Gerado js/dados.js: {len(mundos)} mundos, {len(ids)} missões.')


if __name__ == '__main__':
    main()
