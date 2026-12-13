# Acessibilidade do Hermit.rs

Este arquivo registra o que já foi conferido, o que foi corrigido e o que ainda falta. Ele **não é uma declaração de conformidade** com a WCAG: é o registro de uma auditoria automática e de conferências à mão, no mesmo padrão do Silk.web.

## Auditoria automática de 13/12/2026

**Como foi feita:** axe-core 4.14 no Chromium (Playwright), com as regras WCAG 2.0, 2.1 e 2.2 A/AA e as boas práticas do axe. Rodou em três tamanhos: computador (1280 × 900), celular emulado (iPhone 13) e tela estreita de 320 px. Além do axe, o teste confere a rolagem horizontal (reflow, WCAG 1.4.10) e os alvos de toque menores que 24 px (WCAG 2.5.8; links no meio do texto são exceção). O script está em `testes/acessibilidade.mjs` e roda no GitHub a cada envio e a cada pull request (job "acessibilidade"). O teste roda sem rede externa (sem Supabase e sem CDN), como quem joga sem conta.

**Telas auditadas:** boas-vindas (entrar ou jogar sem conta), estação (mapa), setor, missão (início e exercício), diagnóstico "já sei um pouco", concha (configurações), privacidade, termos e uma página de setor (`setores/ownership/`).

### O que foi encontrado e corrigido

Antes das correções: 98 apontamentos somando as telas e os três tamanhos.

| Problema | Critério | Correção |
|---|---|---|
| O botão da marca tinha o nome "Hermit.rs, ir para o mapa", diferente do texto visível "Hermit.rs estação Nacre"; quem usa comando de voz não conseguia acioná-lo pelo que vê | 2.5.3 | O nome acessível passa a ser o próprio texto visível; "ir para o mapa" virou dica (`title`). |
| Os links do rodapé (Privacidade, Termos, Código-fonte) tinham menos de 24 px de altura | 2.5.8 | Altura mínima de 24 px. |
| O seletor de idioma das páginas de privacidade e termos tinha menos de 24 px | 2.5.8 | Altura mínima de 24 px. |
| Nas páginas de setor, os blocos de código com rolagem lateral não recebiam foco pelo teclado | 2.1.1 | Os blocos `<pre>` recebem foco (`tabindex="0"`); mudança no gerador `ferramentas/gerar_paginas.py` e páginas regeradas. |

**Resultado depois das correções:** 0 problemas em todas as telas, nos três tamanhos.

### Conferido à mão

- Teclado: há link "Pular para o conteúdo", e o foco aparece em todos os botões.
- Movimento: as animações do Hermit respeitam "reduzir movimento" do sistema e a opção de movimento do jogo.
- Som: liga e desliga pela concha (configurações) e fica salvo.

## O que ainda falta

1. Leitor de tela de verdade (NVDA, VoiceOver, TalkBack), principalmente o editor de Rust e as lacunas.
2. Teste com pessoas, incluindo quem usa só teclado ou ampliação de tela.
3. Celular real: o teste usa emulação.
4. Compilar Rust depende do Rust Playground e não entra na auditoria automática.

## Como rodar

```
python -m http.server 8000
npm i --no-save playwright axe-core
node testes/acessibilidade.mjs http://localhost:8000/
```
