// Teste de ponta a ponta do Hermit.rs no Chromium (Playwright).
// O Rust Playground é simulado com o rustc local, e o Supabase com um cliente falso:
// nada sai da máquina. Uso: node testes/e2e.js [url] [pasta-de-capturas]
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const URL_BASE = process.argv[2] || 'http://localhost:8765/';
const CAPTURAS = process.argv[3] || '';

function compilarLocal(codigo) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hermit-'));
  const src = path.join(dir, 'main.rs');
  fs.writeFileSync(src, codigo);
  const inicio = '   Compiling playground v0.0.1 (/playground)\n';
  try {
    execFileSync('rustc', ['--edition', '2021', '-A', 'dead_code', '-A', 'unused', '-o', path.join(dir, 'p'), src], { stdio: 'pipe' });
  } catch (e) {
    const diag = String(e.stderr).split(src).join('src/main.rs');
    return { success: false, exitDetail: 'exit status: 101', stdout: '', stderr: inicio + diag + '\nerror: could not compile `playground` (bin "playground")' };
  }
  const rodando = inicio + '    Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.50s\n     Running `target/debug/playground`\n';
  try {
    const out = execFileSync(path.join(dir, 'p'), { stdio: 'pipe' });
    return { success: true, exitDetail: '', stdout: String(out), stderr: rodando };
  } catch (e) {
    return { success: false, exitDetail: 'exit status: 101', stdout: String(e.stdout), stderr: rodando + String(e.stderr) };
  }
}

