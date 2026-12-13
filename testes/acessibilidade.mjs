// Auditoria automática de acessibilidade do Hermit.rs com axe-core (regras WCAG 2.0, 2.1 e 2.2 A/AA e boas práticas).
// Abre as telas do jogo no Chromium, no computador, num celular emulado e numa tela de 320 px, e confere também
// rolagem horizontal (reflow) e alvos de toque menores que 24 px (links no meio do texto são exceção da WCAG 2.5.8).
// Não substitui teste com leitor de tela nem com pessoas. Detalhes em ACESSIBILIDADE.md.
//
// Uso, com o jogo servido localmente (python -m http.server 8000):
//   npm i --no-save playwright axe-core
//   node testes/acessibilidade.mjs [http://localhost:8000/]
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = process.argv[2] || 'http://localhost:8000/';
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

let problemas = 0;
async function auditar(p, nome) {
  await p.waitForTimeout(300);
  await p.addScriptTag({ content: AXE });
  const v = await p.evaluate(async tags => (await axe.run(document, { runOnly: { type: 'tag', values: tags } })).violations.map(x => `${x.impact} ${x.id}: ${x.nodes.slice(0, 3).map(n => n.target.join(' ')).join(', ')}`), TAGS);
  const sobra = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const pequenos = await p.evaluate(() => [...document.querySelectorAll('button,a,summary,input,select,[role=button],[role=tab]')].filter(e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && s.visibility !== 'hidden' && (r.width < 24 || r.height < 24) && !e.closest('p, li, td, dd, figcaption') && !(e.tagName === 'INPUT' && e.closest('label')); }).map(e => (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 30)));
  const erros = [...v, ...(sobra > 0 ? [`rolagem horizontal de ${sobra}px`] : []), ...pequenos.map(x => `alvo menor que 24px: ${x}`)];
  problemas += erros.length;
  console.log(`${erros.length ? '✗' : '✓'} ${nome}`); erros.forEach(e => console.log('    ' + e));
}
// O jogo sem rede de terceiros: CDNs (Supabase, fontes) ficam de fora, como quem joga sem conta.
async function novaPagina(b, opts) {
  const ctx = await b.newContext({ ...opts, bypassCSP: true });
  await ctx.route(u => !u.href.startsWith(BASE), r => r.abort());
  const p = await ctx.newPage();
  p.on('pageerror', e => { problemas++; console.log('    erro de JavaScript: ' + e.message); });
  return p;
}
const MODOS = [['computador', { viewport: { width: 1280, height: 900 } }], ['celular', devices['iPhone 13']], ['320 px', { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true }]];

// Avança pela missão: "Continuar" quando houver, senão escolhe a primeira opção.
async function avancar(p, vezes) {
  for (let i = 0; i < vezes; i++) {
    const b = await p.$('main [data-acao=avancar]:not([disabled]), main [data-acao=proximo-cartao]:not([disabled])');
    if (b) { await b.click(); await p.waitForTimeout(150); continue; }
    const op = await p.$('main [data-acao=escolher]:not([disabled])');
    if (op) { await op.click(); await p.waitForTimeout(150); continue; }
    break;
  }
}
const clicar = (p, sel) => p.locator(sel + ':visible').first().click();
const fecharModal = async p => { const f = await p.$('[data-acao=fechar-modal]'); if (f) { await f.click(); await p.waitForTimeout(200); } };

const b = await chromium.launch();
for (const [modo, opts] of MODOS) {
  console.log(`\n== ${modo}`);
  const p = await novaPagina(b, opts);
  await p.goto(BASE); await p.waitForTimeout(1200);
  if (await p.$('.modal, [role=dialog]')) await auditar(p, 'boas-vindas (login ou jogar sem conta)');
  await fecharModal(p); await auditar(p, 'estação (mapa)');
  await clicar(p, '[data-acao=abrir-setor]'); await p.waitForTimeout(500); await auditar(p, 'setor');
  await clicar(p, '[data-acao=abrir-missao]'); await p.waitForTimeout(500); await auditar(p, 'missão: início');
  await avancar(p, 4); await auditar(p, 'missão: exercício');
  await p.goto(BASE); await p.waitForTimeout(800); await fecharModal(p);
  if (await p.$('[data-acao=diagnostico]')) { await clicar(p, '[data-acao=diagnostico]'); await p.waitForTimeout(500); await auditar(p, 'diagnóstico "já sei um pouco"'); }
  await p.goto(BASE); await p.waitForTimeout(800); await fecharModal(p);
  if (await p.$('[data-acao=concha]')) { await clicar(p, '[data-acao=concha]'); await p.waitForTimeout(500); await auditar(p, 'concha (configurações)'); await fecharModal(p); }
  for (const pg of ['privacidade.html', 'termos.html', 'ementa/', 'setores/ownership/']) {
    await p.goto(BASE + pg); await p.waitForTimeout(500); await auditar(p, pg);
  }
}
await b.close();
console.log(problemas ? `\n${problemas} problema(s) de acessibilidade.` : '\nNenhum problema encontrado.');
process.exit(problemas ? 1 : 0);
