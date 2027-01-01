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
await b.close();
console.log(`${oks} conferências ok, ${falhas} falharam`);
process.exit(falhas ? 1 : 0);
