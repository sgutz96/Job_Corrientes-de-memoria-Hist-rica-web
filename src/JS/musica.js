var isMusic = false;

function toggleMusic() {
  var audio = document.getElementById('audio-music');
  var boton = document.getElementById('btn-musica');
  if (!audio || !boton) return;

  function estado(activa) {
    isMusic = activa;
    boton.classList.toggle('active', activa);
    boton.setAttribute('aria-pressed', activa ? 'true' : 'false');
    if (typeof etiquetasA11y === 'function') etiquetasA11y();
    else boton.setAttribute('aria-label', activa ? 'Silenciar música' : 'Activar música');
  }

  if (audio.paused) {
    var p = audio.play();
    if (p && p.then) p.then(function () { estado(true); }).catch(function () { estado(false); });
    else estado(true);
  } else {
    audio.pause();
    estado(false);
  }
}
