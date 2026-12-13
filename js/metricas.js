// Estatísticas anônimas do Hermit.rs (mesmo padrão do Coral.py).
// Nada identifica a pessoa: sem conta, sem id, sem IP guardado pelo jogo.
// Respeita "Do Not Track" e "Global Privacy Control", não roda em localhost
// e pode ser desligado no rodapé. Os eventos vão em lote para a tabela
// pública "eventos" do Supabase, que só aceita inserir (RLS).
(function () {
  'use strict';
  const URL_EVENTOS = 'https://mssudkzjvzbbdnlwnxso.supabase.co/rest/v1/eventos';
  const CHAVE = 'sb_publishable_PSiSjHw3-xnuczAaKUvrOg_B0oe5wuR';
  const CHAVE_OPCAO = 'hermit-rs-metricas';
  const TIPOS = ['inicio', 'licao_inicio', 'licao_fim', 'resposta', 'desafio_ok', 'treino', 'nivel', 'erro'];
  let fila = [];
  let timer = null;
  let errosEnviados = 0;

  function bloqueadoPeloNavegador() {
    const n = navigator;
    if (n.doNotTrack === '1' || window.doNotTrack === '1' || n.msDoNotTrack === '1') return true;
    if (n.globalPrivacyControl === true) return true;
    const h = location.hostname;
    return location.protocol === 'file:' || h === 'localhost' || h === '127.0.0.1' || h === '' || h === '[::1]';
  }

  function ligadas() {
    if (bloqueadoPeloNavegador()) return false;
    try { return localStorage.getItem(CHAVE_OPCAO) !== 'off'; } catch (e) { return false; }
  }

  function alternar() {
    try { localStorage.setItem(CHAVE_OPCAO, ligadas() ? 'off' : 'on'); } catch (e) { /* sem armazenamento */ }
    if (!ligadas()) fila = [];
    return ligadas();
  }

  const corta = (v, n) => (v == null ? null : String(v).slice(0, n));

  function enviar() {
    timer = null;
    if (!fila.length || !ligadas()) { fila = []; return; }
    const lote = fila.splice(0, 50);
    try {
      fetch(URL_EVENTOS, {
        method: 'POST',
        keepalive: true,
        headers: { apikey: CHAVE, Authorization: 'Bearer ' + CHAVE, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(lote)
      }).catch(() => {});
    } catch (e) { /* rede indisponível: o evento é descartado */ }
  }

  function ev(tipo, o) {
    if (!ligadas() || TIPOS.indexOf(tipo) < 0) return;
    // contagem de visitas da Code Fauna (GoatCounter): só os passos da jornada, com o id da missão
    if (/^(licao_inicio|licao_fim|desafio_ok)$/.test(tipo) && window.CodeFaunaMedicao) window.CodeFaunaMedicao.evento('hermit-rs', tipo, o && o.licao);
    o = o || {};
    fila.push({
      jogo: 'rs',
      tipo: tipo,
      licao: corta(o.licao, 20),
      exercicio: corta(o.exercicio, 20),
      acertou: typeof o.acertou === 'boolean' ? o.acertou : null,
      detalhe: corta(o.detalhe, 300),
      idioma: document.documentElement.lang === 'en' ? 'en' : 'pt'
    });
    if (fila.length >= 20) enviar();
    else if (!timer) timer = setTimeout(enviar, 15000);
  }

  window.addEventListener('pagehide', enviar);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') enviar(); });
  window.addEventListener('error', (e) => {
    if (errosEnviados >= 3) return;
    errosEnviados++;
    const arq = (e.filename || '').split('/').pop();
    ev('erro', { detalhe: (e.message || 'erro') + ' @ ' + arq + ':' + (e.lineno || 0) });
  });

  window.HermitMetricas = { ev: ev, ligadas: ligadas, alternar: alternar };
})();
