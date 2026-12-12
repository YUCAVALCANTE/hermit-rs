// Camada de execução do Hermit.rs (decisão 0006 do hub da Code Fauna).
// O resto do jogo só conhece HermitMotor.verificar(). Trocar o Rust Playground
// por um servidor próprio ou por um compilador no navegador muda só este arquivo.

(function () {
  const ENDPOINT_PADRAO = 'https://play.rust-lang.org/execute';
  const TEMPO_LIMITE_MS = 30000;

  // Linhas que o Playground acrescenta e que não ajudam o jogador.
  const RUIDO = [
    /^\s*Compiling playground v/,
    /^\s*Finished `?\w+`? profile/,
    /^\s*Running `target\//,
    /^error: could not compile `playground`/
  ];

  function limpar(stderr) {
    return stderr
      .split('\n')
      .filter((linha) => !RUIDO.some((re) => re.test(linha)))
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function codigosDeErro(texto) {
    const achados = texto.match(/error\[E\d{4}\]/g) || [];
    return [...new Set(achados.map((e) => e.slice(6, 11)))];
  }

  function gerarToken() {
    const bytes = new Uint8Array(8);
    crypto.getRandomValues(bytes);
    return 'HERMIT_OK_' + Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }

  // Classifica a resposta do compilador nas categorias do GDD (seção 05):
  // erro de compilação, falha de execução ou resultado incorreto.
  function classificar(resposta, token) {
    const stderr = resposta.stderr || '';
    const stdout = resposta.stdout || '';
    const compilou = /Running `target\//.test(stderr);
    const diagnostico = limpar(stderr);

    if (!compilou) {
      return { tipo: 'compilacao', diagnostico, codigos: codigosDeErro(diagnostico), saida: stdout };
    }
    const saidaJogador = stdout.split('\n').filter((l) => l.trim() !== token).join('\n').trim();
    if (resposta.success && stdout.includes(token)) {
      return { tipo: 'aprovado', diagnostico, saida: saidaJogador };
    }
    const falha = stderr.match(/HERMIT_FALHA:(\w+)/);
    if (falha) {
      return { tipo: 'resultado', falha: falha[1], diagnostico, saida: saidaJogador };
    }
    return { tipo: 'execucao', diagnostico, saida: saidaJogador };
  }

  const LIMITE_CARACTERES = 20000;

  async function verificar(codigoJogador, testesOcultos) {
    if (codigoJogador.length > LIMITE_CARACTERES) return { tipo: 'grande' };
    const token = gerarToken();
    const programa = codigoJogador.replace(/\s*$/, '\n') + testesOcultos.replace('__TOKEN__', token);
    const controle = new AbortController();
    const relogio = setTimeout(() => controle.abort(), TEMPO_LIMITE_MS);
    try {
      const r = await fetch(window.HermitMotor.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        body: JSON.stringify({
          channel: 'stable',
          mode: 'debug',
          edition: '2021',
          crateType: 'bin',
          tests: false,
          backtrace: false,
          code: programa
        }),
        signal: controle.signal
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return classificar(await r.json(), token);
    } catch (erro) {
      return { tipo: 'servico', detalhe: String(erro && erro.message ? erro.message : erro) };
    } finally {
      clearTimeout(relogio);
    }
  }

  window.HermitMotor = { endpoint: ENDPOINT_PADRAO, verificar, classificar, limpar, LIMITE_CARACTERES };
})();
