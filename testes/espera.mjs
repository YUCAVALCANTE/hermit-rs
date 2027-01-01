// O gesto de quem espera (js/espera.js): aparece com a pessoa parada, some sozinho, para na terceira vez,
// não aparece enquanto ela mexe na tela, com uma janela aberta nem para quem pede menos movimento.
// Confere também o palpite, a primeira pergunta de cada lição.
// Uso: node testes/espera.mjs http://localhost:8000/   (servidor na raiz do repositório)
import { createRequire } from 'module';

const { chromium } = createRequire(import.meta.url)('playwright');
const BASE = (process.argv[2] || 'http://localhost:8000/').replace(/\/?$/, '/');
let oks = 0, falhas = 0;
const ok = (c, m) => { if (c) oks++; else { falhas++; console.log('  FALHOU:', m); } };
const b = await chromium.launch();
async function abrir(ms, opcoes = {}, prefs = {}) {
  const p = await (await b.newContext({ locale: 'pt-BR', ...opcoes })).newPage();
  await p.addInitScript(ms => {
    window.ESPERA_MS = ms; window.OIS = 0;
    addEventListener('DOMContentLoaded', () => new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => { if (n.classList?.contains('oi')) window.OIS++; }))).observe(document.body, { childList: true, subtree: true }));
  }, ms);
  await p.goto(BASE); await p.locator('.modal [data-acao]', { hasText: /primeira missão/ }).click();
  if (prefs.movimento) {
    // o botão é redesenhado quando o login termina de carregar, e um clique bem nessa hora se perde: tenta de novo
    const opcao = p.locator('[data-acao=movimento][data-v=' + prefs.movimento + ']');
    for (let i = 0; i < 5 && !await opcao.isVisible(); i++) { await p.locator('#b-ajustes').click(); await opcao.waitFor({ timeout: 1000 }).catch(() => {}); }
    await opcao.click(); await p.keyboard.press('Escape');
  }
  await p.evaluate(() => { location.hash = '#/missao/boot-programa'; }); await p.locator('.painel .texto-slide').waitFor();
  return p;
}
await Promise.all([
  (async () => {
    const p = await abrir(700);
    await p.locator('.oi').waitFor({ timeout: 5000 }); ok(await p.locator('.oi').textContent() === 'Oi!', 'o bicho diz oi');
    ok(await p.locator('.oi').getAttribute('aria-hidden') === 'true', 'o leitor de tela não é interrompido');
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'o gesto não cria rolagem lateral');
    await p.waitForTimeout(9500); ok(await p.evaluate(() => window.OIS) === 3, `três gestos e para (${await p.evaluate(() => window.OIS)})`);
    ok(await p.locator('.oi, .acena').count() === 0, 'o gesto some sozinho');
  })(),
  (async () => {
    const p = await abrir(1500);
    for (let i = 0; i < 8; i++) { await p.keyboard.press('Shift'); await p.waitForTimeout(550); }
    ok(await p.evaluate(() => window.OIS) === 0, 'quem está mexendo na tela não vê o gesto');
    await p.evaluate(() => { const d = document.createElement('dialog'); document.body.append(d); d.showModal(); });
    await p.waitForTimeout(3500); ok(await p.evaluate(() => window.OIS) === 0, 'com uma janela aberta, nada de gesto');
  })(),
  (async () => { const p = await abrir(400, { reducedMotion: 'reduce' }); await p.waitForTimeout(2500); ok(await p.evaluate(() => window.OIS) === 0, 'com movimento reduzido, nada de gesto'); })(),
  (async () => { const p = await abrir(400, {}, { movimento: 'reduzido' }); await p.waitForTimeout(2500); ok(await p.evaluate(() => document.body.classList.contains('sem-movimento') && window.OIS === 0), 'nem para quem reduziu o movimento nos ajustes do jogo'); })(),
  (async () => {
    // a primeira pergunta chega em até dois cliques: um palpite sobre a saída do exemplo
    const p = await abrir(60000);
    let cliques = 0; while (!await p.locator('[data-acao=confirmar]').count() && cliques < 6) { await p.locator('.painel [data-acao=slide][data-v="1"]').click(); cliques++; }
    ok(cliques <= 2, `a primeira pergunta chega em ${cliques} clique(s)`);
    ok(await p.locator('.painel .saida').count() === 0, 'a saída não aparece antes do palpite');
    await p.locator('[data-acao=confirmar]').click(); ok(await p.locator('.aviso-escolha:not([hidden])').count() === 1, 'confirmar sem escolher avisa');
    const certa = await p.evaluate(() => window.HERMIT_DADOS.mundos[0].missoes[0].slides[1].saida), op = await p.locator('.saidas .opcao span').allTextContents();
    ok(op.length === 3 && op.includes(certa), 'três opções, uma delas é a saída real');
    await p.locator('.saidas .opcao').nth(op.findIndex(x => x !== certa)).click(); await p.locator('[data-acao=confirmar]').click();
    ok(await p.locator('.opcao.certa').innerText() === certa && await p.locator('.painel .saida').count() === 1, 'errar mostra a certa e a saída real');
    await p.locator('.painel [data-acao=slide][data-v="1"]').click(); ok(/3/.test(await p.locator('.slide-cont').innerText()) && !/errad|quase/i.test(await p.locator('.fala .balao').innerText()), 'e a lição segue, sem carregar o erro');
    await p.locator('.painel [data-acao=slide][data-v="-1"]').click(); ok(await p.locator('.opcao.errada').count() === 1, 'ao voltar, o palpite continua respondido');
    const falta = await p.evaluate(() => window.HERMIT_DADOS.mundos.flatMap(m => m.missoes).filter(m => m.slides?.length > 2 && !m.slides[1].palpite).map(m => m.id)); ok(!falta.length, 'toda lição de três partes ou mais tem um palpite: ' + falta);
  })(),
]);
// os sons do jogo e a voz do bicho têm controles separados, e o bicho anda no mapa até o lugar da vez
{
  const abre = async (opcoes = {}, de) => {
    const p = await (await b.newContext({ locale: 'pt-BR', viewport: { width: 1280, height: 800 }, ...opcoes })).newPage();
    p.erros = []; p.on('pageerror', e => p.erros.push(e.message));
    await p.addInitScript(() => { window.TOQUES = 0; for (const c of [OscillatorNode, AudioBufferSourceNode]) { const o = c.prototype.start; c.prototype.start = function (...x) { window.TOQUES++; return o.apply(this, x); }; } });
    await p.goto(BASE);
    await p.evaluate(async ([de]) => {
      const J = u => fetch(u).then(r => r.json());
      const ids = HERMIT_DADOS.mundos.slice(0, 2).flatMap(m => m.missoes.map(x => x.id)); localStorage.setItem('hermit-rs-v1', JSON.stringify({ v: 1, idioma: 'pt', bemvindo: true, feitas: Object.fromEntries(ids.map(x => [x, { em: 1 }])) }));
      if (de) localStorage.setItem('hermit-rs-caminho', HERMIT_DADOS.mundos[0].id);
    }, [de]);
    await p.reload(); await p.locator('.capa-hermit').first().waitFor(); await p.waitForTimeout(700); return p; // espera a conta responder: a tela é redesenhada
  };
  const p = await abre(); const toques = () => p.evaluate(() => window.TOQUES);
  ok(await toques() === 0, 'nada toca antes do primeiro toque');
  const fala = async () => { await p.waitForTimeout(950); await p.evaluate(() => { window.TOQUES = 0; }); await p.locator('.capa-hermit').first().click({ force: true }); return toques(); };
  const toca = async () => { await p.evaluate(() => { window.TOQUES = 0; }); await p.locator('#marca').first().click(); return toques(); };
  const ajusta = async (qual, v) => { const x = p.locator(`[data-acao=${qual}][data-v="${v ? 1 : 0}"]`); if (!await x.isVisible()) await p.locator('#b-ajustes').click(); await x.click(); await p.keyboard.press('Escape'); };
  ok(await fala() > 0 && await toca() > 0, 'clicar no bicho faz ele falar, e os botões têm som');
  await ajusta('som', false); ok(await fala() > 0 && await toca() === 0, 'só o som do bicho ligado');
  await ajusta('somBicho', false); ok(await fala() === 0, 'os dois desligados: silêncio');
  await p.reload(); await p.locator('.capa-hermit').first().waitFor(); ok(await fala() === 0 && await toca() === 0, 'a escolha fica guardada');
  ok(!p.erros.length, `sem erro na página ${p.erros}`);
  for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
    const q = await abre({ viewport }, true), anda = q.locator('.hermit-mapa');
    ok(await q.evaluate(s => document.querySelector(s).getAnimations().length, '.hermit-mapa') === 1 && await q.evaluate(() => localStorage.getItem('hermit-rs-caminho') === HERMIT_DADOS.mundos[0].id), 'o bicho espera o lugar aparecer na tela');
    // anota o começo do caminho: numa máquina lenta, ele pode terminar antes de o teste olhar
    await q.evaluate(() => { window.ANDOU = false; new MutationObserver(l => l.forEach(m => { if (m.target.classList.contains('andando')) window.ANDOU = true; })).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'] }); });
    await q.evaluate(s => document.querySelector(s).parentElement.scrollIntoView({ block: 'center', behavior: 'instant' }), '.hermit-mapa'); await q.waitForTimeout(400);
    ok(await q.evaluate(() => window.ANDOU), 'e então anda até lá'); await q.waitForTimeout(4700);
    ok(await anda.evaluate(x => !x.classList.contains('andando') && !x.getAnimations().length), 'chega e para');
    ok(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `sem rolagem lateral em ${viewport.width}`);
    await q.reload(); await anda.waitFor(); ok(await anda.evaluate(x => !x.getAnimations().length), 'não repete o caminho'); ok(!q.erros.length, `sem erro na página ${q.erros}`);
  }
  const r = await abre({ reducedMotion: 'reduce' }, true); ok(await r.locator('.hermit-mapa').evaluate(x => !x.getAnimations().length), 'com movimento reduzido, já aparece no lugar certo');
}
// o bicho olha para a opção marcada, trabalha enquanto o código roda, e a conquista nova entra com o gesto do jogo
{
  const gestos = (p, id) => p.evaluate(id => document.getAnimations().filter(a => a.id === id).length, id);
  const marca = p => p.evaluate(() => { const o = document.createElement('label'); o.innerHTML = '<input type="radio">'; document.querySelector('main').append(o); o.firstChild.click(); });
  const nova = p => p.evaluate(() => { const el = document.createElement('div'); el.innerHTML = `<div class="retorno"><p class="selo-msg selo-novo"><svg viewBox="0 0 9 9"></svg>x</p></div>`; el.id = 'nova'; (document.querySelector('.painel') || document.body).append(el); return el.getAnimations({ subtree: true }).length; });
  const p = await abrir(60000); await p.waitForTimeout(600); p.on('pageerror', e => ok(false, e.message));
  await marca(p); await p.waitForFunction(() => document.getAnimations().some(a => a.id === 'olha'), null, { timeout: 3000 }).catch(() => {}); ok(await gestos(p, 'olha') === 1, 'o bicho olha para a opção marcada');
  ok(await p.waitForFunction(() => !document.getAnimations().some(a => a.id === 'olha'), null, { timeout: 5000 }).then(() => true, () => false), 'e volta ao normal'); // em volta do próprio corpo: o bicho se inclina, mas não sai do lugar
  await marca(p); await p.waitForFunction(() => document.getAnimations().some(a => a.id === 'olha'), null, { timeout: 3000 }).catch(() => {});
  ok(await p.evaluate(() => { const a = document.getAnimations().find(a => a.id === 'olha'); if (!a) return false; const e = a.effect.target, meio = () => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; }; a.pause(); a.currentTime = 0; const m = meio(); a.currentTime = 500; const d = Math.abs(meio() - m) / e.getBoundingClientRect().width; a.cancel(); return d < 0.2; }), 'sem sair do lugar');
  ok(await nova(p) > 0, 'a conquista nova entra com o gesto dela');
  ok(await p.waitForFunction(() => document.getElementById('nova').getAnimations({ subtree: true }).every(a => a.playState === 'finished'), null, { timeout: 9000 }).then(() => true, () => false), 'uma vez só');
  const trabalha = await p.evaluate(async () => { const conta = () => document.getAnimations().filter(a => a.id === 'trabalha').length, quadro = () => new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f))); let fim; const r = trabalhando(new Promise(f => { fim = f; }), '.fala .personagem'); await quadro(); const durante = conta(); fim(7); return [durante, await r, await quadro().then(conta)]; });
  ok(String(trabalha) === '1,7,0', `trabalha enquanto o código roda e para quando ele responde (${trabalha})`);
  const q = await abrir(60000, { reducedMotion: 'reduce' }); await marca(q); await q.waitForTimeout(60); ok(await gestos(q, 'olha') === 0 && await nova(q) === 0, 'com movimento reduzido, nada se mexe');
}
await b.close();
console.log(`${oks} conferências ok, ${falhas} falharam`);
process.exit(falhas ? 1 : 0);
