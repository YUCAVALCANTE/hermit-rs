// Monta a imagem de compartilhamento com a mesma arte do jogo (ver gerar_og.js).
const A = window.HermitArte;
document.getElementById('arte').innerHTML = '<div class="estacao-og">' + A.estacao('') + '</div><div class="hermit-og">' + A.hermit({ estado: 'parado', pecas: ['boot', 'machinery', 'parallel', 'assembly'] }) + '</div>';
