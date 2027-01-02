// Hermit.rs: mapa da estação, setores, missões e progresso.
// Sem dependências: dados em js/dados.js, textos em js/textos.js, arte em js/arte.js,
// sons em js/audio.js, compilação em js/motor.js e conta opcional em js/nuvem.js.
(function () {
  'use strict';
  const D = window.HERMIT_DADOS;
  const TX = window.HERMIT_TEXTOS;
  const A = window.HermitArte;
  const SOM = window.HermitAudio;
  const MOTOR = window.HermitMotor;
  const NUVEM = window.HermitNuvem;
  const METRICAS = window.HermitMetricas;
  const VOZ = window.VozDoBicho;
  // a voz do bicho tem controle próprio; quem já jogava sem som continua sem som
  const bichoLigado = () => (S.somBicho === undefined ? S.som : S.somBicho);
  const CHAVE = 'hermit-rs-v1';
  const REPO = 'https://github.com/YUCAVALCANTE/hermit-rs';

  const MUNDOS = D.mundos;
  const MISSOES = [];
  MUNDOS.forEach((m) => m.missoes.forEach((x) => { x.mundo = m.id; MISSOES.push(x); }));
  const porId = (id) => MISSOES.find((x) => x.id === id);
  const mundoDe = (id) => MUNDOS.find((m) => m.id === id);

  // ---------- Estado salvo ----------
  function novoEstado(base) {
    const b = base || {};
    return {
      v: 1, idioma: b.idioma || 'pt',
      som: b.som !== undefined ? b.som : true, somBicho: b.somBicho, escala: b.escala || 1, movimento: b.movimento || 'normal',
      livre: false, feitas: {}, codigo: {}, codigoEm: {}, certificado: null, consentiu: false, bemvindo: false, convite: 0, ultimaVisita: 0, ultimaMissao: '',
      revisao: {}, dias: {}, meta: 0, inicio: 0, ocultas: [], nomeCertificado: '', concluidoEm: 0
    };
  }
  // ---------- o progresso não se perde por causa de outra aba, de outro aparelho ou de outra pessoa ----------
  // O que vem do aparelho ou da conta pode estar estragado por dentro: cada campo volta ao tipo certo em vez de travar o jogo.
  const objeto = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
  const fichas = (o) => Object.fromEntries(Object.entries(objeto(o)).filter(([, f]) => f && typeof f === 'object'));
  function arrumar(j) {
    const n = novoEstado(), r = Object.assign({}, n, j);
    ['codigo', 'codigoEm', 'dias'].forEach((k) => { r[k] = objeto(r[k]); });
    r.feitas = fichas(r.feitas); r.revisao = fichas(r.revisao);
    if (!Array.isArray(r.ocultas)) r.ocultas = [];
    if (!TX[r.idioma]) r.idioma = n.idioma;
    return r;
  }
  let gravado = null;
  function doAparelho() {
    const bruto = localStorage.getItem(CHAVE);
    if (!bruto || bruto === gravado) return null;
    gravado = bruto;
    try { const s = JSON.parse(bruto); return s && s.v === 1 ? arrumar(s) : null; } catch (e) { return null; }
  }
  function carregar() {
    try { return doAparelho() || novoEstado(); } catch (e) { return novoEstado(); }
  }
  let S = carregar();
  // Duas abas gravam no mesmo lugar: antes de gravar, o que a outra aba escreveu é lido e juntado. S.dono: de quem é o progresso
  // guardado aqui. S.trocas: quantas vezes o aparelho mudou de dono (a aba que ficou para trás segue a mais nova).
  function juntarAparelho() {
    const d = doAparelho();
    if (!d) return false;
    if ((d.trocas || 0) > (S.trocas || 0)) { S = Object.assign(d, preferencias()); return true; }
    if ((d.trocas || 0) < (S.trocas || 0)) return false;
    unir(d);
    ['ultimaMissao', 'certificado', 'nomeCertificado', 'dono'].forEach((k) => { S[k] = S[k] || d[k]; });
    S.bemvindo = S.bemvindo || d.bemvindo;
    return true;
  }
  const preferencias = () => ({ idioma: S.idioma, som: S.som, somBicho: S.somBicho, escala: S.escala, movimento: S.movimento });
  function gravar() {
    try { juntarAparelho(); const x = JSON.stringify(S); localStorage.setItem(CHAVE, x); gravado = x; } catch (e) { dispatchEvent(new Event('sem-guardar')); /* modo privado ou sem espaço */ }
  }
  function salvar() { gravar(); NUVEM.salvar(); }
  // O que vai para a nuvem: só progresso, nunca preferências do aparelho.
  function progressoNuvem() { return { v: 1, feitas: S.feitas, codigo: S.codigo, codigoEm: S.codigoEm, consentiu: S.consentiu, revisao: S.revisao, dias: S.dias, inicio: S.inicio, concluidoEm: S.concluidoEm }; }
  // Junta o progresso do navegador com o da conta: nada feito em um dos dois se perde. dono: quem está na conta.
  function juntar(r, dono) {
    if (dono && S.dono && S.dono !== dono) trocarDeDono();
    if (r && typeof r === 'object') unir(arrumar(r));
    if (dono) { S.dono = dono; retomarGuardado(dono); }
    gravar();
  }
  function unir(r) {
    const f = Object.assign({}, r.feitas);
    Object.entries(S.feitas).forEach(([k, v]) => {
      const o = f[k];
      f[k] = o ? { xp: Math.max(o.xp || 0, v.xp || 0), transf: !!(o.transf || v.transf) } : v;
    });
    S.feitas = f;
    // Código de cada missão: vale o mais recente, e apagar para recomeçar também conta como mudança.
    new Set([...Object.keys(r.codigo), ...Object.keys(r.codigoEm)]).forEach((k) => {
      const er = r.codigoEm[k] || 0, es = S.codigoEm[k] || 0;
      if (!(er > es || (er === es && S.codigo[k] === undefined))) return;
      if (r.codigo[k] === undefined) delete S.codigo[k]; else S.codigo[k] = r.codigo[k];
      if (er) S.codigoEm[k] = er;
    });
    S.consentiu = !!(S.consentiu || r.consentiu);
    // Revisão: fica a resposta mais recente; sem data, o cartão mais avançado. Dias praticados: o maior número de cada dia.
    Object.entries(r.revisao).forEach(([k, v]) => {
      const o = S.revisao[k], ev = v.em || 0, eo = (o && o.em) || 0;
      if (!o || ev > eo || (ev === eo && (v.caixa || 0) > (o.caixa || 0))) S.revisao[k] = v;
    });
    Object.entries(r.dias).forEach(([k, v]) => { S.dias[k] = Math.max(S.dias[k] || 0, v || 0); });
    S.inicio = Math.max(S.inicio || 0, r.inicio || 0);
    if (r.concluidoEm && (!S.concluidoEm || r.concluidoEm < S.concluidoEm)) S.concluidoEm = r.concluidoEm;
  }
  // Aparelho dividido: o progresso de quem saiu fica guardado à parte e volta quando essa pessoa entrar de novo.
  const lugarDe = (dono) => CHAVE + ':guardado:' + dono;
  function trocarDeDono() {
    try { localStorage.setItem(lugarDe(S.dono), JSON.stringify(S)); } catch (e) { /* sem espaço */ }
    S = Object.assign(novoEstado(S), { bemvindo: true, trocas: (S.trocas || 0) + 1 });
  }
  function retomarGuardado(dono) {
    try {
      const g = JSON.parse(localStorage.getItem(lugarDe(dono)) || 'null');
      if (g) { unir(arrumar(g)); localStorage.removeItem(lugarDe(dono)); }
    } catch (e) { /* estragado ou sem armazenamento */ }
  }
  function mudarCodigo(id, codigo) {
    if (codigo === undefined) delete S.codigo[id]; else S.codigo[id] = codigo;
    S.codigoEm[id] = Date.now();
  }
  // Outra aba gravou: as telas de consulta se atualizam; missão, treino e diagnóstico não são refeitos por baixo da pessoa.
  window.addEventListener('storage', (e) => {
    if (e.key !== CHAVE || !e.newValue) return;
    try {
      if (!juntarAparelho() || modalAtual || !menu.hidden || ['missao', 'treino', 'diagnostico', 'certificado'].includes(rota().tela)) return;
      const y = window.scrollY; render(true); window.scrollTo(0, y);
    } catch (er) { /* sem armazenamento */ }
  });

  const t = (k) => TX[S.idioma][k];
  const tr = (o) => (o ? (o[S.idioma] || o.pt || '') : '');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ---------- Progresso ----------
  const feita = (id) => !!S.feitas[id];
  const xpTotal = () => Object.values(S.feitas).reduce((a, f) => a + (f.xp || 0), 0);
  const nFeitas = () => MISSOES.filter((x) => feita(x.id)).length;
  const feitasMundo = (m) => m.missoes.filter((x) => feita(x.id)).length;
  const mundoCompleto = (m) => feitasMundo(m) === m.missoes.length;
  const seloMundo = (m) => mundoCompleto(m) && m.missoes.filter((x) => x.tipo !== 'licao').every((x) => S.feitas[x.id].transf);
  const nSelos = () => MUNDOS.filter(seloMundo).length;
  function aberto(m) {
    if (S.livre) return true;
    const i = MUNDOS.indexOf(m);
    // S.inicio: setores liberados pelo diagnóstico de quem já programa (sem marcar nada como feito).
    return i === 0 || i < (S.inicio || 0) || mundoCompleto(MUNDOS[i - 1]);
  }
  const proximaMissao = () => MISSOES.find((x) => !feita(x.id) && aberto(mundoDe(x.mundo)));

  // Tempo estimado (GDD: missões de 5 a 12 minutos), para a pessoa saber o tamanho do passo.
  function minutos(x) {
    if (x.tipo === 'licao') return Math.min(8, 2 + x.slides.length);
    if (x.tipo === 'guiado') return Math.min(8, 2 + 2 * x.exercicios.length);
    if (x.projeto) return 15;
    return x.tipo === 'desafio' ? 12 : 8;
  }
  const tempo = (x) => t('cercaDe')(minutos(x));
  const rotuloTipo = (x) => x.projeto ? t('projetoParte')(tr(x.projeto.nome), x.projeto.parte, x.projeto.de) : t('tipos')[x.tipo];
  // Peças da concha: uma por setor completo; a pessoa pode esconder as que não quiser mostrar.
  const pecasGanhas = () => MUNDOS.filter(mundoCompleto).map((m) => m.id).filter((k) => A.pecas.indexOf(k) >= 0);
  const pecasVisiveis = () => pecasGanhas().filter((k) => S.ocultas.indexOf(k) < 0);
  const cursoCompleto = () => nFeitas() === MISSOES.length;

  // ---------- Revisão espaçada e prática diária ----------
  // Cada pergunta de uma missão feita vira um cartão. Acertar empurra a próxima revisão para
  // 1, 3, 7, 15 e 30 dias; errar traz o cartão de volta amanhã. Nada se perde por faltar um dia.
  const DIA = 864e5;
  const INTERVALOS = [1, 3, 7, 15, 30];
  const hoje = (d) => { const x = d ? new Date(d) : new Date(); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  function cartoesDe(x) {
    const c = [];
    if (x.tipo === 'licao' && x.pergunta) c.push(x.id + ':licao');
    if (x.previsao) c.push(x.id + ':previsao');
    if (x.transferencia) c.push(x.id + ':transf');
    return c;
  }
  function perguntaDoCartao(k) {
    const [id, qual] = k.split(':');
    const x = porId(id);
    if (!x) return null;
    return qual === 'licao' ? x.pergunta : qual === 'previsao' ? x.previsao : x.transferencia;
  }
  function agendarCartoes(x) {
    cartoesDe(x).forEach((k) => { if (!S.revisao[k]) S.revisao[k] = { caixa: 0, proxima: Date.now() + DIA }; });
  }
  const cartoesVencidos = () => Object.keys(S.revisao).filter((k) => perguntaDoCartao(k) && S.revisao[k].proxima <= Date.now());
  function responderCartao(k, acertou) {
    const c = S.revisao[k] || { caixa: 0 };
    c.caixa = acertou ? Math.min(INTERVALOS.length - 1, (c.caixa || 0) + 1) : 0;
    c.em = Date.now();
    c.proxima = Date.now() + (acertou ? INTERVALOS[c.caixa] : 1) * DIA;
    S.revisao[k] = c;
  }
  function praticou() { const d = hoje(); S.dias[d] = (S.dias[d] || 0) + 1; }
  // Sequência gentil: um dia de folga entre dias praticados não quebra a sequência.
  function sequencia() {
    let n = 0, folga = 0;
    for (let i = 0; i < 400; i++) {
      const d = hoje(Date.now() - i * DIA);
      if (S.dias[d]) { n++; folga = 0; } else if (i === 0) continue; else if (++folga > 1) break;
    }
    return n;
  }
  const semana = () => Array.from({ length: 7 }, (_, i) => { const t0 = Date.now() - (6 - i) * DIA; return { d: hoje(t0), feito: !!S.dias[hoje(t0)], dia: new Date(t0).getDay() }; });

  // ---------- Ícones ----------
  const IC = {
    ajustes: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M19.4 13a7.5 7.5 0 0 0 0-2l2.1-1.6-2-3.4-2.5 1a7.4 7.4 0 0 0-1.7-1l-.4-2.6h-4l-.4 2.6c-.6.3-1.2.6-1.7 1l-2.5-1-2 3.4L4.6 11a7.5 7.5 0 0 0 0 2l-2.1 1.6 2 3.4 2.5-1c.5.4 1.1.7 1.7 1l.4 2.6h4l.4-2.6c.6-.3 1.2-.6 1.7-1l2.5 1 2-3.4zM12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/></svg>',
    conta: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5z"/></svg>',
    contaOk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#A8D5B0" d="M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zm0 2c-4.4 0-8 2.2-8 5v2h16v-2c0-2.8-3.6-5-8-5z"/></svg>',
    licao: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zm16 0h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z"/></svg>',
    reparo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 6.5a5 5 0 0 1-6.6 4.7L6 19.6a2 2 0 0 1-2.8-2.8l8.4-8.4A5 5 0 0 1 17.5 3l-3 3 .8 2.7 2.7.8z"/></svg>',
    guiado: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5h12v2H3zm0 4h12v2H3zm0 4h8v2H3zm13.5-1.5L22 17l-5.5 5.5L15 21l4-4-4-4z"/></svg>',
    desafio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z"/></svg>',
    ok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9.5 16.2L5.3 12l-1.4 1.4 5.6 5.6L20.1 8.4 18.7 7z"/></svg>',
    cadeado: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4z"/></svg>',
    selo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l2.4 2.2 3.2-.4.9 3.1 2.8 1.6-1.2 3 1.2 3-2.8 1.6-.9 3.1-3.2-.4L12 22l-2.4-2.2-3.2.4-.9-3.1-2.8-1.6 1.2-3-1.2-3 2.8-1.6.9-3.1 3.2.4z"/></svg>'
  };

  // ---------- Destaque de sintaxe Rust ----------
  const KW = 'as|async|await|break|const|continue|crate|dyn|else|enum|extern|false|fn|for|if|impl|in|let|loop|match|mod|move|mut|pub|ref|return|self|Self|static|struct|super|trait|true|type|unsafe|use|where|while';
  const TY = 'u8|u16|u32|u64|u128|usize|i8|i16|i32|i64|i128|isize|f32|f64|bool|char|str|String|Vec|Option|Result|Some|None|Ok|Err|Box|HashMap';
  const RE_RS = new RegExp('(//.*$)|("(?:[^"\\\\]|\\\\.)*")|(\'(?:[^\'\\\\]|\\\\.)\')|\\b([a-z_][a-z0-9_]*!)|\\b(' + KW + ')\\b|\\b(' + TY + '|[A-Z][A-Za-z0-9_]*)\\b|\\b(\\d[\\d_]*(?:\\.\\d+)?(?:[iu](?:8|16|32|64|128|size)|f32|f64)?)\\b', 'gm');
  function destacar(src) {
    let saida = '';
    let i = 0;
    src.replace(RE_RS, (m, cm, st, ch, mac, kw, ty, nu, off) => {
      saida += esc(src.slice(i, off));
      const cl = cm ? 'cm' : (st || ch) ? 'st' : mac ? 'mac' : kw ? 'kw' : ty ? 'ty' : 'nu';
      saida += '<span class="' + cl + '">' + esc(m) + '</span>';
      i = off + m.length;
      return m;
    });
    return saida + esc(src.slice(i));
  }
  const blocoCodigo = (c, rotulo) => c ? '<pre class="codigo" tabindex="0"' + (rotulo ? ' aria-label="' + esc(rotulo) + '"' : '') + '><code>' + destacar(c.replace(/\s+$/, '')) + '</code></pre>' : '';
  function diag(texto) {
    return texto.split('\n').map((l) => {
      if (/^error/.test(l)) return '<span class="e">' + esc(l) + '</span>';
      if (/^(warning|help|note|\s*= (help|note))/.test(l)) return '<span class="a">' + esc(l) + '</span>';
      return esc(l);
    }).join('\n');
  }
  function blocoResultado(r) {
    if (!r) return '';
    if (r.tipo === 'saida') return '<div class="saida"><p class="rotulo">' + t('saida') + '</p><pre>' + esc(r.texto || ' ') + '</pre></div>';
    const rot = r.tipo === 'panico' ? t('panico') : t('compiladorDisse');
    return '<div class="saida erro"><p class="rotulo">' + rot + '</p><pre class="diag">' + diag(r.texto || '') + '</pre></div>' + blocoExplicacao(r.texto || '');
  }
  // Tradução comentada dos erros mais comuns (js/erros.js), abaixo do diagnóstico original.
  function blocoExplicacao(texto) {
    const lista = window.HERMIT_ERROS ? window.HERMIT_ERROS.explicar(texto, S.idioma) : [];
    if (!lista.length) return '';
    return '<div class="explica"><p class="rotulo">' + t('quisDizer') + '</p>' + lista.map((e) =>
      '<div class="explica-item"><p class="explica-tit">' + (e.codigo ? '<code>' + e.codigo + '</code> ' : '') + esc(e.t[0]) + '</p>' +
      '<p>' + esc(e.t[1]) + '</p><p class="explica-dica"><strong>' + t('tenteIsso') + '</strong> ' + esc(e.t[2]) + '</p></div>').join('') + '</div>';
  }

  // ---------- Elementos fixos ----------
  const $ = (s, r) => (r || document).querySelector(s);
  const main = $('#principal');
  const menu = $('#menu-ajustes');
  const bAjustes = $('#b-ajustes');
  const bConta = $('#b-conta');

  function aplicarPreferencias() {
    document.documentElement.lang = S.idioma === 'en' ? 'en' : 'pt-BR';
    document.documentElement.style.setProperty('--escala', String(S.escala));
    document.body.classList.toggle('sem-movimento', S.movimento === 'reduzido');
    SOM.definir(S.som);
    VOZ.ligar(bichoLigado());
    $('#pular').textContent = t('pular');
    $('#voltar-leitor').textContent = t('voltarLeitor');
    $('#marca-sub').textContent = t('marcaSub');
    $('#marca').setAttribute('title', t('marcaRotulo'));
    $('#rodape-texto').textContent = t('rodape');
    bAjustes.innerHTML = IC.ajustes;
    bAjustes.setAttribute('aria-label', t('ajustes'));
    bConta.innerHTML = NUVEM.logado ? IC.contaOk : IC.conta;
    bConta.setAttribute('aria-label', NUVEM.logado ? t('conectadoComo')(NUVEM.nome()) : t('entrar'));
    $('#xp-topo').textContent = xpTotal() + ' XP';
    const prox = proximaMissao();
    const bc = $('#b-continuar');
    bc.hidden = !prox || !nFeitas() || rota().tela !== 'setor'; // o mapa já tem o próprio Continuar
    bc.textContent = t('continuar');
    if (prox) bc.dataset.v = prox.id;
    renderRodape();
  }

  function renderRodape() {
    let h = '<a href="privacidade.html">' + t('privacidade') + '</a><a href="termos.html">' + t('termos') + '</a>' +
      '<a href="' + REPO + '" rel="noopener">' + t('codigoFonte') + '</a>' +
      '<button class="b-link" type="button" data-acao="baixar">' + t('baixarDados') + '</button>' +
      '<button class="b-link" type="button" data-acao="certificado">' + t('certificadoTitulo') + '</button>';
    if (NUVEM.logado) h += '<button class="b-link" type="button" data-acao="apagar-conta">' + t('apagarConta') + '</button>';
    h += '<button class="b-link" type="button" data-acao="metricas" aria-pressed="' + METRICAS.ligadas() + '">' + (METRICAS.ligadas() ? t('metricasOn') : t('metricasOff')) + '</button>';
    $('#rodape-nav').innerHTML = h;
  }

  function renderMenu() {
    const grupo = (acao, opcoes, atual) => '<div class="grupo">' + opcoes.map(([v, r]) =>
      '<button type="button" class="b-sec" data-acao="' + acao + '" data-v="' + v + '" aria-pressed="' + (String(atual) === String(v)) + '">' + r + '</button>').join('') + '</div>';
    menu.innerHTML = '<h2>' + t('ajustes') + '</h2>' +
      '<div class="ajuste"><span>' + t('idioma') + '</span>' + grupo('idioma', [['pt', 'PT'], ['en', 'EN']], S.idioma) + '</div>' +
      '<div class="ajuste"><span>' + t('som') + '</span>' + grupo('som', [['1', t('ligado')], ['0', t('desligado')]], S.som ? 1 : 0) + '</div>' +
      '<div class="ajuste"><span>' + t('somBicho') + '</span>' + grupo('somBicho', [['1', t('ligado')], ['0', t('desligado')]], bichoLigado() ? 1 : 0) + '</div>' +
      '<div class="ajuste"><span>' + t('texto') + '</span>' + grupo('escala', [['1', 'A'], ['1.15', 'A+'], ['1.3', 'A++']], S.escala) + '</div>' +
      '<div class="ajuste"><span>' + t('movimento') + '</span>' + grupo('movimento', [['normal', t('normal')], ['reduzido', t('reduzido')]], S.movimento) + '</div>' +
      '<div class="ajuste"><span>' + t('metaDiaria') + '</span>' + grupo('meta', [['0', t('desligado')], ['1', '1'], ['2', '2'], ['3', '3']], S.meta || 0) + '</div>';
  }
  function alternarMenu(abrir) {
    const vai = abrir !== undefined ? abrir : menu.hidden;
    if (vai) renderMenu();
    menu.hidden = !vai;
    bAjustes.setAttribute('aria-expanded', String(vai));
    if (vai) { const b = menu.querySelector('button[aria-pressed="true"]'); if (b) b.focus(); }
  }

  // ---------- Avisos ----------
  let toastT = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => { el.hidden = true; }, 4200);
  }
  const anunciar = (msg) => { const a = $('#anuncio'); a.textContent = ''; setTimeout(() => { a.textContent = msg; }, 30); };

  // ---------- Modais ----------
  let modalAtual = null;
  let focoAntes = null;
  function abrirModal(tipo, extra) {
    if (!modalAtual) focoAntes = document.activeElement;
    modalAtual = { tipo, extra };
    renderModal();
  }
  function fecharModal() {
    if (modalAtual && DE_ENTRAR.includes(modalAtual.tipo)) { S.bemvindo = true; salvar(); if (!NUVEM.logado) esquecerPedida(); }
    if (modalAtual && modalAtual.extra && modalAtual.extra.cancelar) modalAtual.extra.cancelar();
    modalAtual = null;
    $('#modal-raiz').innerHTML = '';
    if (focoAntes && document.contains(focoAntes)) focoAntes.focus();
  }
  function botoesLogin() {
    const lista = NUVEM.provedores();
    if (!lista.length) return '<p role="alert">' + t('loginIndisponivel') + '</p><div class="linha-botoes"><button type="button" class="b-pri" data-acao="conta-denovo">' + t('tentarDeNovo') + '</button></div>';
    const esperando = NUVEM.estado === 'carregando' && !NUVEM.pronto;
    return '<div class="logins">' + lista.map((p) => '<button type="button" class="b-login' + (p === 'github' ? ' gh' : '') + '" data-acao="entrar" data-v="' + p + '"' + (esperando ? ' disabled' : '') + '>' +
      NUVEM.icone(p) + '<span>' + t('entrarCom')(NUVEM.nomeProvedor(p)) + '</span></button>').join('') + '</div>';
  }
  const DE_ENTRAR = ['bemvindo', 'convite', 'pedir', 'entrar'];
  function renderModal() {
    const raiz = $('#modal-raiz');
    if (!modalAtual) { raiz.innerHTML = ''; return; }
    const m = modalAtual;
    let h = '';
    if (DE_ENTRAR.includes(m.tipo)) {
      const inicio = m.tipo === 'bemvindo', aviso = m.extra && m.extra.aviso;
      const titulo = inicio ? t('bemVindo') : m.tipo === 'pedir' ? t('pedeTitulo') : aviso ? t('entrarNaoDeu') : t('entrar');
      const texto = inicio ? t('bemVindoTexto') : m.tipo === 'pedir' ? t('pedeTexto') : m.tipo === 'convite' ? t('convite') : t('conviteCurto');
      h = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt" aria-describedby="md">' +
        '<div class="topo-modal">' + A.hermit({ estado: 'falando' }) + '<h2 id="mt">' + titulo + '</h2></div>' +
        (aviso ? '<p role="alert">' + esc(aviso) + '</p>' : '') + '<p id="md">' + texto + '</p>' + botoesLogin() +
        (inicio ? '<p class="ou">' + t('semContaNota') + '</p>' : '') +
        '<div class="linha-botoes"><button type="button" class="b-sec" data-acao="fechar-modal">' + t(inicio ? 'jogarSemConta' : 'agoraNao') + '</button></div>' +
        '<p class="pequeno">' + t('mesmaConta') + '</p><p class="pequeno">' + t('guardamos') + ' <a href="privacidade.html">' + t('privacidade') + '</a> · <a href="termos.html">' + t('termos') + '</a></p></div>';
    } else if (m.tipo === 'conta') {
      h = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt">' +
        '<div class="topo-modal">' + A.hermit({}) + '<h2 id="mt">' + t('conta') + '</h2></div>' +
        '<p>' + esc(t('conectadoComo')(NUVEM.nome())) + '</p>' +
        '<div class="linha-botoes"><button type="button" class="b-sec" data-acao="sair">' + t('sair') + '</button>' +
        '<button type="button" class="b-sec" data-acao="baixar">' + t('baixarDados') + '</button></div>' +
        '<div class="linha-botoes"><button type="button" class="b-link" data-acao="apagar-conta">' + t('apagarConta') + '</button>' +
        '<button type="button" class="b-sec" data-acao="fechar-modal">' + t('fechar') + '</button></div></div>';
    } else if (m.tipo === 'apagar') {
      h = '<div class="modal" role="alertdialog" aria-modal="true" aria-labelledby="mt" aria-describedby="md">' +
        '<div class="topo-modal">' + A.hermit({ estado: 'erro' }) + '<h2 id="mt">' + t('apagarTitulo') + '</h2></div>' +
        '<p id="md">' + t('apagarTexto') + '</p>' +
        '<div class="linha-botoes"><button type="button" class="b-sec" data-acao="fechar-modal">' + t('cancelar') + '</button>' +
        '<button type="button" class="b-pri" data-acao="apagar-sim">' + t('apagarSim') + '</button></div></div>';
    } else if (m.tipo === 'volta') {
      const ult = porId(S.ultimaMissao);
      const mundo = mundoDe(ult.mundo);
      const vistas = mundo.missoes.filter((x) => feita(x.id));
      const licao = mundo.missoes.find((x) => x.tipo === 'licao');
      const prox = proximaMissao();
      h = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt">' +
        '<div class="topo-modal">' + A.hermit({ estado: 'falando' }) + '<h2 id="mt">' + t('voltaTitulo') + '</h2></div>' +
        '<p>' + esc(t('voltaTexto')(tr(mundo.nome))) + '</p><ul class="lista-volta">' + vistas.slice(-4).map((x) => '<li>' + esc(tr(x.titulo)) + '</li>').join('') + '</ul>' +
        '<div class="linha-botoes">' + (prox ? '<button type="button" class="b-pri" data-acao="abrir-missao" data-v="' + prox.id + '">' + t('continuar') + '</button>' : '') +
        (cartoesVencidos().length ? '<button type="button" class="b-sec" data-acao="treino">' + t('treinoBotao') + '</button>' : '') +
        (licao ? '<button type="button" class="b-sec" data-acao="abrir-missao" data-v="' + licao.id + '">' + t('reverLicao') + '</button>' : '') +
        '<button type="button" class="b-sec" data-acao="fechar-modal">' + t('fechar') + '</button></div></div>';
    } else if (m.tipo === 'consentimento') {
      h = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt" aria-describedby="md">' +
        '<div class="topo-modal">' + A.personagem('torque') + '<h2 id="mt">' + t('consentTitulo') + '</h2></div>' +
        '<p id="md">' + t('consentTexto') + '</p>' +
        '<div class="linha-botoes"><button type="button" class="b-pri" data-acao="consentir">' + t('consentOk') + '</button>' +
        '<button type="button" class="b-sec" data-acao="fechar-modal">' + t('cancelar') + '</button></div>' +
        '<p class="pequeno"><a href="privacidade.html">' + t('privacidade') + '</a></p></div>';
    }
    raiz.innerHTML = '<div class="fundo-modal" data-acao="fundo-modal">' + h + '</div>';
    const primeiro = raiz.querySelector('.modal button:not(:disabled), .modal a');
    if (primeiro) primeiro.focus();
  }
  // Mantém o foco dentro do modal aberto.
  document.addEventListener('keydown', (e) => {
    if (!modalAtual) return;
    if (e.key === 'Escape') { e.preventDefault(); fecharModal(); return; }
    if (e.key !== 'Tab') return;
    const f = [...document.querySelectorAll('#modal-raiz .modal button:not(:disabled), #modal-raiz .modal a')];
    if (!f.length) return;
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
  });

  // ---------- Rotas ----------
  function rota() {
    const h = location.hash.replace(/^#\/?/, '').split('/');
    if (h[0] === 'setor' && mundoDe(h[1])) return { tela: 'setor', mundo: mundoDe(h[1]) };
    if (h[0] === 'missao' && porId(h[1])) return { tela: 'missao', missao: porId(h[1]) };
    // Vindo de uma página de setor (setores/<id>/): abre os setores até ele, sem marcar nada como feito.
    if (h[0] === 'ir' && mundoDe(h[1])) return { tela: 'ir', mundo: mundoDe(h[1]) };
    if (h[0] === 'treino') return { tela: 'treino' };
    if (h[0] === 'concha') return { tela: 'concha' };
    if (h[0] === 'certificado') return { tela: 'certificado' };
    if (h[0] === 'diagnostico') return { tela: 'diagnostico' };
    return { tela: 'mapa' };
  }
  const ir = (h) => { if (location.hash === h) render(); else location.hash = h; };

  // ---------- Porta: a primeira missão é livre; as outras, o treino e o diagnóstico pedem para entrar ----------
  // O que foi feito sem conta fica no aparelho e vai junto para a conta. No computador de quem desenvolve (localhost) a porta
  // fica aberta, porque o login só funciona no endereço publicado. Quem já entrou passa mesmo com a conta fora do ar.
  const PEDIDA = 'hermit-rs:pedida';
  let telaVista = '#/';
  function esquecerPedida() { try { sessionStorage.removeItem(PEDIDA); } catch (e) { /* sem armazenamento */ } }
  function precisaEntrar(r) {
    if (!(r.tela === 'missao' && r.missao !== MISSOES[0]) && r.tela !== 'treino' && r.tela !== 'diagnostico') return false;
    if (NUVEM.logado || NUVEM.sessaoGuardada()) return false;
    return !!window.PORTA_FECHADA || !/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  }
  function irParaPedida() {
    let h = null;
    try { h = sessionStorage.getItem(PEDIDA); } catch (e) { /* sem armazenamento */ }
    esquecerPedida();
    if (/^#\/[\w/-]+$/.test(h || '')) { M = null; ir(h); }
  }

  let M = null; // estado da missão aberta (não é salvo)
  function render(manterFoco) {
    const r = rota();
    if (precisaEntrar(r)) {
      try { sessionStorage.setItem(PEDIDA, location.hash); } catch (e) { /* sem armazenamento */ }
      history.replaceState(null, '', telaVista);
      if (!M) render();
      abrirModal('pedir');
      return;
    }
    telaVista = location.hash || '#/';
    alternarMenu(false);
    if (r.tela === 'ir') {
      S.inicio = Math.max(S.inicio || 0, MUNDOS.indexOf(r.mundo) + 1);
      salvar();
      location.replace('#/setor/' + r.mundo.id);
      return;
    }
    if (r.tela === 'missao') {
      const mundo = mundoDe(r.missao.mundo);
      if (!aberto(mundo)) { Cuidados.aindaFechada(); ir('#/'); return; }
      if (!M || M.missao !== r.missao) { M = novaMissao(r.missao); METRICAS.ev('licao_inicio', { licao: r.missao.id }); }
      renderMissao();
    } else {
      M = null;
      if (r.tela === 'setor') {
        if (!aberto(r.mundo)) { Cuidados.aindaFechada(); ir('#/'); return; }
        renderSetor(r.mundo);
      } else if (r.tela === 'treino') renderTreino();
      else if (r.tela === 'diagnostico') renderDiagnostico();
      else if (r.tela === 'concha') renderConcha();
      else if (r.tela === 'certificado') renderCertificado();
      else { T = null; DG = null; renderMapa(); }
    }
    aplicarPreferencias();
    pintarBarras();
    if (!manterFoco) {
      const h1 = main.querySelector('h1');
      if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
      window.scrollTo(0, 0);
    }
    document.title = r.tela === 'mapa' ? t('tituloPagina') : (main.querySelector('h1') || {}).textContent + ' · Hermit.rs · Code Fauna';
  }
  function pintarBarras() {
    main.querySelectorAll('[data-largura]').forEach((el) => { el.style.width = el.dataset.largura + '%'; });
  }

  // ---------- Mapa ----------
  function renderMapa() {
    const total = MISSOES.length;
    const n = nFeitas();
    const prox = proximaMissao();
    const pct = Math.round((n / total) * 100);
    const xpMax = MISSOES.reduce((a, x) => a + (x.xp || 0), 0) || 1;
    const atual = prox ? mundoDe(prox.mundo) : null;
    const medidor = (f, valor, rotulo, cor) => '<div class="medidor">' + A.medidor(f, cor) + '<strong>' + valor + '</strong><span>' + rotulo + '</span></div>';
    let h = '<section class="capa"><div class="capa-cena" aria-hidden="true">' + A.estacao() + '<div class="capa-hermit">' + A.hermit({ estado: 'falando', pecas: pecasVisiveis() }) + '</div></div><div class="capa-texto">' +
      '<p class="sobre">' + t('capaSobre') + '</p><h1>' + t('capaTitulo') + '</h1><p class="lead">' + t('capaLead') + '</p>' +
      '<div class="linha-botoes">' + (prox ? '<button type="button" class="b-pri" data-acao="abrir-missao" data-v="' + prox.id + '">' + (n ? t('continuar') : t('comecar')) + '</button>' : '') +
      (cursoCompleto() ? '<button type="button" class="b-pri" data-acao="certificado">' + t('certificadoBotao') + '</button>' : '') +
      (pecasGanhas().length ? '<button type="button" class="b-sec" data-acao="concha">' + t('conchaBotao')(pecasGanhas().length) + '</button>' : '') + '</div></div>' +
      '<div class="painel-controle"><div class="medidores">' +
      medidor(n / total, n + '/' + total, t('nMissoes')) +
      medidor(nSelos() / MUNDOS.length, nSelos() + '/' + MUNDOS.length, t('nSelos'), A.cores.petroleoClaro) +
      medidor(xpTotal() / xpMax, String(xpTotal()), t('nXp'), A.cores.ambar) + '</div>' +
      '<div class="painel-rumo"><p class="placa-rotulo">' + t('painelEstacao') + '</p><div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + esc(t('missoesDe')(n, total)) + '"><i data-largura="' + pct + '"></i></div>' +
      (atual ? '<p class="proxima-parada">' + t('proximaParada') + ' <strong>' + t('setor') + ' ' + String(atual.numero).padStart(2, '0') + ' · ' + esc(tr(atual.nome)) + '</strong></p>' : '') +
      '</div></div></section>' + blocoPratica();
    // Planta da estação: o desenho (decorativo) e, por cima, uma grade com as placas de cada setor.
    h += '<section class="mapa-estacao" aria-labelledby="mapa-t"><h2 id="mapa-t" class="titulo-mapa">' + t('mapaTitulo') + '</h2>' +
      '<p class="pequeno sub-mapa">' + t('mapaSub') + '</p><div class="planta">' +
      A.planta(MUNDOS.map((m) => ({ id: m.cena, feito: mundoCompleto(m), aberto: aberto(m) }))) + '<div class="planta-grade">';
    MUNDOS.forEach((m, i) => {
      const ato = m.ato;
      if (i === 0 || MUNDOS[i - 1].ato !== ato) {
        h += '<h3 class="ato-placa lin-' + (2 * ato - 1) + '"><span class="ato-nome">' + t('atos')[ato - 1] + '</span><span class="ato-sub">' + t('atosSub')[ato - 1] + '</span></h3>';
      }
      const k = i - MUNDOS.findIndex((x) => x.ato === ato);
      const col = (ato % 2 ? k : 2 - k) + 1;
      const ab = aberto(m);
      const f = feitasMundo(m);
      const selo = seloMundo(m);
      const aqui = atual === m;
      h += '<div class="modulo col-' + col + ' lin-' + (2 * ato) + (aqui ? ' atual' : '') + (mundoCompleto(m) ? ' completo' : '') + '" data-setor="' + m.id + '">' +
        (aqui ? '<div class="hermit-mapa" aria-hidden="true"><span class="anda-corpo">' + A.hermit({ estado: 'falando', pecas: pecasVisiveis() }) + '</span><span class="placa-aqui">' + t('voceAqui') + '</span></div>' : '') +
        '<button type="button" class="mundo-cartao' + (ab ? '' : ' trancado') + '" data-acao="abrir-setor" data-v="' + m.id + '"' + (ab ? '' : ' aria-disabled="true"') + '>' +
        '<span class="mini">' + A.cena(m.cena, { ativa: mundoCompleto(m), mini: true }) + '</span><span class="info">' +
        '<span class="num">' + t('setor') + ' ' + String(m.numero).padStart(2, '0') + (ab ? '' : ' · ' + t('trancado')) + '</span>' +
        '<span class="nome">' + esc(tr(m.nome)) + '</span><span class="tema">' + esc(tr(m.tema)) + '</span>' +
        '<span class="rodape-c"><span>' + (ab ? t('missoesDe')(f, m.missoes.length) : t('trancadoDica')) + '</span>' +
        '<span class="selo' + (selo ? ' ganho' : '') + '">' + (ab ? IC.selo : IC.cadeado) + '<span class="so-leitor">' + (selo ? t('seloGanho') : t('seloFalta')) + '</span></span></span>' +
        (ab ? '<span class="medidor-linha" aria-hidden="true"><i data-largura="' + Math.round((f / m.missoes.length) * 100) + '"></i></span>' : '') +
        '</span></button></div>';
    });
    h += '</div></div></section>';
    h += '<div class="nota-livre"><span>' + t('jaProgramo') + '</span><div class="linha-botoes">' +
      (!S.livre && !n ? '<button type="button" class="b-sec" data-acao="diagnostico">' + t('fazerDiagnostico') + '</button>' : '') +
      '<button type="button" class="b-sec" data-acao="livre" aria-pressed="' + S.livre + '">' + (S.livre ? t('fecharTodos') : t('abrirTodos')) + '</button></div></div>';
    main.innerHTML = h;
    // o Hermit anda de lado pela estação, do setor em que a pessoa estava até o de agora
    if (atual) window.andarNoMapa(main.querySelector('.hermit-mapa'), Array.from(main.querySelectorAll('[data-setor]'), (el) => ({ id: el.dataset.setor, el })), atual.id);
  }

  // Painel de prática no mapa: treino de revisão, meta do dia (opcional) e a semana.
  function blocoPratica() {
    const total = Object.keys(S.revisao).filter(perguntaDoCartao).length;
    if (!total && !S.meta) return '';
    const venc = cartoesVencidos().length;
    const feitoHoje = S.dias[hoje()] || 0;
    const seq = sequencia();
    let h = '<section class="pratica" aria-labelledby="pratica-t"><div class="pratica-int"><div><h2 id="pratica-t">' + t('praticaTitulo') + '</h2>';
    h += '<p>' + (venc ? t('treinoVencidos')(venc) : total ? t('treinoEmDia') : t('treinoVazio')) + '</p>';
    h += '<div class="linha-botoes">' + (total ? '<button type="button" class="' + (venc ? 'b-pri' : 'b-sec') + '" data-acao="treino">' + t('treinoBotao') + '</button>' : '') + '</div></div>';
    h += '<div class="semana-box">';
    if (S.meta) {
      const ok = feitoHoje >= S.meta;
      h += '<p class="meta-hoje' + (ok ? ' ok' : '') + '">' + t('metaHoje')(Math.min(feitoHoje, S.meta), S.meta) + (ok ? ' ✓' : '') + '</p>';
    }
    h += '<ol class="semana" aria-label="' + esc(t('semanaRotulo')) + '">' + semana().map((d) =>
      '<li class="' + (d.feito ? 'feito' : '') + '"><span aria-hidden="true">' + t('diasCurtos')[d.dia] + '</span><span class="so-leitor">' + t('diasLongos')[d.dia] + ': ' + (d.feito ? t('praticado') : t('naoPraticado')) + '</span></li>').join('') + '</ol>';
    h += '<p class="pequeno">' + (seq ? t('sequencia')(seq) + ' ' : '') + t('folga') + '</p>';
    if (!S.meta) h += '<p class="pequeno">' + t('metaDica') + '</p>';
    return h + '</div></div></section>';
  }

  // ---------- Treino de 3 minutos ----------
  // Ordem em que as alternativas aparecem na tela.
  // O conteúdo guarda as alternativas numa ordem fixa, e o progresso salvo usa essa posição; por isso
  // só a exibição muda. A ordem é sorteada a cada visita e não muda enquanto a página está aberta
  // (nem ao trocar de idioma), para a pergunta não "pular" quando a tela é redesenhada.
  const SEMENTE = Math.floor(Math.random() * 2 ** 32);

  function sorteador(semente) { // mulberry32
    let a = semente >>> 0;
    return () => {
      a = (a + 0x6D2B79F5) | 0;
      let x = Math.imul(a ^ (a >>> 15), 1 | a);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 2 ** 32;
    };
  }

  // Devolve os índices originais na ordem de exibição: [2, 0, 1] mostra primeiro a alternativa 2.
  function ordemNaTela(opcoes, semente = SEMENTE) {
    let chave = semente >>> 0;
    for (const c of JSON.stringify(opcoes)) chave = Math.imul(chave ^ c.codePointAt(0), 16777619) >>> 0;
    const r = sorteador(chave);
    const ordem = opcoes.map((_, i) => i);
    for (let i = ordem.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [ordem[i], ordem[j]] = [ordem[j], ordem[i]];
    }
    return ordem;
  }

  let T = null;
  function novoTreino() {
    let fila = cartoesVencidos().sort((a, b) => S.revisao[a].proxima - S.revisao[b].proxima).slice(0, 5);
    const extra = !fila.length;
    if (extra) {
      // Nada vencido: treino livre com cartões sorteados, sem mexer na agenda.
      const todos = Object.keys(S.revisao).filter(perguntaDoCartao);
      fila = todos.sort(() => Math.random() - 0.5).slice(0, 3);
    }
    return { fila, i: 0, escolha: undefined, confirmada: false, certas: 0, extra, fim: false };
  }
  function renderTreino() {
    if (!T) T = novoTreino();
    let h = '<div class="cab-tela"><button type="button" class="b-link" data-acao="mapa">&lt; ' + t('voltarMapa') + '</button></div><section class="treino">';
    h += '<p class="sobre">' + t('treinoSobre') + '</p><h1>' + t('treinoTitulo') + '</h1>';
    if (!T.fila.length) {
      main.innerHTML = h + '<p>' + t('treinoVazio') + '</p></section>';
      return;
    }
    if (T.fim) {
      h += '<div class="ajuda-hermit conclusao" role="status">' + A.hermit({ estado: 'feliz' }) + '<div><h3>' + t('treinoFim')(T.certas, T.fila.length) + '</h3><p>' + (T.extra ? t('treinoFimExtra') : t('treinoFimTexto')) + '</p></div></div>' +
        '<div class="linha-botoes">' + (proximaMissao() ? '<button type="button" class="b-pri" data-acao="abrir-missao" data-v="' + proximaMissao().id + '">' + t('continuar') + '</button>' : '') +
        '<button type="button" class="b-sec" data-acao="mapa">' + t('voltarMapa') + '</button></div>';
      main.innerHTML = h + '</section>';
      return;
    }
    const k = T.fila[T.i];
    const q = perguntaDoCartao(k);
    const x = porId(k.split(':')[0]);
    h += '<p class="slide-cont">' + t('cartaoDe')(T.i + 1, T.fila.length) + ' · ' + esc(tr(x.titulo)) + '</p><div class="painel">' + blocoCodigo(q.codigo);
    h += '<fieldset class="opcoes"><legend>' + esc(tr(q.texto || q.pergunta)) + '</legend>';
    ordemNaTela(q.opcoes).forEach((i) => {
      const o = q.opcoes[i];
      let cl = '';
      if (T.confirmada && o.certa) cl = ' certa';
      else if (T.confirmada && T.escolha === i) cl = ' errada';
      h += '<label class="opcao' + cl + '"><input type="radio" name="q-treino" value="' + i + '" data-acao="escolher-treino"' + (T.escolha === i ? ' checked' : '') + (T.confirmada ? ' disabled' : '') + '><span>' + esc(tr(o)) + '</span></label>';
    });
    h += '</fieldset>';
    if (!T.confirmada) {
      h += '<p class="aviso-escolha" id="aviso-treino" hidden>' + t('escolhaUma') + '</p><div class="linha-botoes"><button type="button" class="b-pri" data-acao="confirmar-treino">' + t('confirmar') + '</button></div>';
    } else {
      const ok = q.opcoes[T.escolha] && q.opcoes[T.escolha].certa;
      h += '<div class="retorno ' + (ok ? 'ok' : 'alerta') + '" role="status"><h3>' + (ok ? t('certo') : t('quase')) + '</h3><p>' + esc(tr(q.explicacao)) + '</p>' +
        (T.extra ? '' : '<p class="pequeno">' + (ok ? t('voltaEm')(INTERVALOS[S.revisao[k].caixa]) : t('voltaAmanha')) + '</p>') + '</div>';
      if (q.resultado) h += '<p class="subrotulo">' + t('oQueAconteceu') + '</p>' + blocoResultado(q.resultado);
      h += '<div class="linha-botoes"><button type="button" class="b-pri" data-acao="proximo-cartao">' + (T.i === T.fila.length - 1 ? t('verResultado') : t('proximo')) + '</button></div>';
    }
    main.innerHTML = h + '</div></section>';
  }

  // ---------- Diagnóstico para quem já programa ----------
  // Uma pergunta por setor-chave. No primeiro erro, o jogo abre os setores até ali e sugere começar nele.
  // Nada é marcado como feito: XP e selos continuam vindo só das missões.
  let DG = null;
  const DIAG = ['control-if', 'machinery-funcoes', 'ownership-dono', 'borrowing-ref', 'lifetimes-validade', 'assembly-structs', 'protocols-traits', 'recovery-option', 'parallel-threads', 'cargo-modulos'];
  function renderDiagnostico() {
    if (!DG) DG = { i: 0, escolha: undefined, confirmada: false, resultado: null };
    let h = '<div class="cab-tela"><button type="button" class="b-link" data-acao="mapa">&lt; ' + t('voltarMapa') + '</button></div><section class="treino">';
    h += '<p class="sobre">' + t('diagSobre') + '</p><h1>' + t('diagTitulo') + '</h1>';
    if (DG.resultado !== null) {
      const m = MUNDOS[DG.resultado];
      h += '<div class="retorno ok conclusao" role="status"><h3>' + (m ? t('diagComece')(String(m.numero).padStart(2, '0'), tr(m.nome)) : t('diagTudo')) + '</h3><p>' + t('diagExplica') + '</p></div>' +
        '<div class="linha-botoes"><button type="button" class="b-pri" data-acao="abrir-setor" data-v="' + (m || MUNDOS[MUNDOS.length - 1]).id + '">' + t('diagIr') + '</button>' +
        '<button type="button" class="b-sec" data-acao="mapa">' + t('voltarMapa') + '</button></div>';
      main.innerHTML = h + '</section>';
      return;
    }
    const x = porId(DIAG[DG.i]);
    const q = x.pergunta;
    h += '<p class="pequeno">' + t('diagIntro') + '</p><p class="slide-cont">' + t('cartaoDe')(DG.i + 1, DIAG.length) + ' · ' + t('setor') + ' ' + String(MUNDOS.indexOf(mundoDe(x.mundo)) + 1).padStart(2, '0') + '</p><div class="painel">' + blocoCodigo(q.codigo);
    h += '<fieldset class="opcoes"><legend>' + esc(tr(q.texto)) + '</legend>';
    ordemNaTela(q.opcoes).forEach((i) => {
      const o = q.opcoes[i];
      h += '<label class="opcao"><input type="radio" name="q-diag" value="' + i + '" data-acao="escolher-diag"' + (DG.escolha === i ? ' checked' : '') + '><span>' + esc(tr(o)) + '</span></label>';
    });
    h += '</fieldset><p class="aviso-escolha" id="aviso-diag" hidden>' + t('escolhaUma') + '</p><div class="linha-botoes"><button type="button" class="b-pri" data-acao="confirmar-diag">' + t('confirmar') + '</button>' +
      '<button type="button" class="b-sec" data-acao="nao-sei-diag">' + t('naoSei') + '</button></div>';
    main.innerHTML = h + '</div></section>';
  }
  function fimDiagnostico(i) {
    // i = índice no DIAG da primeira pergunta errada (ou DIAG.length se acertou tudo).
    const alvo = i < DIAG.length ? MUNDOS.indexOf(mundoDe(porId(DIAG[i]).mundo)) : MUNDOS.length - 1;
    S.inicio = Math.max(S.inicio || 0, alvo + 1);
    salvar();
    METRICAS.ev('nivel', { detalhe: 'diagnostico:setor ' + (alvo + 1) });
    DG.resultado = i < DIAG.length ? alvo : -1;
    render();
  }

  // ---------- Concha do Hermit ----------
  function renderConcha() {
    const ganhas = pecasGanhas();
    let h = '<div class="cab-tela"><button type="button" class="b-link" data-acao="mapa">&lt; ' + t('voltarMapa') + '</button></div><section class="concha-tela">' +
      '<div class="concha-hermit">' + A.hermit({ estado: 'feliz', pecas: pecasVisiveis(), titulo: t('conchaRotulo')(pecasVisiveis().length) }) + '</div><div>' +
      '<p class="sobre">' + t('conchaSobre') + '</p><h1>' + t('conchaTitulo') + '</h1><p class="lead">' + t('conchaTexto') + '</p><ul class="pecas">';
    MUNDOS.forEach((m) => {
      if (A.pecas.indexOf(m.id) < 0) return;
      const tem = ganhas.indexOf(m.id) >= 0;
      const vis = tem && S.ocultas.indexOf(m.id) < 0;
      h += '<li class="' + (tem ? 'ganha' : 'falta') + '">' + A.peca(m.id) + '<span class="peca-nome">' + (tem ? '' : IC.cadeado) + esc(t('pecas')[m.id]) + '<small>' + t('setor') + ' ' + String(m.numero).padStart(2, '0') + ' · ' + esc(tr(m.nome)) + '</small></span>' +
        (tem ? '<button type="button" class="b-sec" data-acao="peca" data-v="' + m.id + '" aria-pressed="' + vis + '" aria-label="' + esc(t('mostrarPeca')(t('pecas')[m.id])) + '">' + (vis ? t('naConcha') : t('guardada')) + '</button>'
             : '<span class="pequeno">' + t('termineSetor') + '</span>') + '</li>';
    });
    main.innerHTML = h + '</ul></div></section>';
  }

  // ---------- Certificado ----------
  // Feito no navegador, sem servidor: a pessoa escreve o nome (fica só neste aparelho) e imprime ou salva em PDF.
  function renderCertificado() {
    const total = MISSOES.length;
    const n = nFeitas();
    let h = '<div class="cab-tela nao-imprimir"><button type="button" class="b-link" data-acao="mapa">&lt; ' + t('voltarMapa') + '</button></div>';
    if (!cursoCompleto()) {
      const faltam = MUNDOS.filter((m) => !mundoCompleto(m));
      h += '<section class="treino"><p class="sobre">' + t('certificadoSobre') + '</p><h1>' + t('certificadoTitulo') + '</h1>' +
        '<p class="lead">' + t('certificadoFalta')(total - n, total) + '</p><ul class="lista-volta">' +
        faltam.map((m) => '<li>' + t('setor') + ' ' + String(m.numero).padStart(2, '0') + ' · ' + esc(tr(m.nome)) + ': ' + t('missoesDe')(feitasMundo(m), m.missoes.length) + '</li>').join('') + '</ul>' +
        (proximaMissao() ? '<div class="linha-botoes"><button type="button" class="b-pri" data-acao="abrir-missao" data-v="' + proximaMissao().id + '">' + t('continuar') + '</button></div>' : '') + '</section>';
      main.innerHTML = h;
      return;
    }
    const data = new Date(S.concluidoEm || Date.now()).toLocaleDateString(S.idioma === 'en' ? 'en-US' : 'pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    // Carga horária oficial do curso vem do hub (a mesma do validador); sem ele, a estimativa local.
    const CF = window.CodeFaunaCertificado;
    const horas = (CF && CF.cargaHoraria && CF.cargaHoraria('rs')) || Math.round(MISSOES.reduce((a, x) => a + minutos(x), 0) / 60);
    h += '<div class="form-certificado nao-imprimir"><label for="nome-cert">' + t('seuNome') + '</label><input id="nome-cert" type="text" maxlength="80" autocomplete="name" value="' + esc(S.nomeCertificado || '') + '">' +
      '<p class="pequeno">' + t('nomeLocal') + '</p><div class="linha-botoes"><button type="button" class="b-pri" data-acao="imprimir">' + t('imprimir') + '</button></div>' +
      '<section class="cert-validacao" aria-labelledby="cert-val-t"><h2 id="cert-val-t">' + t('certValTitulo') + '</h2><div id="cert-val"></div><p id="cert-status" class="pequeno" role="status" aria-live="polite"></p></section></div>';
    h += '<article class="certificado" aria-labelledby="cert-t"><div class="cert-borda">' +
      '<div class="cert-topo">' + A.hermit({ estado: 'feliz', pecas: pecasVisiveis() }) + '<p class="cert-marca">Hermit.rs · Code Fauna</p></div>' +
      '<h1 id="cert-t">' + t('certificadoTitulo') + '</h1><p>' + t('certificaQue') + '</p>' +
      '<p class="cert-nome" id="cert-nome">' + esc(S.nomeCertificado || t('nomeVazio')) + '</p>' +
      '<p>' + t('certificadoTexto')(total, MUNDOS.length) + '</p>' +
      '<p class="cert-carga">' + t('cargaHoraria')(horas) + '</p>' +
      '<p class="cert-temas">' + MUNDOS.map((m) => esc(tr(m.tema))).join(' · ') + '</p>' +
      '<div class="cert-rodape"><span>' + t('concluidoEm') + ' ' + esc(data) + '</span><span>' + xpTotal() + ' XP · ' + nSelos() + '/' + MUNDOS.length + ' ' + t('nSelos') + '</span></div>' +
      '<div id="cert-cod"></div>' +
      '<p class="cert-aviso">' + t('certificadoAviso') + '</p></div></article>';
    main.innerHTML = h;
    pintarValidacao();
    const campo = $('#nome-cert');
    campo.addEventListener('input', () => { S.nomeCertificado = campo.value; $('#cert-nome').textContent = campo.value || t('nomeVazio'); salvarDepois(); pintarValidacao(); });
  }

  // Código de validação: só vale se o nome impresso for o mesmo que foi emitido pela conta.
  function certificadoValido() {
    const c = S.certificado;
    return c && c.codigo && c.nome === (S.nomeCertificado || '').trim() ? c : null;
  }
  function pintarValidacao() {
    const val = $('#cert-val'), cod = $('#cert-cod');
    if (!val || !cod) return;
    const c = certificadoValido();
    const CF = window.CodeFaunaCertificado;
    if (c) {
      val.innerHTML = '<p>' + t('certValOk') + ' <code class="cert-cod-texto">' + esc(c.codigo) + '</code></p>' +
        '<p class="pequeno"><a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + t('certValAbrir') + '</a></p>';
      const qr = CF ? CF.qrSvg(c.codigo, { alt: t('certQrAlt')(c.codigo) }) : '';
      cod.innerHTML = '<div class="cert-validar">' + (qr ? '<div class="cert-qr">' + qr + '</div>' : '') +
        '<div><p class="cert-codigo">' + esc(c.codigo) + '</p><p class="cert-confira">' + t('certConfira') + '</p></div></div>';
      return;
    }
    let h = '';
    if (S.certificado && S.certificado.codigo) h += '<p class="pequeno">' + t('certValNomeMudou') + '</p>';
    if (NUVEM.logado) {
      h += '<p>' + t('certValExplica') + '</p><div class="linha-botoes"><button type="button" class="b-sec" data-acao="emitir-cert">' + t('certValEmitir') + '</button></div>';
    } else {
      h += '<p>' + t('certValEntrar') + '</p>' + botoesLogin();
    }
    val.innerHTML = h;
    cod.innerHTML = '<p class="cert-sem-codigo">' + t('certSemCodigo') + '</p>';
  }
  async function emitirCert(el) {
    const st = $('#cert-status');
    const nome = (S.nomeCertificado || '').trim();
    if (nome.length < 2) { st.textContent = t('certErro').nome_invalido; $('#nome-cert').focus(); return; }
    el.disabled = true;
    st.textContent = t('certEmitindo');
    try {
      const c = await NUVEM.emitirCertificado(nome);
      S.certificado = { codigo: c.codigo, nome: c.nome, url: c.url, emitido_em: c.emitido_em };
      S.nomeCertificado = c.nome;
      salvar();
      SOM.tocar('sucesso');
      METRICAS.ev('nivel', { detalhe: 'certificado:emitido' });
      pintarValidacao();
      $('#cert-status').textContent = t('certPronto');
    } catch (e) {
      el.disabled = false;
      const m = (e && e.motivo) || 'rede';
      st.textContent = e && e.texto ? e.texto : m === 'curso_incompleto' && e.minimo ? t('certFaltaConta')(e.minimo - (e.feitos || 0)) : (t('certErro')[m] || t('certErro').rede);
    }
  }

  // ---------- Setor ----------
  function renderSetor(m) {
    const f = feitasMundo(m);
    const pct = Math.round((f / m.missoes.length) * 100);
    let h = '<div class="cab-tela"><button type="button" class="b-link" data-acao="mapa">&lt; ' + t('voltarMapa') + '</button></div>' +
      '<section class="mundo-topo"><div class="cena' + (mundoCompleto(m) ? ' ativa' : '') + '">' + A.cena(m.cena, { ativa: mundoCompleto(m) }) +
      '<div class="hermit-sala" aria-hidden="true">' + A.hermit({ estado: mundoCompleto(m) ? 'feliz' : 'falando', pecas: pecasVisiveis() }) + '</div></div><div class="placa-titulo">' +
      '<p class="sobre">' + t('setor') + ' ' + String(m.numero).padStart(2, '0') + ' · ' + t('atos')[m.ato - 1] + '</p>' +
      '<h1>' + esc(tr(m.nome)) + '</h1><p class="lead">' + esc(tr(m.tema)) + '</p>' +
      '<div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '" aria-label="' + esc(t('missoesDe')(f, m.missoes.length)) + '"><i data-largura="' + pct + '"></i></div>' +
      '<p class="sub-barra">' + t('missoesDe')(f, m.missoes.length) + ' · <span class="selo' + (seloMundo(m) ? ' ganho' : '') + '">' + IC.selo + (seloMundo(m) ? t('seloGanho') : t('seloFalta')) + '</span></p>' +
      '<p class="pequeno">' + t('seloExplica') + '</p></div></section><ol class="missoes">';
    const proxSetor = m.missoes.find((x) => !feita(x.id));
    m.missoes.forEach((x, i) => {
      const ok = feita(x.id);
      h += '<li><button type="button" class="missao-item' + (ok ? ' feita' : '') + (x === proxSetor ? ' proxima' : '') + '" data-acao="abrir-missao" data-v="' + x.id + '">' +
        '<span class="ic">' + (ok ? IC.ok : IC[x.tipo]) + '</span><span><span class="tipo">' + (i + 1) + ' · ' + rotuloTipo(x) + ' · ' + esc(t('falas')[x.personagem] || 'Hermit') + '</span>' +
        '<span class="tit">' + esc(tr(x.titulo)) + '</span></span>' +
        '<span class="lado">' + (ok ? '<span class="ok">' + t('feita') + '</span>' : tempo(x) + '<br>' + x.xp + ' XP') + '</span></button></li>';
    });
    main.innerHTML = h + '</ol>';
  }

  // ---------- Missão ----------
  function etapasDe(x) {
    if (x.tipo === 'licao') return ['aprender', 'pergunta'];
    if (x.tipo === 'reparo') return ['contexto', 'previsao', 'reparo', 'transferencia', 'resultado'];
    if (x.tipo === 'guiado') return ['contexto', 'exercicio', 'resultado'];
    return ['contexto', 'reparo', 'transferencia', 'resultado'];
  }
  function novaMissao(x) {
    return {
      missao: x, etapas: etapasDe(x), etapa: 0, slide: 0,
      resp: {}, // respostas por pergunta: { escolha, confirmada }
      pistas: 0, tentativas: 0, verificando: false, ultimo: null, solucao: false, aprovado: feita(x.id), xpGanho: 0, seloNovo: false,
      humor: '',
      ex: 0, lac: {}, ordem: {}, exOk: {}, exErros: {}, revelou: 0 // exercícios guiados
    };
  }
  const etapaAtual = () => M.etapas[M.etapa];

  function renderMissao() {
    const x = M.missao;
    const mundo = mundoDe(x.mundo);
    const nomes = x.tipo === 'licao' ? t('etapasLicao') : x.tipo === 'reparo' ? t('etapasReparo') : x.tipo === 'guiado' ? t('etapasGuiado') : t('etapasDesafio');
    const et = etapaAtual();
    const ativa = M.aprovado || et === 'resultado';
    let h = '<div class="cab-tela"><button type="button" class="b-link" data-acao="abrir-setor" data-v="' + mundo.id + '">&lt; ' + t('voltarSetor') + ' ' + esc(tr(mundo.nome)) + '</button></div>' +
      '<div class="missao-grade oficina-parede"><aside class="coluna-cena"><div class="cena' + (ativa ? ' ativa' : '') + '">' + A.cena(mundo.cena, { ativa }) +
      (x.personagem && x.personagem !== 'hermit' ? '<div class="hermit-sala" aria-hidden="true">' + A.hermit({ estado: M.humor || (ativa ? 'feliz' : ''), pecas: pecasVisiveis() }) + '</div>' : '') + '</div>';
    if (x.estado) {
      h += '<div class="cartao-estado"><p class="rotulo">' + (ativa ? t('estadoDepois') : t('estadoAntes')) + '</p><p>' + esc(tr(ativa ? x.estado.depois : x.estado.antes)) + '</p></div>';
    }
    h += '<div class="fala"><div class="personagem' + (x.personagem === 'hermit' || !x.personagem ? ' eh-hermit' : '') + '">' + (x.personagem === 'hermit' || !x.personagem ? A.hermit({ estado: M.humor || 'falando', pecas: pecasVisiveis() }) : A.personagem(x.personagem)) + '</div>' +
      '<div class="balao" aria-live="polite"><p class="quem">' + esc(t('falas')[x.personagem] || 'Hermit') + '</p>' + falaAtual() + '</div></div></aside>';
    h += '<section class="painel-missao"><p class="sobre">' + rotuloTipo(x) + ' · ' + tempo(x) + ' · ' + x.xp + ' XP</p><h1>' + esc(tr(x.titulo)) + '</h1>' +
      '<ol class="etapas" aria-label="' + t('etapasRotulo') + '">' + nomes.map((n, i) => '<li' + (i === M.etapa ? ' aria-current="step"' : '') + (i < M.etapa ? ' class="feita"' : '') + '>' + n + '</li>').join('') + '</ol>' +
      '<div class="painel">' + corpoEtapa() + '</div></section></div>';
    main.innerHTML = h;
    ligarOficina();
    // o bicho que fala na lição dá um oi para quem fica parado
    window.gestoDeEspera(main.querySelector('.fala .personagem'), t('oi'));
  }

  function falaAtual() {
    const x = M.missao;
    const et = etapaAtual();
    const p = (s) => '<p>' + esc(s) + '</p>';
    if (M.humor === 'feliz') return p(t('falaAprovado'));
    if (M.humor === 'erro') return p(t('falaErro'));
    if (et === 'contexto') return (x.briefing || []).map((b) => p(tr(b))).join('');
    if (et === 'aprender' && x.slides[M.slide].palpite) return p(t('falaPalpite'));
    if (et === 'aprender') return p(x.slides[M.slide].codigo ? t('falaSlideCodigo') : t('falaSlide'));
    if (et === 'pergunta') return p(t('falaPergunta'));
    if (et === 'exercicio') return p(M.exOk[M.ex] ? t('falaAprovado') : t(x.exercicios[M.ex].tipo === 'montar' ? 'falaMontar' : 'falaLacunas'));
    if (et === 'reparo' || et === 'previsao') return p(tr(x.objetivo));
    if (et === 'transferencia') return p(t('transferencia'));
    if (et === 'resultado') return p(t('falaAprovado'));
    return p(t('falaCapa'));
  }

  // O palpite: a pessoa diz o que o exemplo escreve antes de ver a saída real. É a primeira pergunta da lição.
  function palpiteDe(s) {
    const o = (x) => ({ pt: x, en: x });
    return {
      texto: { pt: t('palpite'), en: t('palpite') }, codigo: s.codigo, explicacao: s.palpite.porque,
      opcoes: [Object.assign(o(s.saida), { certa: true })].concat(s.palpite.erradas.map(o)), resultado: { tipo: 'saida', texto: s.saida }
    };
  }
  function pergunta(chave, q, opts) {
    const r = M.resp[chave] || {};
    const confirmada = !!r.confirmada;
    let h = blocoCodigo(q.codigo);
    h += '<fieldset class="opcoes' + (opts.classe ? ' ' + opts.classe : '') + '"><legend>' + esc(tr(q.texto || q.pergunta)) + '</legend>';
    ordemNaTela(q.opcoes).forEach((i) => {
      const o = q.opcoes[i];
      let cl = '';
      if (confirmada && o.certa) cl = ' certa';
      else if (confirmada && r.escolha === i) cl = ' errada';
      h += '<label class="opcao' + cl + '"><input type="radio" name="q-' + chave + '" value="' + i + '" data-acao="escolher" data-chave="' + chave + '"' +
        (r.escolha === i ? ' checked' : '') + (confirmada ? ' disabled' : '') + '><span>' + esc(tr(o)) + '</span></label>';
    });
    h += '</fieldset>';
    if (!confirmada) {
      h += '<p class="aviso-escolha" id="aviso-' + chave + '" hidden>' + t('escolhaUma') + '</p>' +
        '<div class="linha-botoes">' + (opts.antes || '') + '<button type="button" class="b-pri" data-acao="confirmar" data-chave="' + chave + '">' + t('confirmar') + '</button></div>';
    } else {
      const acertou = q.opcoes[r.escolha] && q.opcoes[r.escolha].certa;
      h += '<div class="retorno ' + (acertou ? 'ok' : 'alerta') + '" role="status"><h3>' + (acertou ? t('certo') : t('quase')) + '</h3><p>' + esc(tr(q.explicacao)) + '</p></div>';
      if (q.resultado) h += '<p class="subrotulo">' + t('oQueAconteceu') + '</p>' + blocoResultado(q.resultado);
      h += '<div class="linha-botoes">' + opts.depois + '</div>';
    }
    return h;
  }

  function corpoEtapa() {
    const x = M.missao;
    const et = etapaAtual();
    if (et === 'aprender') {
      const s = x.slides[M.slide];
      const ultimo = M.slide === x.slides.length - 1;
      const voltar = M.slide > 0 ? '<button type="button" class="b-sec" data-acao="slide" data-v="-1">' + t('anterior') + '</button>' : '';
      const seguir = '<button type="button" class="b-pri" data-acao="' + (ultimo ? 'avancar' : 'slide') + '" data-v="1">' + (ultimo ? t('irPergunta') : t('proximo')) + '</button>';
      return '<h2>' + IC.licao + t('etapasLicao')[0] + '</h2><p class="slide-cont">' + t('slideDe')(M.slide + 1, x.slides.length) + '</p>' +
        '<p class="texto-slide">' + esc(tr(s.texto)) + '</p>' + (s.palpite ? pergunta('palpite' + M.slide, palpiteDe(s), { classe: 'saidas', antes: voltar, depois: voltar + seguir }) : blocoCodigo(s.codigo) +
        (s.saida !== undefined ? blocoResultado({ tipo: 'saida', texto: s.saida }) : '') +
        '<div class="linha-botoes">' + voltar + seguir + '</div>');
    }
    if (et === 'pergunta') {
      return '<h2>' + t('etapasLicao')[1] + '</h2>' + pergunta('licao', x.pergunta, { depois: '<button type="button" class="b-pri" data-acao="concluir">' + t('verResultado') + '</button>' }) +
        (M.concluida ? blocoConclusao() : '');
    }
    if (et === 'contexto') {
      return '<h2>' + t('etapasReparo')[0] + '</h2>' + (x.briefing || []).map((b) => '<p>' + esc(tr(b)) + '</p>').join('') +
        (x.objetivo ? '<div class="retorno"><h3>' + t('objetivo') + '</h3><p>' + esc(tr(x.objetivo)) + '</p></div>' : '') +
        '<div class="linha-botoes"><button type="button" class="b-pri" data-acao="avancar">' + (x.tipo === 'reparo' ? t('irPrevisao') : x.tipo === 'guiado' ? t('irExercicios') : t('irReparo')) + '</button></div>';
    }
    if (et === 'exercicio') return corpoExercicio();
    if (et === 'previsao') {
      return '<h2>' + t('etapasReparo')[1] + '</h2>' + pergunta('previsao', x.previsao, { depois: '<button type="button" class="b-pri" data-acao="avancar">' + t('irReparo') + '</button>' });
    }
    if (et === 'reparo') return corpoOficina();
    if (et === 'transferencia') {
      return '<h2>' + t('transferencia') + '</h2>' + pergunta('transf', x.transferencia, { depois: '<button type="button" class="b-pri" data-acao="concluir">' + t('verResultado') + '</button>' });
    }
    if (et === 'resultado') return blocoConclusao();
    return '';
  }

  // ---------- Exercício guiado (lacunas e montar linhas) ----------
  // Roda só no navegador: o gerador já conferiu com o rustc que a resposta certa funciona
  // e que as erradas não, então o retorno é imediato e não depende do Playground.
  function ordemAtual(e) {
    if (!M.ordem[M.ex]) M.ordem[M.ex] = e.ordem.slice();
    return M.ordem[M.ex];
  }
  function corpoExercicio() {
    const x = M.missao;
    const e = x.exercicios[M.ex];
    const ok = !!M.exOk[M.ex];
    const erros = M.exErros[M.ex] || 0;
    const ultimo = M.ex === x.exercicios.length - 1;
    let h = '<h2>' + IC.guiado + (e.tipo === 'montar' ? t('montarTitulo') : t('lacunasTitulo')) + '</h2>' +
      '<p class="slide-cont">' + t('exercicioDe')(M.ex + 1, x.exercicios.length) + '</p><p class="texto-slide" id="enunciado">' + esc(tr(e.texto)) + '</p>';
    if (e.tipo === 'lacunas') {
      const resp = M.lac[M.ex] || [];
      const marcadas = M.marcadas || {};
      const sel = (k) => {
        const l = e.lacunas[k];
        const v = resp[k];
        const errada = !ok && marcadas[M.ex] && marcadas[M.ex][k] === false;
        return '<select class="lacuna' + (errada ? ' errada' : '') + (ok ? ' certa' : '') + '" data-acao="lacuna" data-k="' + k + '" aria-label="' + esc(t('lacunaN')(k + 1)) + '"' +
          (errada ? ' aria-invalid="true"' : '') + (ok ? ' disabled' : '') + '><option value="">' + t('escolher') + '</option>' +
          ordemNaTela(l.opcoes).map((j) => '<option value="' + j + '"' + (v === j ? ' selected' : '') + '>' + (l.opcoes[j] === '' ? t('nada') : esc(l.opcoes[j])) + '</option>').join('') + '</select>';
      };
      const html = destacar(e.codigo).replace(/__(\d+)__/g, (m0, k) => sel(Number(k)));
      h += '<pre class="codigo com-lacunas" aria-describedby="enunciado"><code>' + html + '</code></pre>';
      h += '<p class="pequeno">' + t('lacunasDica') + '</p>';
    } else {
      const ordem = ordemAtual(e);
      const certo = !ok && M.marcadas && M.marcadas[M.ex];
      if (e.prefixo) h += '<pre class="codigo fixo" aria-label="' + esc(t('codigoAntes')) + '"><code>' + destacar(e.prefixo) + '</code></pre>';
      h += '<ol class="montar" aria-label="' + esc(t('montarRotulo')) + '">' + ordem.map((i, pos) => {
        const lin = e.linhas[i];
        const marca = certo ? (certo[pos] ? ' no-lugar' : ' fora') : '';
        const rot = lin.trim();
        return '<li class="linha-montar' + marca + (ok ? ' no-lugar' : '') + '"><code>' + destacar(lin) + '</code>' +
          (ok ? '' : '<span class="setas"><button type="button" class="b-seta" data-acao="mover" data-v="-1" data-pos="' + pos + '"' + (pos === 0 ? ' disabled' : '') + ' aria-label="' + esc(t('subir')(rot)) + '">\u2191</button>' +
          '<button type="button" class="b-seta" data-acao="mover" data-v="1" data-pos="' + pos + '"' + (pos === ordem.length - 1 ? ' disabled' : '') + ' aria-label="' + esc(t('descer')(rot)) + '">\u2193</button></span>') + '</li>';
      }).join('') + '</ol>';
      if (e.sufixo) h += '<pre class="codigo fixo" aria-label="' + esc(t('codigoDepois')) + '"><code>' + destacar(e.sufixo) + '</code></pre>';
    }
    h += '<div id="retorno-ex" aria-live="polite">';
    if (ok) {
      h += '<div class="retorno ok" role="status"><h3>' + t('certo') + '</h3><p>' + esc(tr(e.explicacao)) + '</p></div>' +
        (e.saida ? blocoResultado({ tipo: 'saida', texto: e.saida }) : '') +
        '<div class="linha-botoes"><button type="button" class="b-pri" data-acao="' + (ultimo ? 'concluir' : 'proximo-ex') + '">' + (ultimo ? t('verResultado') : t('proximoExercicio')) + '</button></div>';
    } else {
      if (M.retornoEx) h += '<div class="retorno alerta" role="status"><h3>' + esc(M.retornoEx) + '</h3></div>';
      h += '<div class="linha-botoes"><button type="button" class="b-pri" data-acao="conferir-ex">' + t('conferir') + '</button>' +
        (erros >= 2 ? '<button type="button" class="b-sec" data-acao="revelar-ex">' + t('mostrarResposta') + '</button>' : '') + '</div>';
      if (erros >= 2) h += '<p class="pequeno">' + t('revelarAviso') + '</p>';
    }
    h += '</div>';
    return h;
  }
  function conferirExercicio() {
    const e = M.missao.exercicios[M.ex];
    M.marcadas = M.marcadas || {};
    let ok;
    if (e.tipo === 'lacunas') {
      const resp = M.lac[M.ex] || [];
      if (resp.length < e.lacunas.length || resp.some((v) => v === undefined || v === null)) { M.retornoEx = t('preenchaTodas'); renderMissao(); focarRetornoEx(); return; }
      const marca = e.lacunas.map((l, k) => resp[k] === l.certa);
      const n = marca.filter(Boolean).length;
      ok = n === marca.length;
      M.marcadas[M.ex] = marca;
      M.retornoEx = ok ? '' : t('lacunasCertas')(n, marca.length);
    } else {
      const ordem = ordemAtual(e);
      const marca = ordem.map((i, pos) => e.linhas[i] === e.linhas[pos]);
      const n = marca.filter(Boolean).length;
      ok = n === marca.length;
      M.marcadas[M.ex] = marca;
      M.retornoEx = ok ? '' : t('linhasNoLugar')(n, marca.length);
    }
    METRICAS.ev('resposta', { licao: M.missao.id, exercicio: 'ex' + M.ex, acertou: ok });
    if (ok) { M.exOk[M.ex] = true; humor('feliz'); SOM.tocar('certo'); anunciar(t('certo')); }
    else { M.exErros[M.ex] = (M.exErros[M.ex] || 0) + 1; humor('erro'); SOM.tocar('erro'); }
    renderMissao();
    focarRetornoEx();
  }
  function focarRetornoEx() {
    const r = main.querySelector('#retorno-ex .retorno, #retorno-ex .b-pri');
    if (r) { r.setAttribute('tabindex', '-1'); r.focus(); }
  }

  function blocoConclusao() {
    const x = M.missao;
    const mundo = mundoDe(x.mundo);
    const idx = mundo.missoes.indexOf(x);
    const prox = mundo.missoes[idx + 1];
    const proxGeral = !prox ? proximaMissao() : null;
    let h = '<div class="retorno ok conclusao" role="status"><h3>' + t('resultado') + (M.xpGanho ? ' · ' + t('xpGanho')(M.xpGanho) : '') + '</h3>';
    if (x.solucaoComentario && x.tipo !== 'licao') h += '<p>' + esc(tr(x.solucaoComentario)) + '</p>';
    if (M.seloNovo) h += '<p class="selo-msg selo-novo">' + IC.selo + ' ' + t('seloNovo')(tr(mundo.nome)) + '</p>';
    if (!prox && mundoCompleto(mundo)) h += '<p>' + t('setorCompleto') + '</p>';
    if (M.pecaNova) h += '<p class="selo-msg">' + t('pecaNova')(t('pecas')[mundo.id]) + '</p>';
    if (M.cursoNovo) h += '<p class="selo-msg">' + t('cursoCompleto') + '</p>';
    h += '</div><div class="linha-botoes">';
    if (M.cursoNovo) h += '<button type="button" class="b-pri" data-acao="certificado">' + t('certificadoBotao') + '</button>';
    if (M.pecaNova) h += '<button type="button" class="b-sec" data-acao="concha">' + t('verConcha') + '</button>';
    if (prox) h += '<button type="button" class="b-pri" data-acao="abrir-missao" data-v="' + prox.id + '">' + t('proximaMissao') + '</button>';
    else if (proxGeral) h += '<button type="button" class="b-pri" data-acao="abrir-missao" data-v="' + proxGeral.id + '">' + t('proximaMissao') + '</button>';
    h += '<button type="button" class="b-sec" data-acao="abrir-setor" data-v="' + mundo.id + '">' + t('voltarAoSetor') + '</button></div>';
    return h;
  }

  function codigoAtual() {
    const x = M.missao;
    return S.codigo[x.id] !== undefined ? S.codigo[x.id] : x.codigo.inicial;
  }

  function corpoOficina() {
    const x = M.missao;
    const cod = codigoAtual();
    let h = '<h2>' + IC.reparo + t('oficina') + '</h2>' +
      '<p class="dica-teclado" id="dica-oficina">' + t('dicaTeclado') + '</p>' +
      '<div class="oficina"><pre class="numeros-linha" aria-hidden="true"></pre>' +
      '<div class="editor-area"><pre class="realce" aria-hidden="true"><code></code></pre><textarea id="editor" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="' + esc(t('oficina')) + '" aria-describedby="dica-oficina" maxlength="' + MOTOR.LIMITE_CARACTERES + '">' + esc(cod) + '</textarea></div></div>' +
      '<div class="linha-botoes"><button type="button" class="b-pri" data-acao="verificar"' + (M.verificando ? ' disabled aria-busy="true"' : '') + '>' +
      (M.verificando ? '<span class="carregando"></span>' + t('verificando') : t('verificar')) + '</button>' +
      '<button type="button" class="b-sec" data-acao="pista"' + (M.pistas >= x.pistas.length ? ' disabled' : '') + '>' + t('pedirPista') + '</button>' +
      '<button type="button" class="b-sec" data-acao="restaurar">' + t('restaurar') + '</button></div>';
    if (M.pistas) {
      h += '<ol class="pistas" aria-label="' + t('pedirPista') + '">' + x.pistas.slice(0, M.pistas).map((p, i) => '<li><strong>' + t('pistaN')(i + 1) + ':</strong> ' + esc(tr(p)) + '</li>').join('') + '</ol>';
    }
    h += '<div id="resultado-oficina" aria-live="polite">' + blocoUltimo() + '</div>';
    if (M.tentativas > 0 && !M.aprovado) {
      h += M.solucao
        ? '<p class="subrotulo">' + t('solucao') + '</p>' + blocoCodigo(x.codigo.solucao) + '<div class="linha-botoes"><button type="button" class="b-sec" data-acao="usar-solucao">' + t('usarSolucao') + '</button></div>'
        : '<div class="linha-botoes"><button type="button" class="b-link" data-acao="solucao">' + t('verSolucao') + '</button></div>';
    } else if (!M.aprovado) {
      h += '<p class="pequeno">' + t('solucaoAviso') + '</p>';
    }
    return h;
  }

  function blocoUltimo() {
    const r = M.ultimo;
    if (!r) return '';
    if (r.tipo === 'aprovado') {
      return '<div class="retorno ok" role="status"><h3>' + t('aprovado') + '</h3></div>' +
        (r.saida ? blocoResultado({ tipo: 'saida', texto: r.saida }) : '') +
        '<div class="linha-botoes"><button type="button" class="b-pri" data-acao="avancar">' + t('irTransferencia') + '</button></div>';
    }
    let h = '<div class="retorno alerta" role="status"><h3>' + esc(t('falhas')[r.tipo] || t('falhas').servico) + '</h3>';
    if (r.tipo === 'resultado' && r.falha && M.missao.falhas && M.missao.falhas[r.falha]) h += '<p>' + esc(tr(M.missao.falhas[r.falha])) + '</p>';
    h += '</div>';
    if (r.diagnostico && r.tipo !== 'servico') h += blocoResultado({ tipo: r.tipo === 'execucao' ? 'panico' : 'compilacao', texto: r.diagnostico });
    if (r.saida) h += blocoResultado({ tipo: 'saida', texto: r.saida });
    if (r.tipo === 'servico') {
      h += '<p>' + t('servicoPlanoB') + '</p><div class="linha-botoes"><button type="button" class="b-pri" data-acao="verificar">' + t('tentarDeNovo') + '</button>' +
        '<button type="button" class="b-sec" data-acao="sem-verificar">' + t('seguirSemVerificar') + '</button></div>';
    } else if (M.tentativas >= 4 && !M.solucao) {
      h += '<div class="ajuda-hermit">' + A.hermit({ estado: 'falando' }) + '<div><p>' + t('ajudaSolucao') + '</p><div class="linha-botoes"><button type="button" class="b-pri" data-acao="solucao">' + t('verSolucao') + '</button>' +
        (M.pistas < M.missao.pistas.length ? '<button type="button" class="b-sec" data-acao="pista">' + t('pedirPista') + '</button>' : '') + '</div></div></div>';
    } else if (M.tentativas >= 2 && M.pistas < M.missao.pistas.length) {
      h += '<div class="ajuda-hermit">' + A.hermit({ estado: 'falando' }) + '<div><p>' + t('ajudaPista') + '</p><div class="linha-botoes"><button type="button" class="b-pri" data-acao="pista">' + t('querPista') + '</button></div></div></div>';
    }
    return h;
  }

  // Editor: números de linha, Tab com 4 espaços e Esc para liberar o Tab.
  function ligarOficina() {
    const ed = $('#editor');
    if (!ed) return;
    const nums = main.querySelector('.numeros-linha');
    const realce = main.querySelector('.realce');
    const rolar = () => { nums.scrollTop = ed.scrollTop; realce.scrollTop = ed.scrollTop; realce.scrollLeft = ed.scrollLeft; };
    const atualizar = () => {
      const n = ed.value.split('\n').length;
      nums.textContent = Array.from({ length: n }, (_, i) => i + 1).join('\n');
      // O espaço final garante que a última linha vazia tenha altura igual à da textarea.
      realce.firstChild.innerHTML = destacar(ed.value).replace(/\n$/, '\n ') + ' ';
      rolar();
    };
    let liberarTab = false;
    clearTimeout(paradoT);
    paradoT = setTimeout(() => {
      if (!M || etapaAtual() !== 'reparo' || M.aprovado || M.pistas || modalAtual) return;
      const b = main.querySelector('.fala .balao');
      if (b) b.innerHTML = '<p class="quem">Hermit</p><p>' + esc(t('ajudaParado')) + '</p>';
      toast(t('ajudaParado'));
      SOM.tocar('garra');
    }, 180000);
    ed.addEventListener('input', () => { mudarCodigo(M.missao.id, ed.value); salvarDepois(); atualizar(); });
    ed.addEventListener('scroll', rolar);
    ed.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { liberarTab = true; return; }
      if (e.key === 'Tab' && !e.shiftKey && !liberarTab) {
        e.preventDefault();
        const a = ed.selectionStart, b = ed.selectionEnd;
        ed.setRangeText('    ', a, b, 'end');
        ed.dispatchEvent(new Event('input'));
        return;
      }
      if (e.key !== 'Tab') liberarTab = false;
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); verificar(); }
    });
    atualizar();
  }
  let salvarT = null;
  let paradoT = null;
  const salvarDepois = () => { clearTimeout(salvarT); salvarT = setTimeout(salvar, 500); };

  let humorT = null;
  function humor(estado) {
    M.humor = estado;
    clearTimeout(humorT);
    humorT = setTimeout(() => { if (M) { M.humor = ''; const b = main.querySelector('.fala .hermit'); if (b) b.setAttribute('class', 'hermit falando'); } }, 2600);
  }

  async function verificar() {
    if (!M || M.verificando) return;
    if (!S.consentiu) { abrirModal('consentimento'); return; }
    const ed = $('#editor');
    const codigo = ed ? ed.value : codigoAtual();
    if (S.codigo[M.missao.id] !== codigo) mudarCodigo(M.missao.id, codigo);
    salvar();
    M.verificando = true;
    const eu = M;
    SOM.tocar('enviar');
    renderMissao();
    let r = await window.trabalhando(MOTOR.verificar(codigo, M.missao.codigo.oculto), '.fala .personagem');
    if (r.tipo === 'servico') {
      await new Promise((ok) => setTimeout(ok, 2500));
      r = await MOTOR.verificar(codigo, M.missao.codigo.oculto);
    }
    if (M !== eu) return; // a pessoa já abriu outra missão: o resultado não é dela
    METRICAS.ev('resposta', { licao: M.missao.id, exercicio: 'oficina', acertou: r.tipo === 'aprovado', detalhe: r.tipo });
    M.verificando = false;
    M.ultimo = r;
    if (r.tipo !== 'servico' && r.tipo !== 'grande') M.tentativas++;
    if (r.tipo === 'aprovado') {
      M.aprovado = true;
      humor('feliz');
      SOM.tocar('ligar');
      anunciar(t('aprovado'));
    } else {
      humor('erro');
      SOM.tocar('erro');
      anunciar(t('falhas')[r.tipo] || '');
    }
    renderMissao();
    const alvo = $('#resultado-oficina');
    if (alvo) alvo.scrollIntoView({ block: 'nearest', behavior: S.movimento === 'reduzido' ? 'auto' : 'smooth' });
    const foco = main.querySelector('#resultado-oficina .b-pri, #editor');
    if (foco && r.tipo === 'aprovado') foco.focus({ preventScroll: true });
  }

  function concluirMissao() {
    const x = M.missao;
    const mundo = mundoDe(x.mundo);
    const tinhaSelo = seloMundo(mundo);
    const tinhaSetor = mundoCompleto(mundo);
    const tinhaCurso = cursoCompleto();
    const chave = x.tipo === 'licao' ? 'licao' : 'transf';
    const r = M.resp[chave] || {};
    const q = x.tipo === 'licao' ? x.pergunta : x.transferencia;
    // No guiado, ver a resposta pronta conta como "errar" a pergunta final: metade do XP.
    const acertou = x.tipo === 'guiado' ? !M.revelou : !!(q.opcoes[r.escolha] && q.opcoes[r.escolha].certa);
    // Sem vidas: errar a pergunta final só reduz o XP pela metade.
    const xp = acertou ? x.xp : Math.round(x.xp / 2);
    const antes = S.feitas[x.id];
    const novo = { xp: Math.max(antes ? antes.xp : 0, xp), transf: !!((antes && antes.transf) || x.tipo === 'guiado' || (x.tipo !== 'licao' && acertou)) };
    M.xpGanho = Math.max(0, novo.xp - (antes ? antes.xp : 0));
    S.feitas[x.id] = novo;
    M.seloNovo = !tinhaSelo && seloMundo(mundo);
    M.pecaNova = !tinhaSetor && mundoCompleto(mundo);
    M.cursoNovo = !tinhaCurso && cursoCompleto();
    if (M.cursoNovo && !S.concluidoEm) S.concluidoEm = Date.now();
    S.ultimaMissao = x.id;
    agendarCartoes(x);
    praticou();
    salvar();
    METRICAS.ev('licao_fim', { licao: x.id, acertou: acertou, detalhe: 'tentativas:' + M.tentativas + ' pistas:' + M.pistas + (M.solucao ? ' solucao' : '') });
    M.aprovado = true;
    humor('feliz');
    SOM.tocar(M.seloNovo ? 'selo' : 'sucesso');
    setTimeout(() => { if (main.querySelector('.conclusao')) VOZ.falar(); }, 2000); // depois da música, o bicho comemora
    if (x.tipo === 'licao') M.concluida = true;
    else M.etapa = M.etapas.indexOf('resultado');
    renderMissao();
    const alvo = main.querySelector('.conclusao');
    if (alvo) { alvo.setAttribute('tabindex', '-1'); alvo.focus(); }
    convidarSePreciso();
  }

  // Convida a entrar depois de 2 missões; se a pessoa recusar, só volta a convidar 5 missões depois.
  function convidarSePreciso() {
    if (NUVEM.logado || !NUVEM.pronto || modalAtual) return;
    const n = nFeitas();
    if (n >= 2 && (!S.convite || n >= S.convite + 5)) {
      S.convite = n;
      salvar();
      // Só abre se a pessoa ainda estiver olhando o resultado desta missão: nunca no meio de outra.
      const desta = M && M.missao;
      setTimeout(() => { if (!modalAtual && rota().tela === 'missao' && M && M.missao === desta) abrirModal('convite'); }, 1600);
    }
  }

  function baixarDados() {
    const dados = { jogo: 'Hermit.rs', exportado: new Date().toISOString(), conta: NUVEM.contaParaExportar(), progresso: S };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(dados, null, 2)], { type: 'application/json' }));
    a.download = 'hermit-rs-meus-dados.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  // ---------- Ações ----------
  let ultimoClique = -1e9; // hora do último clique nos botões de apagar a conta
  const ACOES = {
    mapa() { ir('#/'); },
    'abrir-setor'(el) {
      const m = mundoDe(el.dataset.v);
      if (!aberto(m)) { toast(t('trancadoDica')); SOM.tocar('erro'); return; }
      ir('#/setor/' + m.id);
    },
    'abrir-missao'(el) { if (modalAtual) { modalAtual = null; $('#modal-raiz').innerHTML = ''; } M = null; ir('#/missao/' + el.dataset.v); },
    livre() { S.livre = !S.livre; salvar(); render(true); },
    slide(el) {
      M.slide = Math.max(0, Math.min(M.missao.slides.length - 1, M.slide + Number(el.dataset.v)));
      M.humor = '';
      SOM.tocar('deslizar');
      renderMissao();
      focarPainel();
    },
    avancar() {
      M.etapa = Math.min(M.etapas.length - 1, M.etapa + 1);
      M.humor = '';
      SOM.tocar('deslizar');
      SOM.tocar('garra');
      renderMissao();
      focarPainel();
    },
    confirmar(el) {
      const k = el.dataset.chave;
      const r = M.resp[k] || {};
      if (r.escolha === undefined) { const a = $('#aviso-' + k); if (a) a.hidden = false; return; }
      r.confirmada = true;
      M.resp[k] = r;
      const q = k.startsWith('palpite') ? palpiteDe(M.missao.slides[M.slide]) : k === 'licao' ? M.missao.pergunta : k === 'previsao' ? M.missao.previsao : M.missao.transferencia;
      const ok = q.opcoes[r.escolha].certa;
      METRICAS.ev('resposta', { licao: M.missao.id, exercicio: k, acertou: !!ok });
      SOM.tocar(ok ? 'certo' : 'erro');
      humor(ok ? 'feliz' : 'erro');
      renderMissao();
      const ret = main.querySelector('.painel .retorno');
      if (ret) { ret.setAttribute('tabindex', '-1'); ret.focus(); }
    },
    concluir() { concluirMissao(); },
    meta(el) { S.meta = Number(el.dataset.v); salvar(); renderMenu(); menu.querySelector('[data-acao="meta"][aria-pressed="true"]').focus(); if (rota().tela === 'mapa') render(true); },
    concha() { if (modalAtual) { modalAtual = null; $('#modal-raiz').innerHTML = ''; } ir('#/concha'); },
    certificado() { ir('#/certificado'); },
    imprimir() { SOM.tocar('sucesso'); window.print(); },
    'emitir-cert'(el) { emitirCert(el); },
    peca(el) {
      const k = el.dataset.v;
      const i = S.ocultas.indexOf(k);
      if (i >= 0) S.ocultas.splice(i, 1); else S.ocultas.push(k);
      salvar();
      SOM.tocar('garra');
      renderConcha();
      const b = main.querySelector('[data-acao="peca"][data-v="' + k + '"]');
      if (b) b.focus();
    },
    treino() { if (modalAtual) { modalAtual = null; $('#modal-raiz').innerHTML = ''; } T = null; ir('#/treino'); },
    diagnostico() { DG = null; ir('#/diagnostico'); },
    'confirmar-treino'() {
      if (T.escolha === undefined) { const a = $('#aviso-treino'); if (a) a.hidden = false; return; }
      const k = T.fila[T.i];
      const ok = !!perguntaDoCartao(k).opcoes[T.escolha].certa;
      T.confirmada = true;
      if (ok) T.certas++;
      if (!T.extra) responderCartao(k, ok);
      salvar();
      SOM.tocar(ok ? 'certo' : 'erro');
      renderTreino();
      const ret = main.querySelector('.retorno');
      if (ret) { ret.setAttribute('tabindex', '-1'); ret.focus(); }
    },
    'proximo-cartao'() {
      if (T.i < T.fila.length - 1) { T.i++; T.escolha = undefined; T.confirmada = false; SOM.tocar('deslizar'); }
      else {
        T.fim = true;
        praticou();
        salvar();
        METRICAS.ev('treino', { acertou: T.certas === T.fila.length, detalhe: 'cartoes:' + T.fila.length + ' certas:' + T.certas + (T.extra ? ' livre' : '') });
        SOM.tocar('sucesso');
      }
      renderTreino();
      focarPainel();
      const h1 = main.querySelector('.conclusao');
      if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus(); }
    },
    'confirmar-diag'() {
      if (DG.escolha === undefined) { const a = $('#aviso-diag'); if (a) a.hidden = false; return; }
      const ok = !!porId(DIAG[DG.i]).pergunta.opcoes[DG.escolha].certa;
      if (!ok) { fimDiagnostico(DG.i); return; }
      SOM.tocar('certo');
      if (DG.i === DIAG.length - 1) { fimDiagnostico(DIAG.length); return; }
      DG.i++; DG.escolha = undefined;
      renderDiagnostico();
      focarPainel();
    },
    'nao-sei-diag'() { fimDiagnostico(DG.i); },
    'conferir-ex'() { conferirExercicio(); },
    'proximo-ex'() { M.ex++; M.retornoEx = ''; SOM.tocar('deslizar'); renderMissao(); focarPainel(); },
    'revelar-ex'() {
      const e = M.missao.exercicios[M.ex];
      if (e.tipo === 'lacunas') M.lac[M.ex] = e.lacunas.map((l) => l.certa);
      else M.ordem[M.ex] = e.linhas.map((_, i) => i);
      M.revelou++;
      M.exOk[M.ex] = true;
      M.retornoEx = '';
      SOM.tocar('pista');
      renderMissao();
      focarRetornoEx();
    },
    mover(el) {
      const e = M.missao.exercicios[M.ex];
      const ordem = ordemAtual(e);
      const pos = Number(el.dataset.pos);
      const alvo = pos + Number(el.dataset.v);
      if (alvo < 0 || alvo >= ordem.length) return;
      [ordem[pos], ordem[alvo]] = [ordem[alvo], ordem[pos]];
      if (M.marcadas) delete M.marcadas[M.ex];
      M.retornoEx = '';
      SOM.tocar('deslizar');
      renderMissao(true);
      anunciar(t('linhaMovida')(e.linhas[ordem[alvo]].trim(), alvo + 1));
      const b = main.querySelector('.montar li:nth-child(' + (alvo + 1) + ') [data-v="' + el.dataset.v + '"]') || main.querySelector('.montar li:nth-child(' + (alvo + 1) + ') .b-seta:not(:disabled)');
      if (b) b.focus();
    },
    verificar() { verificar(); },
    pista() {
      if (M.pistas < M.missao.pistas.length) M.pistas++;
      SOM.tocar('pista');
      renderMissao();
      const ult = main.querySelector('.pistas li:last-child');
      if (ult) { ult.setAttribute('tabindex', '-1'); ult.focus(); }
    },
    restaurar() { mudarCodigo(M.missao.id); salvar(); M.ultimo = null; renderMissao(); $('#editor').focus(); },
    solucao() { M.solucao = true; SOM.tocar('pista'); renderMissao(); },
    'usar-solucao'() { mudarCodigo(M.missao.id, M.missao.codigo.solucao); salvar(); renderMissao(); $('#editor').focus(); },
    'sem-verificar'() { M.aprovado = true; M.ultimo = null; ACOES.avancar(); },
    consentir() { S.consentiu = true; salvar(); modalAtual = null; $('#modal-raiz').innerHTML = ''; verificar(); },
    idioma(el) { S.idioma = el.dataset.v; salvar(); render(true); alternarMenu(true); },
    somBicho(el) { S.somBicho = el.dataset.v === '1'; salvar(); VOZ.ligar(S.somBicho); renderMenu(); menu.querySelector('[data-acao="somBicho"][aria-pressed="true"]').focus(); VOZ.falar(); },
    som(el) { S.somBicho = bichoLigado(); S.som = el.dataset.v === '1'; salvar(); SOM.definir(S.som); SOM.tocar('clique'); renderMenu(); menu.querySelector('[data-acao="som"][aria-pressed="true"]').focus(); },
    escala(el) { S.escala = Number(el.dataset.v); salvar(); aplicarPreferencias(); renderMenu(); menu.querySelector('[data-acao="escala"][aria-pressed="true"]').focus(); },
    movimento(el) { S.movimento = el.dataset.v; salvar(); aplicarPreferencias(); renderMenu(); menu.querySelector('[data-acao="movimento"][aria-pressed="true"]').focus(); },
    async entrar(el) {
      const tipo = modalAtual && modalAtual.tipo;
      if (!await NUVEM.entrar(el.dataset.v) && modalAtual && modalAtual.tipo === tipo) { modalAtual.extra = { aviso: t('loginIndisponivel') }; renderModal(); }
    },
    'conta-denovo'(el) { el.disabled = true; NUVEM.iniciar(); },
    sair() { fecharModal(); NUVEM.sair(); },
    baixar() { baixarDados(); },
    // Duplo clique, toque duplo e tecla segurada contam como um clique só: quem confirma é um clique separado.
    'apagar-conta'(el, e) { ultimoClique = e.timeStamp; if (NUVEM.logado) abrirModal('apagar'); },
    async 'apagar-sim'(el, e) {
      const colado = e.detail > 1 || e.timeStamp - ultimoClique < 600; ultimoClique = e.timeStamp;
      if (colado) return;
      const ok = await NUVEM.apagarConta();
      if (ok) { S.certificado = null; salvar(); }
      fecharModal();
      toast(ok ? t('apagada') : t('apagarErro'));
    },
    'fechar-modal'() { fecharModal(); },
    metricas() { METRICAS.alternar(); renderRodape(); toast(METRICAS.ligadas() ? t('metricasOn') : t('metricasOff')); },
    'tentar'() { verificar(); },
    'fundo-modal'(el, e) { if (e.target === el) fecharModal(); }
  };
  function focarPainel() {
    const p = main.querySelector('.painel h2, .painel legend');
    if (p) { p.setAttribute('tabindex', '-1'); p.focus({ preventScroll: true }); p.scrollIntoView({ block: 'nearest' }); }
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-acao]');
    if (!el || el.tagName === 'INPUT') return;
    const f = ACOES[el.dataset.acao];
    if (!f) return;
    if (el.dataset.acao !== 'fundo-modal') SOM.tocar('clique');
    f(el, e);
  });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.dataset && el.dataset.acao === 'lacuna') {
      const r = M.lac[M.ex] || [];
      r[Number(el.dataset.k)] = el.value === '' ? undefined : Number(el.value);
      M.lac[M.ex] = r;
      if (M.marcadas) delete M.marcadas[M.ex];
      el.classList.remove('errada');
      el.removeAttribute('aria-invalid');
      SOM.tocar('escolher');
      return;
    }
    if (el.dataset && (el.dataset.acao === 'escolher-treino' || el.dataset.acao === 'escolher-diag')) {
      const alvo = el.dataset.acao === 'escolher-treino' ? T : DG;
      alvo.escolha = Number(el.value);
      const a = $(el.dataset.acao === 'escolher-treino' ? '#aviso-treino' : '#aviso-diag');
      if (a) a.hidden = true;
      SOM.tocar('escolher');
      return;
    }
    if (el.dataset && el.dataset.acao === 'escolher') {
      const k = el.dataset.chave;
      M.resp[k] = { escolha: Number(el.value) };
      const a = $('#aviso-' + k);
      if (a) a.hidden = true;
      SOM.tocar('escolher');
    }
  });
  document.addEventListener('click', (e) => { if (e.target.closest('.capa-hermit, .eh-hermit')) VOZ.falar(); }); // clicar no Hermit faz ele falar
  $('#marca').addEventListener('click', () => { SOM.tocar('clique'); ir('#/'); });
  bAjustes.addEventListener('click', () => { SOM.tocar('clique'); alternarMenu(); });
  bConta.addEventListener('click', () => { SOM.tocar('clique'); abrirModal(NUVEM.logado ? 'conta' : 'entrar'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { alternarMenu(false); bAjustes.focus(); } });
  document.addEventListener('click', (e) => { if (!menu.hidden && e.target.isConnected && !menu.contains(e.target) && !bAjustes.contains(e.target)) alternarMenu(false); });
  window.addEventListener('hashchange', () => render());

  // ---------- Início ----------
  // Quem já tinha missões feitas antes da revisão espaçada ganha os cartões, já prontos para revisar.
  MISSOES.filter((x) => feita(x.id)).forEach((x) => cartoesDe(x).forEach((k) => { if (!S.revisao[k]) S.revisao[k] = { caixa: 0, proxima: Date.now() }; }));
  render();
  // Na primeira visita, o Hermit recebe a pessoa com os botões de login (Google, GitHub, Microsoft) e o começo pela primeira missão.
  const DIAS = (Date.now() - (S.ultimaVisita || Date.now())) / 86400000;
  if (modalAtual) { /* a pessoa abriu um link que pede conta */ } else if (!S.bemvindo && !nFeitas()) abrirModal('bemvindo');
  else if (DIAS >= 3 && nFeitas() && porId(S.ultimaMissao)) abrirModal('volta');
  S.ultimaVisita = Date.now();
  gravar();
  METRICAS.ev('inicio', {});
  NUVEM.iniciar({
    mudou() {
      aplicarPreferencias();
      if (modalAtual && DE_ENTRAR.includes(modalAtual.tipo)) {
        if (NUVEM.logado) { fecharModal(); toast(t('sincronizado')); } else renderModal();
      }
      if (rota().tela !== 'missao') render(true);
      if (NUVEM.logado) irParaPedida();
    },
    progresso: progressoNuvem,
    juntar,
    aviso(k) { toast(t(k)); },
    // O login voltou com erro: a janela explica.
    erro(e) { abrirModal('entrar', { aviso: t(e.cancelou ? 'erroCancelado' : 'erroLogin') + (e.codigo && !e.cancelou ? ' (' + e.codigo + ')' : '') }); }
  });
  window.HermitJogo = { estado: () => S, rota };
})();
