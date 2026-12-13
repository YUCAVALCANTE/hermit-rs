#!/usr/bin/env python3
"""Gera o texto que o Google lê sem rodar o jogo: o bloco estático do index.html
(h1, o que o curso ensina, os 12 setores, dados estruturados Course) e uma página
por setor em setores/<id>/index.html, com as lições e os exemplos reais, e a ementa
do curso inteiro em ementa/index.html.

Lê js/dados.js (gerado por ferramentas/gerar.py), então rode gerar.py antes.

Uso:
  python3 ferramentas/gerar_paginas.py              # gera
  python3 ferramentas/gerar_paginas.py --verificar  # falha se algo estiver desatualizado
"""
import html
import json
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = 'https://yucavalcante.com/hermit-rs/'
TITULO = 'Curso de Rust grátis em português, jogando · Hermit.rs'
DESCRICAO = ('Aprenda Rust do zero, grátis e em português, consertando a estação Nacre: '
             '12 setores e {n} missões com o compilador de verdade, de variáveis a threads.')

# Como as pessoas procuram cada assunto (título de cada página de setor).
ASSUNTO = {
    'boot': 'Variáveis e tipos em Rust',
    'control': 'if, else e loops em Rust',
    'machinery': 'Funções e testes em Rust',
    'ownership': 'Ownership em Rust',
    'borrowing': 'Borrowing e referências em Rust',
    'lifetimes': 'Lifetimes em Rust',
    'assembly': 'Structs, enums e match em Rust',
    'protocols': 'Traits, generics e iteradores em Rust',
    'recovery': 'Option, Result e tratamento de erros em Rust',
    'parallel': 'Threads e concorrência em Rust',
    'cargo': 'Módulos, Cargo e HashMap em Rust',
    'engineer': 'Projeto final em Rust',
}
TIPOS = {'licao': 'Lição', 'reparo': 'Reparo', 'desafio': 'Desafio', 'guiado': 'Treino guiado'}

e = lambda s: html.escape(str(s), quote=True)


def ler_dados():
    with open(os.path.join(RAIZ, 'js', 'dados.js'), encoding='utf-8') as f:
        txt = f.read()
    return json.loads(txt[txt.index('=') + 1:].strip().rstrip(';'))


def bloco_index(dados):
    mundos = dados['mundos']
    n = sum(len(m['missoes']) for m in mundos)
    itens = ''.join(
        f'\n      <li><a href="setores/{m["id"]}/">Setor {m["numero"]:02d} · {e(m["nome"]["pt"])}</a>: {e(m["tema"]["pt"])}</li>'
        for m in mundos)
    estatico = f'''<div class="estatico">
    <h1>Curso de Rust grátis em português, jogando</h1>
    <p class="lead">O Hermit.rs ensina Rust do zero: você conserta as máquinas da estação Nacre lendo programas de verdade, prevendo o que o compilador vai dizer e corrigindo o código. São 12 setores e {n} missões, de variáveis a threads, com o compilador oficial do Rust e explicações em português de cada erro.</p>
    <h2>Os 12 setores do curso</h2>
    <ol>{itens}
    </ol>
    <h2>Para quem é</h2>
    <p>Para quem nunca programou e para quem já programa em outra linguagem e quer aprender Rust. É gratuito, open source, sem anúncios e funciona no navegador do computador ou do celular. Não precisa instalar nada nem criar conta.</p>
    <p><a href="ementa/">Ver a ementa completa, com todas as missões</a></p>
    <p><a href="#/">Começar o curso</a></p>
  </div>'''
    curso = {
        '@context': 'https://schema.org',
        '@type': 'Course',
        'name': 'Curso de Rust grátis em português · Hermit.rs',
        'description': DESCRICAO.format(n=n),
        'url': URL,
        'inLanguage': ['pt-BR', 'en'],
        'isAccessibleForFree': True,
        'educationalLevel': 'Iniciante',
        'teaches': ['Rust', 'ownership e borrowing', 'tratamento de erros', 'concorrência', 'engenharia de software'],
        'image': URL + 'img/og.png',
        'provider': {'@type': 'Organization', 'name': 'Code Fauna', 'url': 'https://yucavalcante.com/code-fauna/'},
        'author': {'@type': 'Person', 'name': 'Yury Cavalcante', 'url': 'https://yucavalcante.com/'},
        'offers': {'@type': 'Offer', 'price': 0, 'priceCurrency': 'BRL', 'category': 'Free'},
        'hasCourseInstance': {'@type': 'CourseInstance', 'courseMode': 'Online', 'courseWorkload': 'PT10H'},
        'syllabusSections': [{'@type': 'Syllabus', 'name': f'Setor {m["numero"]:02d}: {m["nome"]["pt"]}', 'description': m['tema']['pt']} for m in mundos],
    }
    ld = '<script type="application/ld+json">\n' + json.dumps(curso, ensure_ascii=False, indent=1) + '\n</script>'
    return n, estatico, ld


