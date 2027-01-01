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
    rpc: async (nome, p) => {
      if (nome !== 'emitir_certificado') return { error: null };
      // Como o banco: só emite se o progresso salvo na conta tiver as 77 missões.
      const feitos = window.__upsert ? Object.keys(window.__upsert.dados.feitas || {}).length : 0;
      if (feitos < 77) return { data: null, error: { message: 'curso_incompleto', details: JSON.stringify({ feitos, minimo: 77 }) } };
      return { data: { codigo: 'CF-HRS-7K3Q-92XM', nome: p.p_nome.trim(), jogo: 'rs', curso_pt: 'Hermit.rs', curso_en: 'Hermit.rs', emitido_em: '2026-12-12T15:00:00Z', url: 'https://yucavalcante.com/code-fauna/validar/?c=CF-HRS-7K3Q-92XM' }, error: null };
    }
  };
} };`;

// Peças comuns do hub (/code-fauna/js/), que não existem neste repositório.
// O ajudante falso segue a mesma interface do js/certificado.js do hub.
const CERTIFICADO_FALSO = `
window.CodeFaunaCertificado = {
  cargaHoraria(jogo) { return { rs: 10 }[jogo] || null; },
  async emitir(sb, jogo, nome) {
    const r = await sb.rpc('emitir_certificado', { p_jogo: jogo, p_nome: nome });
    if (r.error) {
      const e = Object.assign(new Error(r.error.message), { motivo: r.error.message });
      try { Object.assign(e, JSON.parse(r.error.details)); } catch (x) {}
      throw e;
    }
    return r.data;
  },
  qrSvg(codigo, o) { return '<svg role="img" aria-label="' + ((o && o.alt) || codigo) + '" viewBox="0 0 10 10"><rect width="10" height="10" fill="#000"/></svg>'; }
};`;
async function pecasDoHub(ctx) {
  await ctx.route('**/code-fauna/js/vendor/qrcode.js', (r) => r.fulfill({ contentType: 'text/javascript', body: '' }));
  await ctx.route('**/code-fauna/js/certificado.js', (r) => r.fulfill({ contentType: 'text/javascript', body: CERTIFICADO_FALSO }));
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 } });
  await pecasDoHub(ctx);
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
  await page.waitForFunction(() => window.__login[0]); // o jogo consulta os provedores antes de chamar o login
  const login = await page.evaluate(() => window.__login[0]);
  ok(login.provider === 'github' && login.options.redirectTo.startsWith('http'), 'login GitHub usa redirectTo da página');
  await page.click('text=Começar pela primeira missão');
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
    if (await page.$('[data-chave^="palpite"][data-acao="confirmar"]')) { await page.click('.opcoes.saidas .opcao'); await page.click('text=Confirmar resposta'); }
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

  // 4b. Treino guiado: lacunas e montar linhas, conferidos no navegador
  await page.goto(URL_BASE + '#/missao/ownership-treino');
  await page.waitForSelector('.painel');
  await page.click('.painel [data-acao="avancar"]');
  const ex = (n) => page.evaluate((i) => window.HERMIT_DADOS.mundos.find((m) => m.id === 'ownership').missoes.find((x) => x.id === 'ownership-treino').exercicios[i], n);
  const e0 = await ex(0);
  await page.selectOption('select.lacuna[data-k="0"]', String(1 - e0.lacunas[0].certa));
  await page.click('[data-acao="conferir-ex"]');
  ok(await page.$('select.lacuna.errada'), 'lacuna errada fica marcada');
  await page.selectOption('select.lacuna[data-k="0"]', String(e0.lacunas[0].certa));
  await page.click('[data-acao="conferir-ex"]');
  ok(await page.$('#retorno-ex .retorno.ok'), 'lacuna certa aprovada na hora, sem Playground');
  await shot('10-lacunas');
  await page.click('[data-acao="proximo-ex"]');
  const e1 = await ex(1);
  for (let k = 0; k < e1.lacunas.length; k++) await page.selectOption('select.lacuna[data-k="' + k + '"]', String(e1.lacunas[k].certa));
  await page.click('[data-acao="conferir-ex"]');
  await page.click('[data-acao="proximo-ex"]');
  const e2 = await ex(2);
  // Ordena com os botões de subir, como uma pessoa faria pelo teclado.
  for (let alvo = 0; alvo < e2.linhas.length; alvo++) {
    const atuais = await page.$$eval('.linha-montar code', (l) => l.map((c) => c.textContent));
    let pos = atuais.indexOf(e2.linhas[alvo], alvo);
    while (pos > alvo) { await page.click('.montar li:nth-child(' + (pos + 1) + ') [data-v="-1"]'); pos--; }
  }
  await shot('11-montar');
  await page.click('[data-acao="conferir-ex"]');
  ok(await page.$('#retorno-ex .retorno.ok'), 'linhas montadas na ordem certa');
  await page.click('[data-acao="concluir"]');
  await page.waitForSelector('.conclusao');
  ok(await page.evaluate(() => (window.HermitJogo.estado().feitas['ownership-treino'] || {}).xp === 30), 'treino guiado concluído com XP cheio');

  // 4c. Revisão espaçada: cartões das missões feitas, treino de 3 minutos e meta diária
  ok(await page.evaluate(() => Object.keys(window.HermitJogo.estado().revisao).includes('boot-ligar:previsao')), 'missão feita vira cartão de revisão');
  await page.evaluate(() => { const r = window.HermitJogo.estado().revisao; Object.values(r).forEach((c) => { c.proxima = 0; }); });
  await page.goto(URL_BASE + '#/');
  await page.waitForSelector('.pratica');
  ok(/revisar/.test(await page.textContent('.pratica')), 'mapa mostra perguntas prontas para revisar');
  await page.click('.pratica [data-acao="treino"]');
  await page.waitForSelector('.treino .opcoes');
  const nCartoes = await page.evaluate(() => Math.min(5, Object.keys(window.HermitJogo.estado().revisao).length));
  for (let i = 0; i < nCartoes; i++) {
    await page.check('input[name="q-treino"] >> nth=0');
    await page.click('[data-acao="confirmar-treino"]');
    await page.click('[data-acao="proximo-cartao"]');
  }
  await page.waitForSelector('.treino .conclusao');
  await shot('12-treino');
  ok(await page.evaluate(() => Object.values(window.HermitJogo.estado().revisao).some((c) => c.proxima > Date.now())), 'treino reagenda os cartões');
  await page.click('#b-ajustes');
  await page.click('[data-acao="meta"][data-v="2"]');
  await page.keyboard.press('Escape');
  await page.goto(URL_BASE + '#/');
  await page.waitForSelector('.meta-hoje');
  ok(/de 2/.test(await page.textContent('.meta-hoje')), 'meta diária aparece no mapa');
  await shot('13-pratica');

  // 4d. Diagnóstico para quem já programa (navegador novo, sem progresso)
  const ctx2 = await browser.newContext();
  await pecasDoHub(ctx2);
  await ctx2.addInitScript(() => { localStorage.setItem('hermit-rs-v1', JSON.stringify({ v: 1, idioma: 'pt', bemvindo: true, feitas: {}, codigo: {} })); });
  await ctx2.route('**/js/vendor/supabase.js', (r) => r.abort());
  const p2 = await ctx2.newPage();
  await p2.goto(URL_BASE + '#/');
  await p2.click('[data-acao="diagnostico"]');
  await p2.waitForSelector('.treino .opcoes');
  for (let i = 0; i < 2; i++) {
    const id = ['control-if', 'machinery-funcoes'][i];
    await p2.check('input[name="q-diag"][value="' + (await p2.evaluate((x) => window.HERMIT_DADOS.mundos.flatMap((m) => m.missoes).find((q) => q.id === x).pergunta.opcoes.findIndex((o) => o.certa), id)) + '"]');
    await p2.click('[data-acao="confirmar-diag"]');
  }
  await p2.click('[data-acao="nao-sei-diag"]');
  await p2.waitForSelector('.treino .conclusao');
  ok(await p2.evaluate(() => window.HermitJogo.estado().inicio === 4 && Object.keys(window.HermitJogo.estado().feitas).length === 0), 'diagnóstico abre setores sem marcar missões como feitas');
  await p2.goto(URL_BASE + '#/');
  ok((await p2.$$('.mundo-cartao.trancado')).length === 8, 'diagnóstico abre os setores 01 a 04 (começar pelo 04)');
  // Página de setor (lida pelo Google) leva direto ao setor no jogo
  await p2.goto(URL_BASE + 'setores/recovery/');
  ok(/Option, Result/.test(await p2.textContent('h1')) && (await p2.$$('pre.codigo')).length >= 3, 'página do setor tem título da busca e exemplos');
  await p2.click('text=Jogar este setor >> nth=0');
  await p2.waitForSelector('.missoes');
  ok(await p2.evaluate(() => location.hash) === '#/setor/recovery', 'Jogar este setor abre o setor no jogo');
  await ctx2.close();

  // 4e. Concha modular e certificado (curso inteiro concluído)
  const ctx3 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await pecasDoHub(ctx3);
  await ctx3.route('**/js/vendor/supabase.js', (r) => r.abort());
  const p3 = await ctx3.newPage();
  await p3.goto(URL_BASE + '#/');
  await p3.evaluate(() => {
    const feitas = {};
    window.HERMIT_DADOS.mundos.forEach((m) => m.missoes.forEach((x) => { feitas[x.id] = { xp: x.xp, transf: true }; }));
    localStorage.setItem('hermit-rs-v1', JSON.stringify({ v: 1, idioma: 'pt', bemvindo: true, feitas, codigo: {}, concluidoEm: Date.UTC(2026, 11, 12, 15) }));
  });
  await p3.reload();
  await p3.waitForSelector('[data-acao="certificado"]');
  ok(await p3.$('.capa [data-acao="concha"]'), 'mapa oferece a concha do Hermit');
  await p3.click('.capa [data-acao="concha"]');
  await p3.waitForSelector('.pecas');
  ok((await p3.$$('.pecas li.ganha')).length === 12 && (await p3.$$('.concha-hermit .peca')).length === 12, 'concha mostra as 12 peças conquistadas');
  await p3.click('[data-acao="peca"][data-v="cargo"]');
  ok((await p3.$$('.concha-hermit .peca')).length === 11 && await p3.evaluate(() => window.HermitJogo.estado().ocultas.includes('cargo')), 'dá para guardar uma peça');
  if (CAPTURAS) await p3.screenshot({ path: path.join(CAPTURAS, '14-concha.png') });
  await p3.goto(URL_BASE + '#/certificado');
  await p3.waitForSelector('#nome-cert');
  await p3.fill('#nome-cert', 'Pessoa de Teste');
  ok((await p3.textContent('#cert-nome')) === 'Pessoa de Teste' && /77 missões/.test(await p3.textContent('.certificado')), 'certificado com nome e as 77 missões');
  ok((await p3.textContent('.cert-carga')) === 'Carga horária: 10 horas', 'certificado mostra a carga horária do curso');
  ok(await p3.$('.cert-sem-codigo') && !(await p3.$('.cert-codigo')) && /Entre com a sua conta/.test(await p3.textContent('#cert-val')), 'sem login: certificado sem código e convite para entrar');
  if (CAPTURAS) await p3.screenshot({ path: path.join(CAPTURAS, '15-certificado.png'), fullPage: true });
  await ctx3.close();

  // 4f. Certificado com código de validação (logado, curso concluído)
  const ctx4 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await pecasDoHub(ctx4);
  await ctx4.addInitScript(SUPABASE_FALSO);
  await ctx4.route('https://mssudkzjvzbbdnlwnxso.supabase.co/auth/v1/settings', (r) => r.fulfill({ contentType: 'application/json', headers: cors, body: JSON.stringify({ external: { google: true, github: true, azure: true } }) }));
  const p4 = await ctx4.newPage();
  const erros4 = [];
  p4.on('pageerror', (e) => erros4.push(e.message));
  await p4.goto(URL_BASE + '#/');
  await p4.evaluate(() => {
    const feitas = {};
    window.HERMIT_DADOS.mundos.forEach((m) => m.missoes.forEach((x) => { feitas[x.id] = { xp: x.xp, transf: true }; }));
    localStorage.setItem('teste-sessao', '1');
    localStorage.setItem('sb-teste-auth-token', '1');
    localStorage.setItem('hermit-rs-v1', JSON.stringify({ v: 1, idioma: 'pt', bemvindo: true, consentiu: true, feitas, codigo: {}, concluidoEm: Date.UTC(2026, 11, 12, 15) }));
  });
  await p4.goto(URL_BASE + '#/certificado');
  await p4.reload();
  await p4.waitForSelector('[data-acao="emitir-cert"]');
  await p4.fill('#nome-cert', 'A');
  await p4.click('[data-acao="emitir-cert"]');
  ok(/2 a 80/.test(await p4.textContent('#cert-status')), 'nome curto não emite');
  await p4.fill('#nome-cert', 'Pessoa de Teste ');
  await p4.click('[data-acao="emitir-cert"]');
  await p4.waitForSelector('.cert-codigo');
  ok((await p4.textContent('.cert-codigo')) === 'CF-HRS-7K3Q-92XM' && !!(await p4.$('.cert-qr svg')) && /code-fauna[/]validar/.test(await p4.textContent('.cert-confira')), 'certificado emitido com código, QR code e endereço do validador');
  ok(await p4.evaluate(() => Object.keys(window.__upsert.dados.feitas).length === 77), 'progresso enviado à conta antes de emitir');
  await p4.fill('#nome-cert', 'Outra Pessoa');
  ok(!(await p4.$('.cert-codigo')) && /nome mudou/.test(await p4.textContent('#cert-val')), 'nome trocado esconde o código até emitir de novo');
  await p4.fill('#nome-cert', 'Pessoa de Teste');
  ok(!!(await p4.$('.cert-codigo')), 'voltando ao nome emitido, o código reaparece');
  await p4.reload();
  await p4.waitForSelector('.cert-codigo');
  ok(true, 'código continua no certificado depois de recarregar');
  if (CAPTURAS) await p4.screenshot({ path: path.join(CAPTURAS, '16-certificado-validado.png'), fullPage: true });
  ok(erros4.length === 0, 'sem erros na emissão' + (erros4.length ? ': ' + erros4.join(' / ') : ''));
  await ctx4.close();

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
