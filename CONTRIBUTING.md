# Como contribuir

1. Abra uma issue contando o que quer mudar (erro de conteúdo, tradução, missão nova, acessibilidade).
2. Faça um fork, crie uma branch com nome descritivo e mande um pull request para a `main`.
3. Mudou algo em `conteudo/`? Rode `python3 ferramentas/gerar.py` com o rustc 1.97.0 e depois `python3 ferramentas/gerar_paginas.py`, e inclua o `js/dados.js`, o `index.html` e as páginas de `setores/` gerados. O gerador recusa missões em que o código inicial não falha do jeito descrito ou a solução não passa. Se o número de missões mudar, atualize também o `minimo` do curso `rs` em `certificado_cursos` (SQL no repositório da coleção), senão o certificado com código deixa de ser emitido.
   - Treino guiado (`"tipo": "guiado"`): cada exercício aponta para um arquivo `.rs`. Em `lacunas`, marque cada lacuna com `__0__`, `__1__`… e liste as opções com o índice da certa; o gerador confere que a resposta certa roda e que cada opção errada muda o resultado. Em `montar`, ponha as linhas a ordenar entre `//>>` e `//<<`; o gerador confere que trocar duas linhas vizinhas muda o resultado, para não existir outra ordem também certa.
4. O check `conteudo` do CI precisa passar.

Regras de conteúdo: todo texto em português e inglês; exatamente uma opção certa por pergunta; nada de exemplos com dados pessoais; linguagem simples, pensada para quem nunca programou.

Ao contribuir, você concorda em licenciar o código sob AGPL-3.0 e o conteúdo sob CC BY-NC-SA 4.0.
