// Hermit.rs: a voz do bicho, calculada na hora com Web Audio, sem arquivo. Tem controle próprio nos ajustes, separado dos sons
// do jogo. Toca quando a pessoa termina uma lição ou clica no bicho; nunca sozinha.
(() => {
  let ligada = true, a = null, saida = null;
  const vozLigada = () => ligada;
  function ligarVoz(v) { ligada = !!v; }

  const vezes = (n, f) => { for (let i = 0; i < n; i++) f(i); };
  function falar(t) {
    const tom = (f, t, d, v, tipo = 'sine', { ate = f, ataque = 0.006, meio = 0 } = {}) => {
      const o = a.createOscillator(), g = a.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t);
      if (meio) o.frequency.exponentialRampToValueAtTime(meio, t + d * 0.4);
      o.frequency.exponentialRampToValueAtTime(ate, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g).connect(saida); o.start(t); o.stop(t + d + 0.03);
    };
    const sopro = (t, d, v, f, { ate = f, q = 1, ataque = 0.01, tipo = 'bandpass' } = {}) => {
      const n = Math.ceil(a.sampleRate * d), b = a.createBuffer(1, n, a.sampleRate), x = b.getChannelData(0); for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
      const s = a.createBufferSource(), k = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; k.type = tipo; k.Q.value = q; k.frequency.setValueAtTime(f, t); k.frequency.exponentialRampToValueAtTime(ate, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + ataque); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      s.connect(k).connect(g).connect(saida); s.start(t);
    };
    const batida = (f, t, d, v, tipo = 'triangle', cai = 0.55) => tom(f, t, d, v, tipo, { ate: f * cai, ataque: 0.003 });
    vezes(6, i => { sopro(t + i * .06, .02, .7, i % 2 ? 4200 : 3300, { q: 6, ataque: .002 }); }); sopro(t + .45, .35, .5, 900, { ate: 1700, q: 3, ataque: .15 }); batida(640, t + .84, .08, .7, 'sine'); sopro(t + .84, .03, .4, 2200); return 1.05;
  }
  let ultima = 0;
  function vozDoBicho() {
    if (!ligada || document.hidden || performance.now() - ultima < 900) return;
    try {
      if (!a) { a = new (window.AudioContext || window.webkitAudioContext)(); saida = a.createGain(); saida.gain.value = 0.15; saida.connect(a.destination); }
      if (a.state === 'suspended') a.resume();
      ultima = performance.now(); falar(a.currentTime + 0.02);
    } catch { /* sem áudio, sem problema */ }
  }
  window.VozDoBicho = { falar: vozDoBicho, ligar: ligarVoz, ligada: vozLigada };
})();
