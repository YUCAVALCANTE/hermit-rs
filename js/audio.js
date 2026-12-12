// Efeitos sonoros do Hermit.rs, sintetizados com WebAudio (nenhum arquivo externo).
// Só sons de coisas e ações: clique, engrenagem, chiado de erro, máquina ligando.
// Não há som ambiente nem música de fundo, de propósito.
(function () {
  'use strict';
  let ctx = null;
  let ligado = true;
  let volume = 0.5;

  function contexto() {
    if (!ligado) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function saida(c, ganho) {
    const g = c.createGain();
    g.gain.value = ganho * volume;
    g.connect(c.destination);
    return g;
  }

  // Um tom curto com envelope rápido.
  function tom(freq, inicio, dur, tipo, ganho, freqFinal) {
    const c = contexto();
    if (!c) return;
    const t0 = c.currentTime + (inicio || 0);
    const o = c.createOscillator();
    const g = saida(c, ganho || 0.2);
    o.type = tipo || 'square';
    o.frequency.setValueAtTime(freq, t0);
    if (freqFinal) o.frequency.exponentialRampToValueAtTime(freqFinal, t0 + dur);
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t0);
    env.gain.exponentialRampToValueAtTime(1, t0 + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(env).connect(g);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  // Ruído filtrado: batidas metálicas, sopros e chiados.
  function ruido(inicio, dur, freq, q, ganho, freqFinal) {
    const c = contexto();
    if (!c) return;
    const t0 = c.currentTime + (inicio || 0);
    const n = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, n, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = c.createBufferSource();
    src.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(freq, t0);
    if (freqFinal) f.frequency.exponentialRampToValueAtTime(freqFinal, t0 + dur);
    f.Q.value = q || 1;
    src.connect(f).connect(saida(c, ganho || 0.3));
    src.start(t0);
  }

  const sons = {
    // botão comum: tique mecânico curto
    clique() { tom(1800, 0, 0.03, 'square', 0.06); ruido(0, 0.03, 3000, 4, 0.08); },
    // escolher uma opção
    escolher() { tom(660, 0, 0.05, 'triangle', 0.12); },
    // passar slide: sopro pneumático
    deslizar() { ruido(0, 0.18, 900, 0.8, 0.12, 2400); },
    // resposta certa: clanque de engrenagem encaixando
    certo() { ruido(0, 0.05, 2500, 6, 0.25); tom(523, 0.02, 0.12, 'triangle', 0.18); tom(784, 0.1, 0.16, 'triangle', 0.18); },
    // resposta errada / erro de compilação: zumbido grave
    erro() { tom(140, 0, 0.28, 'sawtooth', 0.09, 110); ruido(0, 0.2, 400, 2, 0.08); },
    // pedir pista: bip de painel
    pista() { tom(1200, 0, 0.06, 'sine', 0.14); tom(1500, 0.08, 0.06, 'sine', 0.12); },
    // enviar para o compilador: alavanca
    enviar() { ruido(0, 0.08, 1400, 3, 0.2); tom(300, 0.03, 0.09, 'square', 0.06, 220); },
    // máquina ligando: varredura subindo
    ligar() { tom(110, 0, 0.7, 'sawtooth', 0.06, 440); ruido(0.05, 0.6, 300, 1.5, 0.08, 1800); tom(880, 0.62, 0.12, 'triangle', 0.15); },
    // missão concluída: arpejo
    sucesso() { [523, 659, 784, 1046].forEach((f, i) => tom(f, i * 0.09, 0.22, 'triangle', 0.16)); ruido(0, 0.06, 2800, 6, 0.2); },
    // selo conquistado: sino metálico
    selo() { [1318, 1975, 2637].forEach((f, i) => tom(f, i * 0.01, 1.1 - i * 0.25, 'sine', 0.12 / (i + 1))); tom(659, 0.05, 0.6, 'triangle', 0.12); },
    // Hermit fala: estalinho de garra
    garra() { ruido(0, 0.025, 4200, 8, 0.14); ruido(0.07, 0.025, 3600, 8, 0.1); }
  };

  function tocar(nome) {
    if (!ligado || !sons[nome]) return;
    try { sons[nome](); } catch (e) { /* som nunca pode quebrar o jogo */ }
  }

  window.HermitAudio = {
    tocar,
    definir(on) { ligado = !!on; if (!ligado && ctx) ctx.suspend(); },
    volume(v) { volume = Math.max(0, Math.min(1, v)); },
    get ligado() { return ligado; }
  };
})();