const SUPABASE_FALSO = `
window.__login = [];
window.supabase = { createClient() {
  const sess = localStorage.getItem('teste-sessao') ? { user: { id: 'u1', email: 'pessoa@exemplo.com', user_metadata: { name: 'Pessoa Teste' }, app_metadata: { provider: 'github' } } } : null;
  const tab = { select() { return tab; }, eq() { return tab; }, maybeSingle: async () => ({ data: null, error: null }), upsert: async (l) => { window.__upsert = l; return { error: null }; } };
  return {
    auth: {
      getSession: async () => ({ data: { session: sess } }),
      onAuthStateChange() {},
      signInWithOAuth: async (o) => { window.__login.push(o); },
      signOut: async () => {}
    },
    from() { return tab; },
    rpc: async () => ({ error: null })
  };
} };`;

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 } });
  const erros = [];
  const page = await ctx.newPage();
  page.on('pageerror', (e) => erros.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') erros.push('console: ' + m.text()); });
  await page.addInitScript(SUPABASE_FALSO);
  const cors = { 'access-control-allow-origin': '*' };
  await page.route('https://mssudkzjvzbbdnlwnxso.supabase.co/auth/v1/settings', (r) => r.fulfill({ contentType: 'application/json', headers: cors, body: JSON.stringify({ external: { google: true, github: true, azure: true } }) }));
  await page.route('https://play.rust-lang.org/execute', async (r) => {
    const corpo = JSON.parse(r.request().postData());
    r.fulfill({ contentType: 'application/json', headers: cors, body: JSON.stringify(compilarLocal(corpo.code)) });
  });
  const shot = async (nome) => { if (CAPTURAS) await page.screenshot({ path: path.join(CAPTURAS, nome + '.png') }); };
  const ok = (cond, msg) => { if (!cond) throw new Error('Falhou: ' + msg); console.log('ok -', msg); };
  const certa = (expr) => page.evaluate((e) => {
    const [w, m, campo] = e.split('.');
    const x = window.HERMIT_DADOS.mundos[Number(w)].missoes[Number(m)];
    return x[campo].opcoes.findIndex((o) => o.certa);
  }, expr);

  await page.goto(URL_BASE);
  // 1. Boas-vindas com os botões de login
  await page.waitForSelector('.modal .b-login:not([disabled])');
  const provs = await page.$$eval('.modal .b-login', (b) => b.map((x) => x.textContent.trim()));
  ok(provs.some((p) => /Google/.test(p)) && provs.some((p) => /GitHub/.test(p)) && provs.some((p) => /Microsoft/.test(p)), 'boas-vindas mostra Google, GitHub e Microsoft: ' + provs.join(' | '));
  await shot('01-boas-vindas');
  await page.click('.modal .b-login.gh');
  const login = await page.evaluate(() => window.__login[0]);
  ok(login.provider === 'github' && login.options.redirectTo.startsWith('http'), 'login GitHub usa redirectTo da página');
  await page.click('text=Jogar sem conta');
  ok(!(await page.$('.modal')), 'Jogar sem conta fecha o diálogo');
  ok(await page.$eval('#voltar-cf', (a) => a.getAttribute('href')) === '/code-fauna/', 'botão < Code Fauna aponta para /code-fauna/');
  await shot('02-mapa');
  ok((await page.$$('.mundo-cartao')).length === 12, '12 setores no mapa');
  ok((await page.$$('.mundo-cartao.trancado')).length === 11, 'só o primeiro setor aberto');

  // 2. Primeira lição
  await page.click('text=Começar do zero');
  await page.waitForSelector('.painel .texto-slide');
  await shot('03-licao');
  for (let i = 0; i < 8; i++) {
    const b = await page.$('[data-acao="slide"][data-v="1"]');
    if (!b) break;
    await b.click();
  }
  await page.click('text=Ir para a pergunta');
  await page.check('input[name="q-licao"][value="' + (await certa('0.0.pergunta')) + '"]');
  await page.click('text=Confirmar resposta');
  ok(await page.$('.retorno.ok'), 'resposta certa mostra retorno positivo');
  await page.click('text=Ver resultado');
  ok(await page.$('.conclusao'), 'lição concluída');
  ok(await page.evaluate(() => !!window.HermitJogo.estado().feitas['boot-programa']), 'progresso salvo');
  await page.goto(URL_BASE + '#/setor/' + (await page.evaluate(() => window.HERMIT_DADOS.mundos[0].id)));
  await page.waitForSelector('.missao-item');
  ok(/min/.test((await page.$$eval('.missao-item .lado', (l) => l.map((e) => e.textContent))).join(' ')), 'lista de missões mostra o tempo estimado');
  ok(await page.isVisible('#b-continuar'), 'botão Continuar aparece depois da primeira missão');

  // 3. Primeiro reparo com compilação simulada
  await page.goto(URL_BASE + '#/missao/boot-ligar');
  await page.waitForSelector('.painel');
  await page.click('text=Prever o resultado');
  await page.check('input[name="q-previsao"][value="' + (await certa('0.3.previsao')) + '"]');
  await page.click('text=Confirmar resposta');
  ok(await page.$('.saida.erro'), 'previsão mostra o diagnóstico real');
  await shot('04-previsao');
  await page.click('text=Ir para a oficina');
  await page.click('text=Verificar com o compilador');
  await page.waitForSelector('.modal');
  ok(/Rust Playground/.test(await page.textContent('.modal')), 'pede consentimento antes de enviar código');
  await page.click('text=Entendi, pode compilar');
  await page.waitForSelector('#resultado-oficina .retorno', { timeout: 30000 });
  ok(await page.$('#resultado-oficina .retorno.alerta'), 'código inicial falha na compilação');
  ok(await page.$('#resultado-oficina .explica .explica-item'), 'erro do compilador vem explicado em português');
  await page.click('text=Verificar com o compilador');
  await page.waitForFunction(() => document.querySelector('#resultado-oficina .ajuda-hermit'), null, { timeout: 30000 });
  ok(true, 'depois de duas tentativas o Hermit oferece pista');
  await page.click('text=Pedir uma pista');
  ok((await page.$$('.pistas li')).length === 1, 'pista 1 aparece');
  await shot('05-oficina-erro');
  await page.click('text=Ver uma solução');
  await page.click('text=Copiar para a oficina');
  await page.click('text=Verificar com o compilador');
  await page.waitForSelector('#resultado-oficina .retorno.ok', { timeout: 30000 });
  ok(true, 'solução aprovada pelo compilador');
  await shot('06-aprovado');
  await page.click('text=Próximo: transferência');
  await page.check('input[name="q-transf"][value="' + (await certa('0.3.transferencia')) + '"]');
  await page.click('text=Confirmar resposta');
  await page.click('text=Ver resultado');
  await page.waitForSelector('.conclusao');
  await shot('07-resultado');

  // 4. Ajustes, idioma e modo livre
  await page.click('#b-ajustes');
  await page.click('[data-acao="idioma"][data-v="en"]');
  ok(await page.evaluate(() => document.documentElement.lang) === 'en', 'troca para inglês');
  await page.click('[data-acao="idioma"][data-v="pt"]');
  await page.keyboard.press('Escape');
  await page.goto(URL_BASE + '#/');
  await page.click('[data-acao="livre"]');
  ok((await page.$$('.mundo-cartao.trancado')).length === 0, 'Já programo abre todos os setores');
  await page.click('[data-acao="abrir-setor"][data-v="ownership"]');
  await page.waitForSelector('.missoes');
  await shot('08-setor');

  // 5. Celular
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(URL_BASE + '#/missao/boot-tipos');
  await page.waitForSelector('.painel');
  await shot('09-celular');
  const largura = await page.evaluate(() => document.documentElement.scrollWidth);
  ok(largura <= 390, 'sem rolagem horizontal no celular (' + largura + ')');

  ok(erros.length === 0, 'sem erros no console' + (erros.length ? ': ' + erros.join(' / ') : ''));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
