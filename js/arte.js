// Arte do Hermit.rs gerada por código: personagens e cenas low-poly da estação Nacre.
// Tudo é SVG montado aqui, sem imagens externas. As animações ficam no CSS
// (classes .hermit, .flutua, .gira, .fluxo, .pulsar) e respeitam "reduzir movimento".
(function () {
  'use strict';
  const C = {
    grafite: '#202831', g0: '#161c23', g1: '#1b222a', g2: '#26303b', g3: '#34404d', g4: '#4a5766',
    ferrugem: '#B86B42', ferrugemEsc: '#8f5233', cobre: '#D9854C', cobreClaro: '#F0A06A',
    petroleo: '#739A9E', petroleoEsc: '#4f7477', petroleoClaro: '#A3C7C9', areia: '#F4E9D9', areia2: '#d3c8b7',
    ok: '#A8D5B0', erro: '#F2A98B', ambar: '#F2C38B'
  };

  // ---------- Concha modular ----------
  // Cada setor completo dá uma peça para a concha do Hermit. É só enfeite: não muda nada no jogo.
  function dentes(cx, cy, r1, r2, n) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = (Math.PI * i) / n;
      const r = i % 2 ? r1 : r2;
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return 'M' + pts.join(' L') + ' Z';
  }
  const PECAS = {
    boot: '<path d="M90 23 L95 9" stroke="' + C.g3 + '" stroke-width="2"/><circle class="luz-peca" cx="95" cy="7.5" r="3.6" fill="' + C.ambar + '"/>',
    control: '<g transform="translate(60 42)"><circle r="5.6" fill="none" stroke="' + C.petroleoClaro + '" stroke-width="1.8"/><path d="M-5.6 0H5.6M0 -5.6V5.6" stroke="' + C.petroleoClaro + '" stroke-width="1.3"/><circle r="1.7" fill="' + C.g2 + '"/></g>',
    machinery: '<path d="' + dentes(95, 60, 4.6, 6.8, 8) + '" fill="' + C.g4 + '" stroke="' + C.g0 + '" stroke-width=".8"/><circle cx="95" cy="60" r="1.8" fill="' + C.g1 + '"/>',
    ownership: '<path d="M85.6 33 V30.6 a2.9 2.9 0 0 1 5.8 0 V33" fill="none" stroke="' + C.ambar + '" stroke-width="1.6"/><rect x="84" y="33" width="9" height="7" rx="1.2" fill="' + C.ambar + '"/><circle cx="88.5" cy="36.2" r="1" fill="' + C.g0 + '"/>',
    borrowing: '<ellipse cx="81" cy="79" rx="4" ry="2.4" fill="none" stroke="' + C.areia2 + '" stroke-width="1.4"/><ellipse cx="87" cy="79" rx="4" ry="2.4" fill="none" stroke="' + C.areia2 + '" stroke-width="1.4"/>',
    lifetimes: '<path d="M47 49.5 H54 L50.5 55 L54 60.5 H47 L50.5 55 Z" fill="' + C.petroleoClaro + '" stroke="' + C.g0 + '" stroke-width=".8"/><path d="M48.6 59.6 H52.4 L50.5 57 Z" fill="' + C.ambar + '"/>',
    assembly: [[66, 30], [80, 26.5], [100, 50], [97, 67]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="2" fill="' + C.ambar + '" stroke="' + C.ferrugemEsc + '" stroke-width=".6"/>').join(''),
    protocols: '<path d="M60 23 L58 28" stroke="' + C.g3 + '" stroke-width="1.6"/><path d="M53.5 20 Q60 27 66.5 17.5" fill="' + C.areia2 + '" stroke="' + C.g4 + '" stroke-width="1"/><circle cx="63.5" cy="16.5" r="1.4" fill="' + C.ambar + '"/>',
    recovery: '<circle cx="105.5" cy="74" r="5.4" fill="none" stroke="' + C.areia + '" stroke-width="3"/><circle cx="105.5" cy="74" r="5.4" fill="none" stroke="' + C.erro + '" stroke-width="3" stroke-dasharray="4.2 4.3"/>',
    parallel: '<path d="M66 82.5 L97 72" stroke="' + C.petroleo + '" stroke-width="2.2" stroke-linecap="round"/><path d="M63.5 78.5 L95.5 67.5" stroke="' + C.petroleoClaro + '" stroke-width="2.2" stroke-linecap="round"/>',
    cargo: '<rect x="66" y="14.5" width="12" height="9" fill="' + C.cobre + '" stroke="' + C.g0 + '" stroke-width="1"/><path d="M66 19 H78 M72 14.5 V23.5" stroke="' + C.ferrugemEsc + '" stroke-width="1"/>',
    engineer: '<path d="M87 52.5 L88.6 56 L92.4 56.3 L89.5 58.8 L90.4 62.5 L87 60.5 L83.6 62.5 L84.5 58.8 L81.6 56.3 L85.4 56 Z" fill="' + C.ambar + '" stroke="' + C.ferrugemEsc + '" stroke-width=".7"/>'
  };

  // ---------- Personagens ----------
  // Hermit: caranguejo-ermitão com a concha modular de placas e um parafuso sextavado.
  function hermit(opcoes) {
    const o = opcoes || {};
    const estado = o.estado ? ' ' + o.estado : '';
    const titulo = o.titulo ? '<title>' + o.titulo + '</title>' : '';
    const papel = o.titulo ? 'role="img"' : 'aria-hidden="true"';
    return '<svg class="hermit' + estado + '" viewBox="0 0 120 112" ' + papel + ' focusable="false">' + titulo +
      '<ellipse cx="60" cy="106" rx="40" ry="5" fill="#000" opacity=".25"/>' +
      // pernas
      '<g fill="' + C.ferrugemEsc + '">' +
        '<path class="perna" d="M40 84 L30 100 L34 101 L45 87 Z"/>' +
        '<path class="perna" d="M48 88 L42 104 L46 104 L53 90 Z"/>' +
        '<path class="perna" d="M70 88 L76 104 L80 103 L74 88 Z"/>' +
        '<path class="perna" d="M78 84 L90 99 L93 97 L83 83 Z"/>' +
      '</g>' +
      '<g class="corpo">' +
        // concha modular (low-poly)
        '<path d="M52 82 L42 52 L58 26 L86 22 L104 44 L100 74 L82 86 Z" fill="' + C.ferrugem + '"/>' +
        '<path d="M58 26 L86 22 L74 48 Z" fill="' + C.cobre + '"/>' +
        '<path d="M86 22 L104 44 L74 48 Z" fill="' + C.cobreClaro + '" opacity=".85"/>' +
        '<path d="M42 52 L58 26 L74 48 Z" fill="#a35d39"/>' +
        '<path d="M74 48 L104 44 L100 74 Z" fill="' + C.ferrugemEsc + '"/>' +
        '<path d="M42 52 L74 48 L52 82 Z" fill="#9c5734"/>' +
        '<path d="M74 48 L100 74 L82 86 L52 82 Z" fill="#7d4529"/>' +
        '<path d="M58 26 L86 22 L104 44 L100 74 L82 86 L52 82 L42 52 Z" fill="none" stroke="' + C.g0 + '" stroke-width="1.5" stroke-linejoin="round" opacity=".5"/>' +
        // parafuso sextavado
        '<path d="M74 40 L80 43.5 L80 50.5 L74 54 L68 50.5 L68 43.5 Z" fill="' + C.petroleoClaro + '" stroke="' + C.g0 + '" stroke-width="1.2"/>' +
        '<circle cx="74" cy="47" r="2.6" fill="' + C.g2 + '"/>' +
        // rebites
        '<circle cx="60" cy="34" r="1.6" fill="' + C.areia + '" opacity=".7"/><circle cx="94" cy="38" r="1.6" fill="' + C.areia + '" opacity=".7"/><circle cx="90" cy="72" r="1.6" fill="' + C.areia + '" opacity=".6"/>' +
        // peças da concha conquistadas nos setores
        (o.pecas || []).map((k) => PECAS[k] ? '<g class="peca">' + PECAS[k] + '</g>' : '').join('') +
        // corpo e cabeça saindo da concha
        '<path d="M28 74 Q30 62 44 62 L56 64 Q60 80 50 86 L34 86 Q26 84 28 74 Z" fill="' + C.cobre + '"/>' +
        '<path d="M30 80 Q40 84 52 80" stroke="' + C.ferrugemEsc + '" stroke-width="1.5" fill="none" opacity=".6"/>' +
        // pedúnculos e olhos
        '<path d="M36 64 L33 46" stroke="' + C.cobre + '" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M45 63 L46 44" stroke="' + C.cobre + '" stroke-width="3.2" stroke-linecap="round"/>' +
        '<g class="olho"><circle cx="33" cy="43" r="5.2" fill="' + C.areia + '"/><circle cx="34" cy="43" r="2.6" fill="' + C.g0 + '"/><circle cx="35" cy="42" r=".9" fill="#fff"/></g>' +
        '<g class="olho d"><circle cx="46" cy="41" r="5.2" fill="' + C.areia + '"/><circle cx="47" cy="41" r="2.6" fill="' + C.g0 + '"/><circle cx="48" cy="40" r=".9" fill="#fff"/></g>' +
        '<path d="M34 76 Q38 79 42 76" stroke="' + C.g0 + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        // garras
        '<g class="garra-e"><path d="M30 78 L14 80 L10 72 L18 66 L22 72 L30 72 Z" fill="' + C.ferrugem + '"/><path d="M10 72 L18 66 L16 74 Z" fill="' + C.cobreClaro + '"/></g>' +
        '<g class="garra-d"><path d="M52 74 L64 66 L70 56 L78 60 L72 70 L56 80 Z" fill="' + C.ferrugem + '"/><path d="M70 56 L78 60 L72 62 Z" fill="' + C.cobreClaro + '"/><path d="M78 60 L82 54 L76 54 Z" fill="' + C.cobre + '"/></g>' +
      '</g></svg>';
  }

  // Torque: besouro engenheiro (funções e tipos).
  function torque(t) {
    return '<svg class="personagem-svg" viewBox="0 0 120 112" ' + rotulo(t) + '>' + tit(t) +
      '<ellipse cx="60" cy="106" rx="36" ry="5" fill="#000" opacity=".25"/>' +
      '<g class="flutua">' +
      '<g stroke="' + C.g0 + '" stroke-width="3" stroke-linecap="round"><path d="M38 78 L26 96"/><path d="M44 86 L38 102"/><path d="M82 78 L94 96"/><path d="M76 86 L82 102"/></g>' +
      '<path d="M60 30 L88 44 L92 76 L60 94 L28 76 L32 44 Z" fill="' + C.petroleoEsc + '"/>' +
      '<path d="M60 30 L88 44 L60 60 Z" fill="' + C.petroleo + '"/><path d="M60 30 L32 44 L60 60 Z" fill="#5f878b"/>' +
      '<path d="M60 60 L92 76 L60 94 Z" fill="#3e5f62"/><path d="M60 30 L60 94" stroke="' + C.g0 + '" stroke-width="2"/>' +
      '<path d="M44 26 Q60 12 76 26 L70 34 L50 34 Z" fill="' + C.g3 + '"/>' +
      '<circle cx="52" cy="28" r="4" fill="' + C.areia + '"/><circle cx="53" cy="28" r="2" fill="' + C.g0 + '"/>' +
      '<circle cx="68" cy="28" r="4" fill="' + C.areia + '"/><circle cx="69" cy="28" r="2" fill="' + C.g0 + '"/>' +
      '<path d="M52 18 L44 6 M68 18 L76 6" stroke="' + C.g4 + '" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="74" cy="52" r="6" fill="none" stroke="' + C.ambar + '" stroke-width="2.4"/><circle cx="74" cy="52" r="2" fill="' + C.ambar + '"/>' +
      '</g></svg>';
  }

  // Echo: polvo das comunicações (traits, mensagens, canais).
  function echo(t) {
    return '<svg class="personagem-svg" viewBox="0 0 120 112" ' + rotulo(t) + '>' + tit(t) +
      '<ellipse cx="60" cy="106" rx="36" ry="5" fill="#000" opacity=".25"/>' +
      '<g class="flutua">' +
      '<g fill="none" stroke="#9b7fb8" stroke-width="6" stroke-linecap="round"><path d="M40 70 Q30 90 18 92"/><path d="M50 74 Q46 94 38 102"/><path d="M70 74 Q74 94 82 102"/><path d="M80 70 Q90 90 102 92"/></g>' +
      '<path d="M60 18 L84 30 L88 58 L76 76 L44 76 L32 58 L36 30 Z" fill="#9b7fb8"/>' +
      '<path d="M60 18 L84 30 L60 44 Z" fill="#b89cd2"/><path d="M60 18 L36 30 L60 44 Z" fill="#a98bc5"/>' +
      '<circle cx="50" cy="52" r="5" fill="' + C.areia + '"/><circle cx="51" cy="52" r="2.4" fill="' + C.g0 + '"/>' +
      '<circle cx="70" cy="52" r="5" fill="' + C.areia + '"/><circle cx="71" cy="52" r="2.4" fill="' + C.g0 + '"/>' +
      '<path d="M88 22 Q96 16 102 22 M92 14 Q102 6 110 16" stroke="' + C.petroleoClaro + '" stroke-width="2.4" fill="none" stroke-linecap="round" class="pulsar"/>' +
      '</g></svg>';
  }

  // Rivet: formiga dos testes (verificação, qualidade).
  function rivet(t) {
    return '<svg class="personagem-svg" viewBox="0 0 120 112" ' + rotulo(t) + '>' + tit(t) +
      '<ellipse cx="60" cy="106" rx="34" ry="5" fill="#000" opacity=".25"/>' +
      '<g class="flutua">' +
      '<g stroke="' + C.g0 + '" stroke-width="3" stroke-linecap="round"><path d="M50 74 L36 98"/><path d="M58 76 L56 102"/><path d="M68 74 L82 98"/></g>' +
      '<ellipse cx="80" cy="66" rx="18" ry="14" fill="#7a3f2c"/><ellipse cx="58" cy="68" rx="11" ry="9" fill="#93503a"/>' +
      '<circle cx="40" cy="50" r="15" fill="#a65d44"/>' +
      '<path d="M26 44 L54 44 L52 38 Q40 28 28 38 Z" fill="' + C.ambar + '"/><rect x="24" y="43" width="32" height="4" rx="2" fill="#d9a35f"/>' +
      '<circle cx="34" cy="52" r="3.8" fill="' + C.areia + '"/><circle cx="35" cy="52" r="1.8" fill="' + C.g0 + '"/>' +
      '<circle cx="46" cy="52" r="3.8" fill="' + C.areia + '"/><circle cx="47" cy="52" r="1.8" fill="' + C.g0 + '"/>' +
      '<path d="M34 34 L26 20 M44 33 L48 18" stroke="' + C.g4 + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M60 60 L74 46" stroke="' + C.g0 + '" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="70" y="34" width="20" height="24" rx="3" fill="' + C.areia + '" transform="rotate(12 80 46)"/>' +
      '<path d="M74 44 L77 47 L84 40 M74 52 L77 55 L84 48" stroke="#4f8a5b" stroke-width="2" fill="none" transform="rotate(12 80 46)"/>' +
      '</g></svg>';
  }

  function tit(t) { return t ? '<title>' + t + '</title>' : ''; }
  function rotulo(t) { return (t ? 'role="img"' : 'aria-hidden="true"') + ' focusable="false"'; }

  function personagem(id, opcoes) {
    const o = opcoes || {};
    if (id === 'torque') return torque(o.titulo);
    if (id === 'echo') return echo(o.titulo);
    if (id === 'rivet') return rivet(o.titulo);
    return hermit(o);
  }

  // ---------- Cenas isométricas ----------
  const S = 13; // tamanho da célula
  const COS = 0.866, SIN = 0.5;
  function iso(i, j, k, ox, oy) { return [(ox + (i - j) * COS * S).toFixed(1), (oy + (i + j) * SIN * S - k * S).toFixed(1)]; }
  function pts(lista) { return lista.map((p) => p.join(',')).join(' '); }
  function sombrear(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * f))));
    return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
  }
  // Caixa isométrica com três faces sombreadas: o bloco básico do low-poly.
  function caixa(i, j, k, w, d, h, cor, extra) {
    const O = [200, 120];
    const p = (a, b, c) => iso(a, b, c, O[0], O[1]);
    const topo = [p(i, j, k + h), p(i + w, j, k + h), p(i + w, j + d, k + h), p(i, j + d, k + h)];
    const esq = [p(i, j + d, k), p(i + w, j + d, k), p(i + w, j + d, k + h), p(i, j + d, k + h)];
    const dir = [p(i + w, j, k), p(i + w, j + d, k), p(i + w, j + d, k + h), p(i + w, j, k + h)];
    const cl = extra ? ' class="' + extra + '"' : '';
    return '<g' + cl + '><polygon points="' + pts(esq) + '" fill="' + sombrear(cor, 0.72) + '"/>' +
      '<polygon points="' + pts(dir) + '" fill="' + sombrear(cor, 0.88) + '"/>' +
      '<polygon points="' + pts(topo) + '" fill="' + cor + '"/></g>';
  }
  function ponto(i, j, k) { return iso(i, j, k, 200, 120).map(Number); }
  function luz(i, j, k, r) {
    const [x, y] = ponto(i, j, k);
    return '<circle class="luz" cx="' + x + '" cy="' + y + '" r="' + (r || 4) + '"/>';
  }
  function cano(lista) {
    const d = lista.map((q, n) => (n ? 'L' : 'M') + ponto(q[0], q[1], q[2]).join(' ')).join(' ');
    return '<path d="' + d + '" stroke="' + C.g4 + '" stroke-width="6" fill="none" stroke-linejoin="round"/>' +
      '<path class="fluxo" d="' + d + '" stroke="' + C.petroleoClaro + '" stroke-width="2.4" fill="none" stroke-dasharray="6 6" stroke-linejoin="round"/>';
  }
  function engrenagem(i, j, k, r, cor) {
    const [x, y] = ponto(i, j, k);
    let d = '';
    const dentes = 10;
    for (let n = 0; n < dentes * 2; n++) {
      const a = (n / (dentes * 2)) * Math.PI * 2;
      const rr = n % 2 ? r * 0.78 : r;
      d += (n ? 'L' : 'M') + (x + Math.cos(a) * rr).toFixed(1) + ' ' + (y + Math.sin(a) * rr * 0.62).toFixed(1);
    }
    return '<g class="gira"><path d="' + d + 'Z" fill="' + (cor || C.cobre) + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + (r * 0.3) + '" ry="' + (r * 0.19) + '" fill="' + C.g1 + '"/></g>';
  }

  function piso() {
    let s = '';
    for (let i = -6; i < 6; i++) {
      for (let j = -6; j < 6; j++) {
        const tom = (i + j) % 2 === 0 ? '#2b3540' : '#283139';
        const a = ponto(i, j, 0), b = ponto(i + 1, j, 0), c = ponto(i + 1, j + 1, 0), d = ponto(i, j + 1, 0);
        s += '<polygon points="' + [a, b, c, d].map((q) => q.join(',')).join(' ') + '" fill="' + tom + '" stroke="#222a33" stroke-width=".6"/>';
      }
    }
    return s;
  }
  function paredes() {
    let s = '';
    // parede esquerda e direita com painéis
    for (let n = -6; n < 6; n += 2) {
      s += caixa(n, -6.6, 0, 2, 0.6, 7.2, n % 4 === 0 ? '#2f3a46' : '#2c3641');
      s += caixa(-6.6, n, 0, 0.6, 2, 7.2, n % 4 === 0 ? '#323e4b' : '#2e3945');
    }
    s += luz(-2, -6.6, 6, 3) + luz(3, -6.6, 6, 3) + luz(-6.6, -1, 6, 3) + luz(-6.6, 4, 6, 3);
    return s;
  }

  // Painéis desenhados sobre as faces visíveis: frente-esquerda (plano j fixo) e frente-direita (plano i fixo).
  function painelEsq(i, j, k, w, h, cor) {
    return '<polygon points="' + [ponto(i, j, k), ponto(i + w, j, k), ponto(i + w, j, k + h), ponto(i, j, k + h)].map((q) => q.join(',')).join(' ') + '" fill="' + cor + '"/>';
  }
  function painelDir(i, j, k, d, h, cor) {
    return '<polygon points="' + [ponto(i, j, k), ponto(i, j + d, k), ponto(i, j + d, k + h), ponto(i, j, k + h)].map((q) => q.join(',')).join(' ') + '" fill="' + cor + '"/>';
  }
  function listras(i, j, k, w, n, cor) {
    let s = '';
    for (let a = 0; a < n; a++) s += painelEsq(i + (w / n) * a + 0.1, j, k, (w / n) * 0.45, 0.25, cor);
    return s;
  }
  function trilho(lista) {
    const d = lista.map((q, n) => (n ? 'L' : 'M') + ponto(q[0], q[1], q[2]).join(' ')).join(' ');
    return '<path class="fluxo" d="' + d + '" stroke="' + C.petroleoClaro + '" stroke-width="2.4" fill="none" stroke-dasharray="6 6"/>';
  }
  const M1 = '#5a6878', M2 = '#6e7e8f', TELA = '#141a20';

  // Máquina central de cada setor (um motivo por mundo do GDD), desenhada de trás para a frente.
  const MAQUINAS = {
    boot: () => cano([[-4.5, -1, 0], [-4.5, -1, 2], [-1.5, -1, 2]]) +
      caixa(-1.5, -1.5, 0, 3, 2, 4.2, M1) + painelEsq(-1.1, 0.5, 1.1, 2.2, 2.5, TELA) +
      luz(0, 0.5, 2.6, 7) + luz(-0.7, 0.5, 1.5, 2.6) + luz(0, 0.5, 1.5, 2.6) + luz(0.7, 0.5, 1.5, 2.6) +
      painelDir(1.5, -1.2, 2.6, 1.4, 1, C.cobre) +
      cano([[1.5, 0, 1], [4, 0, 1], [4, 2.5, 1]]) + caixa(3, 2.5, 0, 2, 2, 2, C.ferrugem) + listras(3, 4.5, 1.4, 2, 3, C.ambar),
    control: () => caixa(-1, -4.5, 0, 2, 2, 3.6, M2) + painelEsq(-0.7, -2.5, 1.8, 1.4, 1.3, TELA) + luz(0, -2.5, 2.45, 5) +
      caixa(-4.5, -1, 0, 9, 2, 1.1, M1) + listras(-4.5, 1, 0.45, 9, 9, '#3b4652') + trilho([[-4.5, 0, 1.1], [4.5, 0, 1.1]]) +
      caixa(-3.6, -0.6, 1.1, 1.2, 1.2, 1.2, C.cobre) + caixa(-0.6, -0.6, 1.1, 1.2, 1.2, 1.2, C.ferrugem) + caixa(2.4, -0.6, 1.1, 1.2, 1.2, 1.2, C.cobreClaro),
    machinery: () => cano([[-2.5, -1, 1], [-5, -1, 1], [-5, 3, 1]]) +
      caixa(-2.5, -1.5, 0, 5, 3, 2.2, M1) + painelEsq(-2, 1.5, 0.6, 4, 1, TELA) + luz(-1.3, 1.5, 1.1, 3.2) + luz(0, 1.5, 1.1, 3.2) + luz(1.3, 1.5, 1.1, 3.2) +
      engrenagem(-0.9, 0, 2.2, 26, C.cobre) + engrenagem(1.6, 0, 2.6, 17, C.petroleo),
    ownership: () => cano([[-1.5, -0.5, 1], [-4.5, -0.5, 1], [-4.5, -3, 1]]) +
      caixa(-1.5, -1.5, 0, 3, 3, 2.4, C.ferrugem) + caixa(-1.6, -1.6, 2.4, 3.2, 3.2, 0.3, C.cobre) +
      painelEsq(-0.9, 1.5, 0.8, 1.8, 0.9, C.areia) + luz(0.6, 1.5, 1.25, 3) + painelDir(1.5, -1, 0.3, 2, 0.3, C.ambar) +
      caixa(2.6, 1.6, 0, 1.4, 1.4, 1.4, C.petroleo),
    borrowing: () => caixa(-3.2, -1, 0, 2, 2, 3, M1) + caixa(1.2, -1, 0, 2, 2, 3, M1) +
      painelEsq(-2.9, 1, 1.2, 1.4, 1, TELA) + painelEsq(1.5, 1, 1.2, 1.4, 1, TELA) + luz(-2.2, 1, 1.7, 4) + luz(2.2, 1, 1.7, 4) +
      trilho([[-1.2, 0, 2.6], [1.2, 0, 2.6]]) + caixa(-2.7, -0.5, 3, 1, 1, 1, C.cobre, 'pulsar'),
    lifetimes: () => caixa(2.5, -2.5, 0, 1.2, 1.2, 2, C.petroleo) +
      caixa(-1.2, -1.2, 0, 2.4, 2.4, 5, M1) + painelEsq(-0.9, 1.2, 2.2, 1.8, 1.8, TELA) + luz(0, 1.2, 3.1, 8) +
      '<path d="M' + ponto(0, 1.2, 3.1).join(' ') + ' L' + ponto(0, 1.2, 3.8).join(' ') + ' M' + ponto(0, 1.2, 3.1).join(' ') + ' L' + ponto(0.6, 1.2, 3.1).join(' ') + '" stroke="' + C.g0 + '" stroke-width="2.4" stroke-linecap="round"/>' +
      engrenagem(0, 0, 5, 14, C.ambar) + caixa(-3.8, 1.8, 0, 1, 1, 1, C.ferrugem),
    assembly: () => caixa(1.8, -2.8, 0, 0.9, 0.9, 4.4, M2) + caixa(-0.8, -2.8, 4.4, 3.5, 0.9, 0.5, C.cobre) + caixa(-0.6, -2.6, 2.6, 0.5, 0.5, 1.8, C.g4) +
      caixa(-3.5, -1, 0, 7, 2, 1.2, M1) + listras(-3.5, 1, 0.5, 7, 7, '#3b4652') +
      caixa(-3, -0.6, 1.2, 1.2, 1.2, 1, C.ferrugem) + caixa(-1, -0.6, 1.2, 1.2, 1.2, 1, C.petroleo) + luz(3.5, 0, 1.2, 4),
    protocols: () => caixa(2.6, -2.6, 0, 1.4, 1.4, 1.6, C.petroleo) + caixa(-4, 1.6, 0, 1.4, 1.4, 1.6, C.cobre) +
      trilho([[0, 0, 1], [3.3, -1.9, 1.6]]) + trilho([[0, 0, 1], [-3.3, 2.3, 1.6]]) +
      caixa(-1.2, -1.2, 0, 2.4, 2.4, 2, M1) + painelEsq(-0.8, 1.2, 0.6, 1.6, 0.9, TELA) + luz(0, 1.2, 1.05, 3.5) +
      caixa(-0.2, -0.2, 2, 0.4, 0.4, 3.6, M2) + '<circle class="luz pulsar" cx="' + ponto(0, 0, 5.8)[0] + '" cy="' + ponto(0, 0, 5.8)[1] + '" r="6"/>',
    recovery: () => cano([[2, -1, 1], [4.5, -1, 1], [4.5, 3, 1]]) +
      caixa(-2, -2, 0, 4, 4, 2, M1) + painelEsq(-1.5, 2, 0.5, 3, 1, TELA) + listras(-1.6, 2, 1.65, 3.2, 4, C.ambar) +
      caixa(-1, -1, 2, 2, 2, 1.1, C.ferrugem) + '<circle class="luz pulsar" cx="' + ponto(0, 0, 3.7)[0] + '" cy="' + ponto(0, 0, 3.7)[1] + '" r="9"/>' +
      luz(-0.8, 2, 1, 3) + luz(0.8, 2, 1, 3),
    parallel: () => caixa(-3.2, -2.5, 0, 1.8, 4, 2.6, M1) + caixa(1.4, -2.5, 0, 1.8, 4, 2.6, M1) +
      painelEsq(-2.9, 1.5, 0.8, 1.2, 1.2, TELA) + painelEsq(1.7, 1.5, 0.8, 1.2, 1.2, TELA) + luz(-2.3, 1.5, 1.4, 4) + luz(2.3, 1.5, 1.4, 4) +
      trilho([[-2.3, -2.5, 2.6], [-2.3, 1.5, 2.6]]) + trilho([[2.3, -2.5, 2.6], [2.3, 1.5, 2.6]]) +
      caixa(-0.6, 3, 0, 1.2, 1.2, 1.2, C.cobre),
    cargo: () => caixa(-3, -2.4, 0, 2.8, 1.7, 1.6, C.ferrugem) + caixa(0.2, -2.4, 0, 2.8, 1.7, 1.6, C.petroleoEsc) + caixa(-1.4, -2.4, 1.6, 2.8, 1.7, 1.6, C.cobre) +
      listras(-1.4, -0.7, 2.2, 2.8, 5, C.ferrugemEsc) + caixa(-3, 0.6, 0, 2.8, 1.7, 1.6, M2) + listras(-3, 2.3, 0.6, 2.8, 5, '#3b4652') + luz(3, -1.5, 1, 4),
    engineer: () => cano([[2, 0, 0.5], [4.5, 0, 0.5]]) + cano([[0, 2, 0.5], [0, 4.5, 0.5]]) +
      caixa(-2, -2, 0, 4, 4, 1, M1) + caixa(-1.2, -1.2, 1, 2.4, 2.4, 3.2, M2) + painelEsq(-0.8, 1.2, 2, 1.6, 1.4, TELA) + luz(0, 1.2, 2.7, 6) +
      caixa(-1.4, -1.4, 4.2, 2.8, 2.8, 0.4, C.cobre) + engrenagem(0, 0, 4.6, 14, C.petroleo)
  };

  function cena(id, opcoes) {
    const o = opcoes || {};
    const ativa = o.ativa ? ' ativa' : '';
    const maquina = (MAQUINAS[id] || MAQUINAS.boot)();
    const papel = o.titulo ? 'role="img"><title>' + o.titulo + '</title>' : 'aria-hidden="true" focusable="false">';
    const vb = o.mini ? '70 30 260 190' : '40 10 320 230';
    return '<svg class="cena-svg" viewBox="' + vb + '" ' + papel +
      '<g class="cena-fundo">' + paredes() + piso() + '</g>' +
      '<g class="cena-maquina">' + maquina + '</g></svg>';
  }

  // Capa: vista da estação com vários setores acesos.
  function estacao(titulo) {
    const papel = titulo ? 'role="img"><title>' + titulo + '</title>' : 'aria-hidden="true" focusable="false">';
    let s = '<svg class="estacao cena-svg" viewBox="40 0 320 250" ' + papel;
    s += '<g>' + paredes() + piso() + '</g>';
    s += caixa(-5, -5, 0, 3, 3, 5, C.g3) + luz(-3.5, -5, 4, 4) + luz(-3.5, -5, 3, 4);
    s += caixa(1, -5, 0, 4, 2, 3, C.g2) + engrenagem(3, -3, 3.4, 16, C.cobre);
    s += caixa(-5, 1, 0, 2, 4, 2, C.ferrugem) + caixa(-1.5, -1.5, 0, 3, 3, 1.2, C.g4) + caixa(-0.7, -0.7, 1.2, 1.4, 1.4, 3.8, C.petroleoEsc) + luz(0, -0.7, 4.2, 6);
    s += cano([[-2, -3.5, 1.5], [-1.5, -3.5, 1.5], [-1.5, -1.5, 1.5]]) + cano([[1.5, 0, 0.8], [4.5, 0, 0.8], [4.5, 4, 0.8]]);
    s += caixa(3, 3, 0, 1.6, 1.6, 1.6, C.cobreClaro);
    return s + '</svg>';
  }


  // ---------- Planta da estação (mapa) ----------
  // A estação Nacre vista em corte, no fundo do mar: quatro conveses (um por ato), três módulos em cada um,
  // ligados por um cano só que serpenteia de setor em setor. A grade de placas do mapa (HTML) usa as mesmas
  // medidas, então cada placa fica embaixo da sua máquina. Tudo decorativo: os nomes e o estado estão nas placas.
  const PL = { larg: 1200, col: 400, cab: 96, lin: 360, base: 232 };
  PL.alt = 4 * (PL.cab + PL.lin);
  // Posição de cada setor no caminho em serpentina: conveses ímpares da esquerda para a direita, pares de volta.
  function posicao(n) {
    const ato = Math.floor(n / 3), k = n % 3;
    const col = ato % 2 === 0 ? k : 2 - k;
    return { ato, col, x: col * PL.col + PL.col / 2, y0: ato * (PL.cab + PL.lin) + PL.cab };
  }
  function modulo(id, o) {
    const cls = 'modulo-arte' + (o.ativo ? ' ativa' : '') + (o.trancado ? ' apagado' : '');
    const base = caixa(-3.6, -3.6, -0.6, 7.2, 7.2, 0.6, '#3a4652');
    return '<svg class="' + cls + '" x="' + o.x + '" y="' + o.y + '" width="' + o.w + '" height="' + o.h + '" viewBox="56 34 288 206" aria-hidden="true" focusable="false">' +
      '<ellipse cx="200" cy="200" rx="150" ry="34" fill="#000" opacity=".28"/>' + base + (MAQUINAS[id] || MAQUINAS.boot)() + '</svg>';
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
  function alga(x, y, h, cor, inv) {
    let d = 'M' + x + ' ' + y;
    for (let i = 1; i <= 6; i++) d += ' L' + (x + (i % 2 ? 10 : -6) * (inv ? -1 : 1)) + ' ' + (y - (h * i) / 6);
    for (let i = 6; i >= 0; i--) d += ' L' + (x + (i % 2 ? 18 : 2) * (inv ? -1 : 1)) + ' ' + (y - (h * i) / 6 + 6);
    return '<path class="alga" d="' + d + 'Z" fill="' + cor + '"/>';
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
      s += alga(a % 2 ? 1150 : 52, yb, 120 + a * 6, '#2e5a52', a % 2) + alga(a % 2 ? 1128 : 74, yb, 86, '#3f7466', a % 2);
    }
    // conveses: vigas de aço com rebites, colunas entre eles
    for (let a = 0; a < 4; a++) {
      const yb = a * (PL.cab + PL.lin) + PL.cab + PL.base;
      s += '<rect x="34" y="' + (yb + 22) + '" width="18" height="' + (PL.lin - PL.base + PL.cab - 22) + '" fill="#232c35"/><rect x="1148" y="' + (yb + 22) + '" width="18" height="' + (PL.lin - PL.base + PL.cab - 22) + '" fill="#232c35"/>';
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
      s += modulo(m.id, { x: p.x - 170, y: p.y0 + 8, w: 340, h: 243, ativo: m.feito, trancado: !m.aberto });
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

  window.HermitArte = { hermit, personagem, cena, estacao, planta, medidor, cores: C, pecas: Object.keys(PECAS), PLANTA: PL };
})();
