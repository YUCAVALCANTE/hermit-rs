// A primeira missão é livre; para continuar, a pessoa entra. O que ela já fez sem conta vai junto.
// Supabase simulado (nenhuma requisição real sai daqui). Em localhost a porta fica aberta para os outros testes; aqui ela é fechada.
// Uso: node testes/porta.mjs http://localhost:8765/   (servidor na raiz do repositório)
import { createRequire } from 'module';

const { chromium } = createRequire(import.meta.url)('playwright');
const BASE = (process.argv[2] || 'http://localhost:8765/').replace(/\/?$/, '/');
const CHAVE = 'hermit-rs-v1', PRIMEIRA = 'boot-programa', SEGUNDA = 'boot-variaveis';
let falhas = 0, oks = 0;
const ok = (cond, msg) => { if (cond) oks++; else { falhas++; console.log('  FALHOU:', msg); } };
const b = await chromium.launch();

async function pessoa({ largura = 1280, feitas = [], conta = null, fora = false, semBiblioteca = false, sessao = false } = {}) {
  const ctx = await b.newContext({ viewport: { width: largura, height: 844 }, locale: 'pt-BR', serviceWorkers: 'block' });
  const nuvem = { fora, pedidos: 0 };
  await ctx.route(u => !u.href.startsWith(BASE), r => {
    if (!r.request().url().includes('/auth/v1/settings')) return r.abort();
    nuvem.pedidos++;
    return r.fulfill({ status: nuvem.fora ? 500 : 200, headers: { 'access-control-allow-origin': '*' }, json: { external: { google: true, github: true, azure: true } } });
  });
  if (semBiblioteca) await ctx.route('**/js/vendor/supabase.js', r => r.abort());
  await ctx.addInitScript(({ CHAVE, feitas, conta, semBiblioteca, sessao }) => {
    window.PORTA_FECHADA = true;
    if (location.protocol === 'about:') return;
    if (feitas.length && !localStorage.getItem(CHAVE)) localStorage.setItem(CHAVE, JSON.stringify({ v: 1, idioma: 'pt', bemvindo: true, feitas: Object.fromEntries(feitas.map(x => [x, { em: 1 }])) }));
    if (sessao) localStorage.setItem('sb-teste-auth-token', '{}');
    if (semBiblioteca) return;
    const user = { id: 'u1', app_metadata: { provider: 'azure' }, user_metadata: { name: 'Teste' } };
    const n = window.nuvem = { dados: conta, login: null, gravacoes: [] };
    window.supabase = { createClient: () => ({
      auth: { getSession: async () => ({ data: { session: sessionStorage.getItem('entrou') || sessao ? { user } : null } }), onAuthStateChange() {}, signOut: async () => {}, signInWithOAuth: async x => { n.login = x; return { error: null }; } },
      from: () => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: n.dados && { dados: structuredClone(n.dados) }, error: null }) }) }), upsert: async x => { n.gravacoes.push(structuredClone(x.dados)); return { error: null }; } }),
      rpc: async () => ({}),
    }) };
  }, { CHAVE, feitas, conta, semBiblioteca, sessao });
  const p = await ctx.newPage(); p.setDefaultTimeout(10000);
  p.on('pageerror', e => ok(false, `erro na página: ${e.message}`));
  return { ctx, p, nuvem };
}
const janela = p => p.locator('.modal');
const vai = (p, h) => p.evaluate(x => { location.hash = x; }, h), hash = p => p.evaluate(() => location.hash);
const abre = p => vai(p, '#/missao/' + SEGUNDA);
const guardado = p => p.evaluate(k => Object.keys(JSON.parse(localStorage.getItem(k) || '{}').feitas || {}), CHAVE);

