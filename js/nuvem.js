// Conta do Hermit.rs (a primeira missão não pede; ver a porta em jogo.js): o mesmo projeto Supabase do Coral.py e do Silk.web
// (uma conta Code Fauna para todos os jogos). A chave abaixo é a publicável, pública
// por projeto: quem protege os dados são as regras RLS do banco (supabase/esquema.sql).
// Nunca coloque aqui a chave service_role.
(function () {
  'use strict';
  const NUVEM = {
    url: 'https://mssudkzjvzbbdnlwnxso.supabase.co',
    chave: 'sb_publishable_PSiSjHw3-xnuczAaKUvrOg_B0oe5wuR',
    provedores: ['google', 'github', 'azure'],
    tabela: 'progresso_rs'
  };
  const LIB = 'js/vendor/supabase.js'; // servida pelo próprio site: não depende de outro endereço para a pessoa entrar
  const ICONES = {
    google: '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0 0 23.5 12C23.5 5.7 18.3.5 12 .5z"/></svg>',
    azure: '<svg viewBox="0 0 23 23" aria-hidden="true"><path fill="#f35325" d="M1 1h10v10H1z"/><path fill="#81bc06" d="M12 1h10v10H12z"/><path fill="#05a6f0" d="M1 12h10v10H1z"/><path fill="#ffba08" d="M12 12h10v10H12z"/></svg>'
  };
  const NOMES = { google: 'Google', github: 'GitHub', azure: 'Microsoft' };

  let sb = null;
  let usuario = null;
  let ativos = null; // provedores ligados no Supabase (null = não deu para saber)
  let estado = 'carregando'; // carregando | fora | dentro | off
  let ao = { mudou() {}, progresso() { return null; }, juntar(a) { return a; }, aviso() {}, erro() {} };
  let envioT = null;

  // Se o login volta com erro, o Supabase põe error=... no endereço. Lê e limpa já ao carregar, antes de o jogo usar o # como
  // tela. Do endereço só aproveita o código curto, nunca o texto: um link qualquer poderia trazer texto falso.
  let erroDaVolta = (() => {
    const busca = new URLSearchParams(location.search), hash = new URLSearchParams(location.hash.slice(1)), le = (k) => hash.get(k) || busca.get(k);
    if (!le('error') && !le('error_code')) return null;
    history.replaceState(null, '', location.pathname + (hash.has('error') || hash.has('error_code') ? '' : location.hash));
    const codigo = [le('error_code'), le('error')].find((c) => /^[a-z0-9_]{1,40}$/.test(c || '')) || '';
    return { cancelou: le('error') === 'access_denied' && !/expired|disabled|banned/.test(codigo), codigo };
  })();
  const voltouComCodigo = /[?&]code=/.test(location.search);
  const sessaoGuardada = () => { try { return Object.keys(localStorage).some((k) => /^sb-.*-auth-token$/.test(k)); } catch (e) { return false; } };

  // Só espera o login se houver uma sessão guardada ou se a pessoa está voltando do provedor.
  function temSessao() {
    try {
      return /access_token|[?&]code=|error_description/.test(location.href) ||
        Object.keys(localStorage).some((k) => /^sb-.*-auth-token/.test(k));
    } catch (e) { return true; }
  }

  function carregarLib() {
    return new Promise((ok, falha) => {
      if (window.supabase) return ok();
      const el = document.createElement('script');
      el.src = LIB;
      el.onload = ok;
      el.onerror = falha;
      document.head.appendChild(el);
    });
  }

  async function iniciar(callbacks) {
    ao = Object.assign(ao, callbacks || {});
    if (!temSessao()) estado = 'fora';
    try {
      await carregarLib();
      sb = window.supabase.createClient(NUVEM.url, NUVEM.chave);
      try {
        const r = await fetch(NUVEM.url + '/auth/v1/settings', { headers: { apikey: NUVEM.chave }, credentials: 'omit' });
        const j = await r.json();
        ativos = NUVEM.provedores.filter((p) => j.external && j.external[p]);
      } catch (e) { ativos = null; }
      const { data } = await sb.auth.getSession();
      if (!data.session && voltouComCodigo && !erroDaVolta) erroDaVolta = { cancelou: false, codigo: '' };
      await entrou(data.session);
      sb.auth.onAuthStateChange((ev, ses) => {
        if (ev === 'SIGNED_OUT') { usuario = null; estado = 'fora'; ao.mudou(); }
        else if (ses && (!usuario || usuario.id !== ses.user.id)) entrou(ses);
      });
      limparUrl();
      if (erroDaVolta && !usuario) ao.erro(erroDaVolta);
      erroDaVolta = null;
    } catch (e) {
      sb = null; estado = 'off'; ao.mudou();
    }
  }

  // Tira os parâmetros do retorno do login da barra de endereço.
  function limparUrl() {
    if (/[?&](code|error)=|#access_token/.test(location.href)) {
      history.replaceState(null, '', location.pathname);
    }
  }

  async function entrou(ses) {
    if (!ses) { usuario = null; estado = 'fora'; ao.mudou(); return; }
    usuario = ses.user;
    estado = 'dentro';
    await enviar();
    ao.mudou();
  }

  // Lê a linha da pessoa e junta com o que está no aparelho. Se falhar, nada é gravado.
  async function ler() {
    const quem = usuario.id;
    const { data, error } = await sb.from(NUVEM.tabela).select('dados').eq('user_id', quem).maybeSingle();
    if (error || !usuario || usuario.id !== quem) return false;
    ao.juntar(data && data.dados, quem);
    return true;
  }

  function salvar(ms) {
    if (!sb || !usuario) return;
    clearTimeout(envioT);
    envioT = setTimeout(enviar, ms || 700);
  }

  // Antes de cada gravação a conta é lida de novo: outro aparelho pode ter gravado enquanto este estava aberto. Um envio espera o
  // outro terminar. Devolve true só quando a conta confirmou; se falhar, tenta de novo sozinho algumas vezes.
  let fila = Promise.resolve(false), falhas = 0;
  const ate = (ms, tarefa) => Promise.race([tarefa, new Promise((ok) => { setTimeout(ok, ms, false); })]);
  function enviar() { return (fila = fila.then(enviarJa, enviarJa)); }
  async function lerEGravar() {
    if (!await ler()) return false;
    const { error } = await sb.from(NUVEM.tabela).upsert({ user_id: usuario.id, dados: ao.progresso(), atualizado: new Date().toISOString() });
    return !error;
  }
  async function enviarJa() {
    envioT = null;
    if (!sb || !usuario) return false;
    const ok = await ate(20000, lerEGravar().catch(() => false));
    if (!usuario) return false;
    if (ok) { falhas = 0; return true; }
    if (!falhas) ao.aviso('offline');
    if (!envioT && falhas < 4) salvar([5, 15, 45, 120][falhas++] * 1000);
    return false;
  }
  // Ao trocar de aba ou fechar, o que falta subir sobe logo. Quando a internet volta, também.
  const jaVai = () => { if (envioT && usuario) { clearTimeout(envioT); enviar(); } };
  window.addEventListener('pagehide', jaVai);
  document.addEventListener('visibilitychange', () => { if (document.hidden) jaVai(); });
  window.addEventListener('online', () => { if (sb && usuario) { clearTimeout(envioT); falhas = 0; enviar(); } });

  // Antes de sair da página, confere se o serviço de contas responde. Devolve false se não deu para seguir.
  async function entrar(p) {
    if (!sb || NUVEM.provedores.indexOf(p) < 0) return false;
    try {
      const r = await fetch(NUVEM.url + '/auth/v1/settings', { headers: { apikey: NUVEM.chave }, credentials: 'omit', signal: AbortSignal.timeout(8000) });
      if (!r.ok) return false;
      const { error } = await sb.auth.signInWithOAuth({
        provider: p,
        options: Object.assign({ redirectTo: location.origin + location.pathname }, p === 'azure' ? { scopes: 'email profile' } : {})
      }) || {};
      return !error;
    } catch (e) { return false; }
  }

  // Sair não apaga nada deste aparelho: o que ainda não subiu continua aqui e sobe quando a mesma pessoa entrar de novo.
  async function sair() {
    clearTimeout(envioT);
    if (sb && usuario) await ate(6000, enviar());
    clearTimeout(envioT);
    usuario = null; estado = 'fora';
    const r = sb && await sb.auth.signOut().catch((e) => ({ error: e }));
    if (r && r.error) try { Object.keys(localStorage).filter((k) => /^sb-.*-auth-token/.test(k)).forEach((k) => localStorage.removeItem(k)); } catch (e) { /* sem armazenamento */ }
    ao.mudou();
  }

  async function apagarConta() {
    if (!sb || !usuario) return false;
    const { error } = await sb.rpc('apagar_minha_conta');
    if (error) return false;
    clearTimeout(envioT);
    await sb.auth.signOut().catch(() => {});
    usuario = null; estado = 'fora';
    ao.mudou();
    return true;
  }

  // Certificado com código de validação (peça comum no hub: /code-fauna/js/certificado.js).
  // O banco só emite se o progresso salvo na conta tiver o curso inteiro, então o progresso
  // deste aparelho é enviado antes de pedir a emissão.
  async function emitirCertificado(nomeCert) {
    const C = window.CodeFaunaCertificado;
    if (!C) throw Object.assign(new Error('sem ajudante'), { motivo: 'rede' });
    if (!sb || !usuario) throw Object.assign(new Error('fora'), { motivo: 'precisa_entrar' });
    clearTimeout(envioT);
    await enviar();
    return C.emitir(sb, 'rs', nomeCert);
  }

  function nome() {
    if (!usuario) return '';
    const m = usuario.user_metadata || {};
    return m.user_name || m.name || usuario.email || '';
  }

  function contaParaExportar() {
    if (!usuario) return null;
    return {
      id: usuario.id, email: usuario.email || null, nome: nome() || null,
      provedor: (usuario.app_metadata && usuario.app_metadata.provider) || null, criada: usuario.created_at || null
    };
  }

  // Botões que aparecem: os provedores ligados no Supabase; se não deu para consultar, os três.
  function provedores() {
    if (estado === 'off') return [];
    return ativos && ativos.length ? ativos : NUVEM.provedores.slice();
  }

  window.HermitNuvem = {
    iniciar, entrar, sair, sessaoGuardada, salvar: () => salvar(), apagarConta, emitirCertificado, provedores, nome, contaParaExportar,
    icone: (p) => ICONES[p] || '', nomeProvedor: (p) => NOMES[p] || p,
    get estado() { return estado; }, get logado() { return !!usuario; }, get pronto() { return !!sb; }
  };
})();