def pagina_setor(m, anterior, proximo, total_mundos):
    assunto = ASSUNTO[m['id']]
    titulo = f'{assunto}: aula grátis com exercícios · Hermit.rs'
    licoes = [x for x in m['missoes'] if x['tipo'] == 'licao']
    primeiro = licoes[0]['slides'][0]['texto']['pt'] if licoes else m['tema']['pt']
    desc = re.sub(r'\s+', ' ', f'{assunto}, grátis e em português: {primeiro}')
    if len(desc) > 155:
        desc = desc[:152].rsplit(' ', 1)[0] + '…'
    corpo = ''
    for x in licoes:
        corpo += f'\n    <section>\n      <h2>{e(x["titulo"]["pt"])}</h2>'
        for s in x['slides']:
            corpo += f'\n      <p>{e(s["texto"]["pt"])}</p>'
            if s.get('codigo'):
                corpo += f'\n      <pre class="codigo" tabindex="0"><code>{e(s["codigo"])}</code></pre>'
                if s.get('saida'):
                    corpo += f'\n      <div class="saida"><p class="rotulo">Saída do programa</p><pre>{e(s["saida"])}</pre></div>'
        corpo += '\n    </section>'
    missoes = ''.join(f'\n      <li>{TIPOS[x["tipo"]]}: {e(x["titulo"]["pt"])}</li>' for x in m['missoes'])
    nav = ''
    if anterior:
        nav += f'<a href="../{anterior["id"]}/">&lt; Setor {anterior["numero"]:02d} · {e(anterior["nome"]["pt"])}</a>'
    if proximo:
        nav += f'<a href="../{proximo["id"]}/">Setor {proximo["numero"]:02d} · {e(proximo["nome"]["pt"])} &gt;</a>'
    url = f'{URL}setores/{m["id"]}/'
    return f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>{e(titulo)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:title" content="{e(titulo)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{URL}img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../../img/icone.svg" type="image/svg+xml">
<link rel="stylesheet" href="../../css/hermit.css">
</head>
<body>
<header class="topo">
  <div class="topo-int">
    <a class="voltar-cf" href="/code-fauna/"><span aria-hidden="true">&lt;</span> Code Fauna</a>
    <a class="marca" href="../../"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="../../img/icone.svg#i"/></svg><span><strong>Hermit.rs</strong><small>curso de Rust grátis</small></span></a>
  </div>
</header>
<main id="principal" class="pagina-setor">
  <article>
    <p class="sobre">Setor {m["numero"]:02d} de {total_mundos} · {e(m["nome"]["pt"])}</p>
    <h1>{e(assunto)}: aula grátis com exercícios</h1>
    <p class="lead">{e(m["tema"]["pt"])}. Esta é a parte de leitura do setor; no jogo, você pratica com perguntas, exercícios de completar e reparos conferidos pelo compilador do Rust.</p>
    <p class="linha-botoes"><a class="b-pri" href="../../#/ir/{m["id"]}">Jogar este setor</a><a class="b-sec" href="../../#/">Começar do zero</a></p>{corpo}
    <section>
      <h2>Missões do setor</h2>
      <ol>{missoes}
      </ol>
      <p class="linha-botoes"><a class="b-pri" href="../../#/ir/{m["id"]}">Jogar este setor</a></p>
    </section>
    <nav class="nav-setores" aria-label="Outros setores">{nav}</nav>
    <p><a href="../../ementa/">Ver a ementa completa do curso</a></p>
  </article>
</main>
<footer class="rodape">
  <div class="rodape-int">
    <span>Hermit.rs · parte da Code Fauna · código AGPL-3.0, conteúdo CC BY-NC-SA 4.0</span>
    <nav aria-label="Rodapé"><a href="../../privacidade.html">Privacidade</a><a href="https://github.com/YUCAVALCANTE/hermit-rs" rel="noopener">Código-fonte</a></nav>
  </div>
</footer>
</body>
</html>
'''


def pagina_ementa(mundos, n):
    url = f'{URL}ementa/'
    titulo = 'Ementa do curso de Rust grátis · Hermit.rs'
    desc = f'Ementa completa do Hermit.rs, curso de Rust grátis em português: {len(mundos)} setores e {n} missões, de variáveis a ownership, traits, erros e threads.'
    corpo = ''
    for m in mundos:
        ms = ''.join(f'<li>{TIPOS[x["tipo"]]}: {e(x["titulo"]["pt"])}</li>' for x in m['missoes'])
        corpo += f'''
    <section aria-labelledby="s{m["numero"]}">
      <h2 id="s{m["numero"]}">Setor {m["numero"]:02d} · {e(m["nome"]["pt"])}</h2>
      <p>{e(m["tema"]["pt"][0].upper() + m["tema"]["pt"][1:])}.</p>
      <ol>{ms}</ol>
      <p><a href="../setores/{m["id"]}/">Ler a aula: {e(ASSUNTO[m["id"]])}</a> · <a href="../#/ir/{m["id"]}">Jogar este setor</a></p>
    </section>'''
    ld = {'@context': 'https://schema.org', '@type': 'Course', 'name': 'Curso de Rust grátis em português · Hermit.rs',
          'description': desc, 'url': url, 'inLanguage': ['pt-BR', 'en'], 'isAccessibleForFree': True, 'educationalLevel': 'Iniciante',
          'provider': {'@type': 'Organization', 'name': 'Code Fauna', 'url': 'https://yucavalcante.com/code-fauna/'},
          'syllabusSections': [{'@type': 'Syllabus', 'name': f'Setor {m["numero"]:02d}: {m["nome"]["pt"]}', 'description': m['tema']['pt'],
                                'url': f'{URL}setores/{m["id"]}/'} for m in mundos]}
    return f'''<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'; object-src 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>{e(titulo)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:title" content="{e(titulo)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{URL}img/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="pt_BR">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../img/icone.svg" type="image/svg+xml">
<link rel="stylesheet" href="../css/hermit.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
</head>
<body>
<header class="topo">
  <div class="topo-int">
    <a class="voltar-cf" href="/code-fauna/"><span aria-hidden="true">&lt;</span> Code Fauna</a>
    <a class="marca" href="../"><svg viewBox="0 0 64 64" aria-hidden="true"><use href="../img/icone.svg#i"/></svg><span><strong>Hermit.rs</strong><small>curso de Rust grátis</small></span></a>
  </div>
</header>
<main id="principal" class="pagina-setor">
  <article>
    <p class="sobre">Hermit.rs · Ementa</p>
    <h1>Ementa do curso de Rust grátis</h1>
    <p class="lead">O Hermit.rs ensina Rust do zero: você conserta as máquinas da estação Nacre lendo programas de verdade, prevendo o que o compilador vai dizer e corrigindo o código. São {len(mundos)} setores e {n} missões, com o compilador oficial do Rust e explicações em português de cada erro.</p>
    <p><strong>Para quem é:</strong> quem nunca programou e quem já programa em outra linguagem e quer aprender Rust. Grátis, open source, em português e inglês, com certificado com código de validação para quem conclui com uma conta.</p>
    <p class="linha-botoes"><a class="b-pri" href="../#/">Começar o curso</a></p>{corpo}
    <p class="linha-botoes"><a class="b-pri" href="../#/">Começar o curso</a></p>
  </article>
</main>
<footer class="rodape">
  <div class="rodape-int">
    <span>Hermit.rs · parte da Code Fauna · código AGPL-3.0, conteúdo CC BY-NC-SA 4.0</span>
    <nav aria-label="Rodapé"><a href="../privacidade.html">Privacidade</a><a href="https://github.com/YUCAVALCANTE/hermit-rs" rel="noopener">Código-fonte</a></nav>
  </div>
</footer>
</body>
</html>
'''


def trocar(texto, marca, novo):
    a, b = f'<!-- {marca}:inicio -->', f'<!-- {marca}:fim -->'
    i, j = texto.index(a) + len(a), texto.index(b)
    return texto[:i] + '\n' + novo + '\n' + texto[j:]


def main():
    verificar = '--verificar' in sys.argv
    dados = ler_dados()
    mundos = dados['mundos']
    arquivos = {}
    n, estatico, ld = bloco_index(dados)
    caminho = os.path.join(RAIZ, 'index.html')
    with open(caminho, encoding='utf-8') as f:
        idx = f.read()
    novo = trocar(trocar(idx, 'estatico', '  ' + estatico), 'dados', ld)
    novo = re.sub(r'(<meta name="description" content=")[^"]*(">)', lambda mt: mt.group(1) + e(DESCRICAO.format(n=n)) + mt.group(2), novo)
    novo = re.sub(r'(<meta property="og:description" content=")[^"]*(">)', lambda mt: mt.group(1) + e(DESCRICAO.format(n=n)) + mt.group(2), novo)
    arquivos[caminho] = novo
    for i, m in enumerate(mundos):
        arquivos[os.path.join(RAIZ, 'setores', m['id'], 'index.html')] = pagina_setor(
            m, mundos[i - 1] if i else None, mundos[i + 1] if i + 1 < len(mundos) else None, len(mundos))
    arquivos[os.path.join(RAIZ, 'ementa', 'index.html')] = pagina_ementa(mundos, n)
    ruins = []
    for c, t in arquivos.items():
        atual = open(c, encoding='utf-8').read() if os.path.exists(c) else None
        if atual == t:
            continue
        if verificar:
            ruins.append(os.path.relpath(c, RAIZ))
        else:
            os.makedirs(os.path.dirname(c), exist_ok=True)
            with open(c, 'w', encoding='utf-8') as f:
                f.write(t)
    if ruins:
        print('Páginas desatualizadas (rode python3 ferramentas/gerar_paginas.py):', ', '.join(ruins))
        sys.exit(1)
    print(f'Páginas ok: index.html, ementa e {len(mundos)} setores.' if verificar else f'Gerado: index.html, ementa e {len(mundos)} páginas de setor.')


if __name__ == '__main__':
    main()