const testes = {
  async primeira() {
    const { ctx, p } = await pessoa(); await p.goto(BASE); await janela(p).waitFor();
    await p.getByRole('button', { name: 'Começar pela primeira missão' }).click(); await vai(p, '#/missao/' + PRIMEIRA); await p.locator('.painel').first().waitFor();
    ok(await janela(p).count() === 0 && await hash(p) === '#/missao/' + PRIMEIRA, 'a primeira missão abre sem conta');
    await p.evaluate(() => { document.querySelector('.painel').dataset.marca = '1'; }); await abre(p); await janela(p).waitFor();
    ok(await hash(p) === '#/missao/' + PRIMEIRA && await p.locator('[data-marca]').count() === 1, 'a tela atual fica como estava quando a segunda pede para entrar'); await ctx.close();
  },
  async outrasTelas() {
    const { ctx, p } = await pessoa({ feitas: [PRIMEIRA] }); await p.goto(BASE);
    for (const h of ['#/treino', '#/diagnostico']) { await vai(p, h); await janela(p).waitFor(); ok(/Entre para continuar/.test(await janela(p).textContent()), h + ' pede para entrar'); await p.keyboard.press('Escape'); }
    await vai(p, '#/certificado'); await p.waitForTimeout(300); ok(await janela(p).count() === 0, 'a página do certificado continua aberta'); await ctx.close();
  },
  async caminho() {
    for (const largura of [1280, 390]) {
      const n = `${largura} px: `, { ctx, p } = await pessoa({ largura, feitas: [PRIMEIRA], conta: { v: 1, idioma: 'pt', feitas: { 'na-conta': { em: 1 } } } });
      await p.goto(BASE + '#/missao/' + SEGUNDA); await janela(p).waitFor();
      const tx = await janela(p).textContent();
      ok(await hash(p) === '#/' && /Entre para continuar/.test(tx) && /vai junto/.test(tx) && /mesma conta/.test(tx) && /foto do perfil/.test(tx), n + 'a segunda missão pede para entrar e explica');
      await p.locator('.modal [data-acao=entrar]:not(:disabled)').nth(2).waitFor();
      const m = await p.evaluate(() => { const d = document.querySelector('.modal'), f = d.getBoundingClientRect(); return { icones: [...d.querySelectorAll('[data-acao=entrar] svg')].map(s => s.getBoundingClientRect()).flatMap(q => [q.width, q.height]), lado: f.left >= 0 && f.right <= innerWidth && d.scrollWidth <= d.clientWidth + 1 }; });
      ok(m.icones.length === 6 && m.icones.every(x => x >= 16 && x <= 30), n + `os três ícones são pequenos (${m.icones.map(Math.round)})`); ok(m.lado, n + 'a janela cabe na tela');
      if (process.env.FOTOS) await p.screenshot({ path: `${process.env.FOTOS}/entrar-${largura}.png` });
      await p.keyboard.press('Escape'); ok(await janela(p).count() === 0 && (await guardado(p)).includes(PRIMEIRA), n + 'fechar a janela volta ao mapa, com o progresso no lugar');
      await abre(p); await p.locator('.modal [data-acao=entrar][data-v=azure]').click(); await p.waitForFunction(() => window.nuvem.login);
      ok(await p.evaluate(() => window.nuvem.login.options.scopes) === 'email profile', n + 'a Microsoft recebe o pedido de e-mail e nome');
      await p.evaluate(() => sessionStorage.setItem('entrou', '1')); await p.goto('about:blank'); await p.goto(BASE); await p.waitForFunction(h => location.hash === h, '#/missao/' + SEGUNDA);
      ok(await janela(p).count() === 0, n + 'depois de entrar, abre a missão que a pessoa pediu');
      await p.waitForFunction(() => window.nuvem.gravacoes.length > 0);
      ok(await p.evaluate(x => { const d = window.nuvem.gravacoes.at(-1).feitas; return d[x] && d['na-conta']; }, PRIMEIRA), n + 'o que foi feito sem conta sobe junto com o que já estava na conta'); await ctx.close();
    }
  },
  async foraDoAr() {
    const { ctx, p, nuvem } = await pessoa({ feitas: [PRIMEIRA] }); await p.goto(BASE); await abre(p); await janela(p).waitFor(); await p.locator('.modal [data-acao=entrar]').nth(2).waitFor();
    nuvem.fora = true; await p.locator('.modal [data-acao=entrar][data-v=google]').click(); const aviso = p.locator('.modal [role=alert]'); await aviso.waitFor();
    ok(/não respondeu/.test(await aviso.textContent()) && !await p.evaluate(() => window.nuvem.login) && (await guardado(p)).includes(PRIMEIRA), 'conta fora do ar: a janela explica e nada se perde'); await ctx.close();
  },
  async semBiblioteca() {
    const { ctx, p } = await pessoa({ feitas: [PRIMEIRA], semBiblioteca: true }); await p.goto(BASE); await abre(p);
    await p.locator('.modal [data-acao=conta-denovo]').waitFor();
    ok(/não respondeu/.test(await p.locator('.modal [role=alert]').textContent()), 'sem o serviço de contas, a janela explica e oferece tentar de novo'); await ctx.close();
  },
  async jaEntrou() {
    const { ctx, p } = await pessoa({ feitas: [PRIMEIRA], sessao: true, semBiblioteca: true }); await p.goto(BASE); await abre(p); await p.locator('.painel').first().waitFor();
    ok(await janela(p).count() === 0, 'quem já entrou continua jogando com a conta fora do ar'); await ctx.close();
  },
  async voltaComErro() {
    for (const [volta, quer] of [['?error=server_error&error_code=unexpected_failure&error_description=TEXTO+DO+LINK', /não foi concluída.*unexpected_failure/], ['#error=access_denied&error_description=TEXTO+DO+LINK', /cancelada/], ['?code=codigo-que-nao-vale', /não foi concluída/]]) {
      const { ctx, p } = await pessoa(); await p.goto(BASE + volta); const aviso = p.locator('.modal [role=alert]'), viu = await aviso.waitFor().then(() => true, () => false);
      ok(viu && quer.test(await aviso.textContent()), `${volta.slice(0, 24)}: a janela explica o erro`);
      ok(!/TEXTO DO LINK/.test(await p.locator('body').textContent()) && !/error|code/.test(p.url()), `${volta.slice(0, 24)}: o endereço fica limpo (${p.url()})`); await ctx.close();
    }
  },
};
await Promise.all(Object.entries(testes).map(async ([n, f]) => { try { await f(); } catch (e) { ok(false, `${n}: ${e.message.slice(0, 300)}`); } }));
await b.close();
console.log(`porta: ${oks} verificações certas, ${falhas} falhas`);
process.exit(falhas ? 1 : 0);
