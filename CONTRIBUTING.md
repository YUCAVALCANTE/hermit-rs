# Como contribuir

1. Abra uma issue contando o que quer mudar (erro de conteúdo, tradução, missão nova, acessibilidade).
2. Faça um fork, crie uma branch com nome descritivo e mande um pull request para a `main`.
3. Mudou algo em `conteudo/`? Rode `python3 ferramentas/gerar.py` com o rustc 1.97.0 e inclua o `js/dados.js` gerado. O gerador recusa missões em que o código inicial não falha do jeito descrito ou a solução não passa.
4. O check `conteudo` do CI precisa passar.

Regras de conteúdo: todo texto em português e inglês; exatamente uma opção certa por pergunta; nada de exemplos com dados pessoais; linguagem simples, pensada para quem nunca programou.

Ao contribuir, você concorda em licenciar o código sob AGPL-3.0 e o conteúdo sob CC BY-NC-SA 4.0.
