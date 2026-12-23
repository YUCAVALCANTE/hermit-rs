// Arte do Hermit.rs: monta os personagens, as máquinas e o mapa da estação Nacre com as imagens low-poly de img/estacao/
// (modeladas em ferramentas/arte/). As animações ficam no CSS (classes .hermit, .flutua, .fluxo) e respeitam "reduzir movimento".
(function () {
  'use strict';
  const C = {
    grafite: '#202831', g0: '#161c23', g1: '#1b222a', g2: '#26303b', g3: '#34404d', g4: '#4a5766',
    ferrugem: '#B86B42', ferrugemEsc: '#8f5233', cobre: '#D9854C', cobreClaro: '#F0A06A',
    petroleo: '#739A9E', petroleoEsc: '#4f7477', petroleoClaro: '#A3C7C9', areia: '#F4E9D9', areia2: '#d3c8b7',
    ok: '#A8D5B0', erro: '#F2A98B', ambar: '#F2C38B'
  };

  // ---------- Personagens ----------
  // Bichos e máquinas low-poly, modelados em ferramentas/arte/ e publicados em img/estacao/.
  // O Hermit vem em camadas do mesmo tamanho (corpo, duas garras e as peças da concha), e o CSS mexe cada uma.
  const PASTA = (document.currentScript && document.currentScript.src || 'js/arte.js').replace(/js\/arte\.js.*$/, 'img/estacao/');
  const camada = (nome, classe) => '<image href="' + PASTA + nome + '.webp" width="120" height="112"' + (classe ? ' class="' + classe + '"' : '') + '/>';
  // Cada setor completo dá uma peça para a concha: é só enfeite, não muda nada no jogo. Ordem = do fundo para a frente.
  const PECAS = ['boot', 'protocols', 'cargo', 'control', 'machinery', 'parallel', 'assembly', 'ownership', 'lifetimes', 'recovery', 'borrowing', 'engineer'];

  // Hermit: caranguejo-eremita com a concha mecânica modular.
  function hermit(opcoes) {
    const o = opcoes || {};
    return '<svg class="hermit' + (o.estado ? ' ' + o.estado : '') + '" viewBox="0 0 120 112" ' + rotulo(o.titulo) + '>' + tit(o.titulo) +
      '<ellipse cx="60" cy="99" rx="42" ry="6" fill="#000" opacity=".28"/><g class="corpo">' + camada('hermit-corpo') +
      PECAS.filter((k) => (o.pecas || []).includes(k)).map((k) => camada('peca-' + k, 'peca')).join('') +
      camada('hermit-garra-d', 'garra-d') + camada('hermit-garra-e', 'garra-e') + '</g></svg>';
  }

  // Torque, besouro-rinoceronte (funções e tipos); Echo, polvo do rádio (mensagens); Rivet, formiga inspetora (testes).
  function amigo(id, t) {
    return '<svg class="personagem-svg" viewBox="0 0 120 112" ' + rotulo(t) + '>' + tit(t) + '<ellipse cx="60" cy="101" rx="40" ry="6" fill="#000" opacity=".28"/><g class="flutua">' + camada(id) + '</g></svg>';
  }

  function tit(t) { return t ? '<title>' + t + '</title>' : ''; }
  function rotulo(t) { return (t ? 'role="img"' : 'aria-hidden="true"') + ' focusable="false"'; }

  function personagem(id, opcoes) {
    const o = opcoes || {};
    if (id === 'torque' || id === 'echo' || id === 'rivet') return amigo(id, o.titulo);
    return hermit(o);
  }

  // ---------- Cenas ----------
  // A máquina do setor sobre o fundo do mar do seu ato. Mesma câmera nas duas imagens, então uma assenta na outra.
  const ATO = { boot: 1, control: 1, machinery: 1, ownership: 2, borrowing: 2, lifetimes: 2, assembly: 3, protocols: 3, recovery: 3, parallel: 4, cargo: 4, engineer: 4 };
  function cena(id, opcoes) {
    const o = opcoes || {};
    const papel = o.titulo ? 'role="img" aria-label="' + o.titulo + '"' : 'aria-hidden="true"';
    return '<span class="cena-img' + (o.ativa ? ' ativa' : '') + (o.mini ? ' mini-cena' : '') + '" ' + papel + '><img class="cena-mar" src="' + PASTA + 'fundo-' + (ATO[id] || 1) + '.webp" alt="" width="1000" height="780" loading="lazy">' +
      '<img class="cena-maquina" src="' + PASTA + 'setor-' + (ATO[id] ? id : 'boot') + '.webp" alt="" width="760" height="640" loading="lazy"></span>';
  }

  // Capa: a estação Nacre acesa no fundo do mar.
  function estacao() {
    return '<img class="estacao" src="' + PASTA + 'capa.webp" alt="" width="1920" height="1000">';
  }

  // Miniatura de uma peça da concha: o mesmo desenho, recortado (x, y e lado, em pixels da imagem de 720 x 672).
  const RECORTE = { assembly: [546, 142, 78], boot: [596, 9, 104], borrowing: [461, 392, 122], cargo: [395, 133, 100], control: [341, 193, 93], engineer: [546, 301, 87], lifetimes: [381, 269, 101], machinery: [548, 314, 101], ownership: [462, 191, 101], parallel: [528, 200, 118], protocols: [490, 28, 113], recovery: [492, 388, 95] };
  function peca(id) {
    const [x, y, l] = RECORTE[id];
    return '<svg class="peca-mini" viewBox="' + x + ' ' + y + ' ' + l + ' ' + l + '" aria-hidden="true" focusable="false"><image href="' + PASTA + 'peca-' + id + '.webp" width="720" height="672"/></svg>';
  }

  // ---------- Planta da estação (mapa) ----------
  // A estação Nacre vista em corte, no fundo do mar: quatro conveses (um por ato), três módulos em cada um,
  // ligados por um cano só que serpenteia de setor em setor. A grade de placas do mapa (HTML) usa as mesmas
  // medidas, então cada placa fica embaixo da sua máquina. Tudo decorativo: os nomes e o estado estão nas placas.
  const PL = { larg: 1200, col: 400, cab: 96, lin: 400, base: 272 };
  PL.alt = 4 * (PL.cab + PL.lin);
  // Posição de cada setor no caminho em serpentina: conveses ímpares da esquerda para a direita, pares de volta.
  function posicao(n) {
    const ato = Math.floor(n / 3), k = n % 3;
    const col = ato % 2 === 0 ? k : 2 - k;
    return { ato, col, x: col * PL.col + PL.col / 2, y0: ato * (PL.cab + PL.lin) + PL.cab };
  }
  function modulo(id, o) {
    return '<image class="modulo-arte' + (o.ativo ? ' ativa' : '') + (o.trancado ? ' apagado' : '') + '" href="' + PASTA + 'setor-' + id + '.webp" x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '"/>';
  }
  function tubo(d, aceso) {
    return '<path d="' + d + '" class="tubo-fundo" fill="none" stroke="#11171d" stroke-width="20" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#3d4955" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#5b6977" stroke-width="3" stroke-linejoin="round" transform="translate(0 -3)"/>' +
      (aceso ? '<path d="' + d + '" class="fluxo" fill="none" stroke="' + C.petroleoClaro + '" stroke-width="4" stroke-dasharray="10 14" stroke-linejoin="round"/>' : '');
  }
  function flange(x, y, vertical) {
    return vertical
      ? '<rect x="' + (x - 13) + '" y="' + (y - 4) + '" width="26" height="8" rx="2" fill="#56636f" stroke="#11171d" stroke-width="2"/>'
      : '<rect x="' + (x - 4) + '" y="' + (y - 13) + '" width="8" height="26" rx="2" fill="#56636f" stroke="#11171d" stroke-width="2"/>';
  }
  // setores: [{ id, feito: bool (setor completo), aberto: bool }] na ordem do curso.
  function planta(setores) {
    const W = PL.larg, H = PL.alt;
    let s = '<svg class="planta-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18394a"/><stop offset=".55" stop-color="#132b38"/><stop offset="1" stop-color="#0e1d26"/></linearGradient>' +
      '<linearGradient id="raio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe9ec" stop-opacity=".13"/><stop offset="1" stop-color="#cfe9ec" stop-opacity="0"/></linearGradient></defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#agua)"/>';
    // raios de luz vindos da superfície
    s += '<g class="raios">' + [[120, 260], [430, 200], [760, 300], [1010, 220]].map(([x, w]) => '<polygon points="' + x + ',0 ' + (x + w * 0.35) + ',0 ' + (x + w) + ',' + (H * 0.62) + ' ' + (x + w * 0.4) + ',' + (H * 0.62) + '" fill="url(#raio)"/>').join('') + '</g>';
    // rochas e algas ao fundo de cada convés
    for (let a = 0; a < 4; a++) {
      const yb = a * (PL.cab + PL.lin) + PL.cab + PL.base + 14;
      s += '<polygon points="0,' + (yb + 20) + ' 60,' + (yb - 40) + ' 130,' + (yb - 10) + ' 210,' + (yb - 58) + ' 300,' + (yb + 20) + '" fill="#1a3240" opacity=".8"/>';
      s += '<polygon points="880,' + (yb + 20) + ' 960,' + (yb - 50) + ' 1040,' + (yb - 20) + ' 1120,' + (yb - 70) + ' 1200,' + (yb - 30) + ' 1200,' + (yb + 20) + '" fill="#1a3240" opacity=".8"/>';
    }
    // conveses: vigas de aço com rebites
    for (let a = 0; a < 4; a++) {
      const yb = a * (PL.cab + PL.lin) + PL.cab + PL.base;
      s += '<rect x="26" y="' + yb + '" width="1148" height="24" fill="#3a4652"/><rect x="26" y="' + yb + '" width="1148" height="5" fill="#56636f"/><rect x="26" y="' + (yb + 19) + '" width="1148" height="5" fill="#222a32"/>';
      for (let x = 50; x < 1170; x += 46) s += '<circle cx="' + x + '" cy="' + (yb + 12) + '" r="2.6" fill="#7d8a97"/>';
      s += '<rect x="26" y="' + (yb + 24) + '" width="1148" height="6" fill="#000" opacity=".25"/>';
    }
    // o cano que liga os setores, na ordem do curso (aceso depois de cada setor completo)
    for (let n = 0; n < setores.length - 1; n++) {
      const p = posicao(n), q = posicao(n + 1);
      const yc = p.y0 + PL.base - 26;
      let d;
      if (p.ato === q.ato) d = 'M' + p.x + ' ' + yc + ' L' + q.x + ' ' + yc;
      else {
        const borda = p.col === 2 ? W - 14 : 14;
        const yq = q.y0 + PL.base - 26;
        d = 'M' + p.x + ' ' + yc + ' L' + borda + ' ' + yc + ' L' + borda + ' ' + yq + ' L' + q.x + ' ' + yq;
      }
      s += tubo(d, setores[n].feito);
      if (p.ato === q.ato) s += flange((p.x + q.x) / 2, yc, false);
      else s += flange(p.col === 2 ? W - 14 : 14, (yc + q.y0 + PL.base - 26) / 2, true);
    }
    // os módulos
    setores.forEach((m, n) => {
      const p = posicao(n);
      s += modulo(m.id, { x: p.x - 196, y: p.y0 - 48, w: 392, h: 330, ativo: m.feito, trancado: !m.aberto });
    });
    // fundo do mar embaixo do último convés: areia low-poly e bolhas
    s += '<g class="bolhas">' + [[300, 600, 5], [318, 640, 3], [870, 1100, 4], [884, 1160, 6], [640, 1500, 4], [96, 1300, 5]].map(([x, y, r]) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#a3c7c9" stroke-opacity=".35" stroke-width="1.5"/>').join('') + '</g>';
    return s + '</svg>';
  }

  // ---------- Medidor (progresso) ----------
  // Mostrador de pressão em meia-lua. O número fica no HTML ao lado; o desenho é decorativo.
  function medidor(frac, cor) {
    const f = Math.max(0, Math.min(1, frac || 0));
    const ang = -90 + 180 * f;
    let marcas = '';
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * (1 + i / 10);
      const r1 = i % 5 ? 36 : 33;
      marcas += '<path d="M' + (60 + Math.cos(a) * r1).toFixed(1) + ' ' + (62 + Math.sin(a) * r1).toFixed(1) + ' L' + (60 + Math.cos(a) * 41).toFixed(1) + ' ' + (62 + Math.sin(a) * 41).toFixed(1) + '" stroke="#a99f91" stroke-width="' + (i % 5 ? 1.2 : 2) + '"/>';
    }
    return '<svg class="medidor-svg" viewBox="0 0 120 76" aria-hidden="true" focusable="false">' +
      '<circle cx="60" cy="62" r="54" fill="#11171d" stroke="#56636f" stroke-width="4"/>' +
      '<path d="M14 62 A46 46 0 0 1 106 62" fill="none" stroke="#2a343f" stroke-width="8"/>' +
      '<path d="M14 62 A46 46 0 0 1 106 62" fill="none" stroke="' + (cor || C.cobre) + '" stroke-width="8" pathLength="100" stroke-dasharray="' + (f * 100).toFixed(1) + ' 100"/>' +
      marcas +
      '<g transform="rotate(' + ang.toFixed(1) + ' 60 62)"><g class="ponteiro"><path d="M58 62 L60 22 L62 62 Z" fill="' + C.areia + '"/></g></g>' +
      '<circle cx="60" cy="62" r="6" fill="#56636f" stroke="#11171d" stroke-width="2"/></svg>';
  }

  window.HermitArte = { hermit, peca, personagem, cena, estacao, planta, medidor, cores: C, pecas: PECAS, PLANTA: PL };
})();
