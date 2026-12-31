# Hermit.rs

**Aprenda Rust do zero consertando as máquinas da estação Nacre.**
Jogo educacional gratuito e open source da [Code Fauna](https://yucavalcante.com/code-fauna/): Rust e engenharia de software, em português e inglês.

Jogar: **https://yucavalcante.com/hermit-rs/**

## Como funciona

O Hermit, um caranguejo-ermitão com uma concha modular, cuida das máquinas da estação. Cada setor ensina uma parte do Rust:

| Ato | Setores |
| --- | --- |
| I · Primeiros sistemas | 01 Boot, 02 Control, 03 Machinery |
| II · Posse e memória | 04 Ownership, 05 Borrowing, 06 Lifetimes |
| III · Montagem e protocolos | 07 Assembly, 08 Protocols, 09 Recovery |
| IV · Engenharia | 10 Parallel, 11 Cargo, 12 Engineer |

São 77 missões de quatro tipos:

- **Lição**: explica um conceito com programas curtos e a saída real de cada um, e termina com uma pergunta.
- **Reparo**: contexto, previsão (o que o compilador vai dizer?), conserto na oficina, transferência (o mesmo conceito numa situação nova) e resultado.
- **Desafio**: o reparo sem a etapa de previsão.
- **Projetos**: dois projetos em três partes, montados como desafios que se acumulam: o inventário da estação (setor 09) e a central de alertas (setor 12).
- **Treino guiado**: exercícios curtos de completar lacunas e de montar linhas na ordem, conferidos na hora no navegador (sem Playground). Fica entre as lições e os reparos dos setores 04 a 11, para o salto até a oficina não ser grande demais.

Cada pergunta de uma missão feita entra numa revisão espaçada: o **treino de 3 minutos** traz de volta as perguntas em 1, 3, 7, 15 e 30 dias (errar traz de volta no dia seguinte). A meta diária é opcional, e a sequência de dias aceita um dia de folga. Quem já programa pode fazer um **diagnóstico rápido**, que abre os setores até o primeiro erro sem marcar nada como feito.

Cada setor completo dá uma peça para a **concha do Hermit** (só enfeite, dá para escolher o que aparece). Quem conclui todas as missões emite um **certificado de conclusão** para imprimir ou salvar em PDF. Quem está logado na conta Code Fauna pode emiti-lo com **código de validação e QR code**: o banco confere o progresso salvo na conta antes de emitir, e qualquer pessoa confere o código em [yucavalcante.com/code-fauna/validar/](https://yucavalcante.com/code-fauna/validar/). As peças comuns (`/code-fauna/js/certificado.js` e o gerador de QR code) vêm do repositório da coleção; o guia é o `docs/certificados.md` de lá. Sem login, o certificado continua saindo, mas sem código.

Não há vidas nem cronômetro. As pistas têm três níveis e uma solução aparece depois da primeira tentativa. O selo de um setor vem quando todas as missões estão feitas e as transferências certas. Quem já programa pode abrir todos os setores de uma vez.

## Compilação de verdade

O código da oficina é compilado no [Rust Playground](https://play.rust-lang.org/), o serviço público do projeto Rust (decisão 0006 do hub da Code Fauna). Só o código vai, sem cookies nem dados da pessoa, e o jogo pede confirmação antes do primeiro envio. Os testes de cada missão são acrescentados ao código com um token aleatório, e o resultado é classificado em erro de compilação, resultado incorreto, pânico ou aprovado. Toda a camada de execução fica em `js/motor.js`.

## Conta a partir da segunda missão

A primeira missão é livre (o progresso fica no navegador). Para continuar, a pessoa entra com Google, GitHub ou Microsoft e o progresso vai para o Supabase, na mesma conta Code Fauna do Coral.py e do Silk.web. A tabela e as regras de acesso estão em `supabase/esquema.sql`.

## Estatísticas anônimas

Para saber onde as pessoas travam, o jogo envia eventos anônimos (missão aberta ou concluída, acerto ou erro, tentativas, pistas, idioma) para a tabela `eventos`, a mesma do Coral.py, com `jogo = 'rs'`. Não vai código, nome, e-mail nem identificador. Respeita Do Not Track e Global Privacy Control, não roda em localhost e pode ser desligado no rodapé. Veja `js/metricas.js` e `privacidade.html`.

## Estrutura

```
index.html            página do jogo (CSP sem scripts nem estilos inline)
css/hermit.css        identidade visual (grafite, ferrugem, cobre, petróleo, areia)
js/arte.js            Hermit, Torque, Echo, Rivet, o mapa e as cenas (monta as imagens de img/estacao/)
ferramentas/arte/      geram essas imagens em 3D facetado com o Blender (gerar_estacao.py)
js/audio.js           efeitos sonoros sintetizados (sem som ambiente)
js/motor.js           envio ao Rust Playground e classificação do resultado
js/nuvem.js           login e progresso na nuvem
js/erros.js           explicação em PT e EN dos erros mais comuns do compilador
js/metricas.js        estatísticas anônimas (desligáveis)
js/jogo.js            mapa, setores, missões e progresso
js/textos.js          textos da interface em PT e EN
js/dados.js           GERADO a partir de conteudo/ (não edite à mão)
conteudo/mundos/      os 12 setores em JSON
conteudo/codigo/      o código Rust de cada missão (inicial, oculto, solução, exemplos)
ferramentas/gerar.py  confere cada missão com o rustc e gera js/dados.js
ferramentas/gerar_paginas.py  gera o texto lido pelos buscadores no index.html e as páginas setores/<id>/
ferramentas/gerar_og.js       gera img/og.png, a imagem de compartilhamento
setores/              GERADO: uma página por setor, com as lições (não edite à mão)
testes/e2e.js         joga o jogo no Chromium com o Playground simulado pelo rustc local
```

## Rodar localmente

```
python3 -m http.server 8000      # abra http://localhost:8000/
python3 ferramentas/gerar.py     # depois de mudar algo em conteudo/ (precisa do rustc 1.97.0)
node testes/e2e.js http://localhost:8000/   # precisa do Playwright e do rustc
```

## Licenças

- Código: [AGPL-3.0](LICENSE).
- Conteúdo das missões e arte original: [CC BY-NC-SA 4.0](LICENSE-CONTEUDO).
- Nomes e logos: [política de marca da Code Fauna](https://github.com/YUCAVALCANTE/code-fauna/blob/main/MARCA.md).
- Fontes Space Grotesk e JetBrains Mono: SIL Open Font License (`fontes/`).

Rust é marca da Rust Foundation. O Hermit.rs não é um projeto oficial do Rust.

---

**English.** Hermit.rs teaches Rust from zero: you repair the machines of the Nacre station by reading real programs, predicting what the compiler will say and fixing the code. 12 sectors, 77 missions, PT/EN, no lives, optional sign-in. Code is compiled on the public Rust Playground. Code under AGPL-3.0, content under CC BY-NC-SA 4.0.
