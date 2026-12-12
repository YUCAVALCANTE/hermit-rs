// Gera img/og.png (1200x630), a imagem que aparece ao compartilhar o link do jogo.
// Uso: node ferramentas/gerar_og.js   (precisa do Playwright com Chromium)
const path = require('path');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(__dirname, 'og', 'og.html'));
  await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, '..', 'img', 'og.png') });
  // Depois, reduza as cores para o arquivo ficar leve (ex.: Pillow quantize com 256 cores).
  await b.close();
})();
