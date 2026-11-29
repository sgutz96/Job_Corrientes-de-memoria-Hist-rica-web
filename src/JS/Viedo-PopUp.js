// Intro en video: se puede saltar, se muestra una vez por sesion y nunca deja la pagina bloqueada
(function () {
  var popup = document.getElementById('video-popup');
  var video = document.getElementById('video-banner');
  var saltar = document.getElementById('saltar-intro');
  if (!popup || !video) return;

  if (document.documentElement.classList.contains('intro-vista')) {
    popup.style.display = 'none';
    return;
  }

  var idioma = null;
  try { idioma = localStorage.getItem('idioma'); } catch (e) {}
  if (saltar) {
    var texto = idioma === 'en' ? 'Skip intro' : idioma === 'es' ? 'Saltar intro' : 'Saltar \u00b7 Skip';
    saltar.textContent = texto;
    saltar.setAttribute('aria-label', idioma ? texto : 'Saltar intro / Skip intro');
  }

  var cerrada = false;
  var teclasScroll = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];

  function bloquear(e) { e.preventDefault(); }
  function teclado(e) {
    if (e.key === 'Escape') { cerrar(true); return; }
    if (teclasScroll.indexOf(e.key) > -1) e.preventDefault();
  }

  function desbloquear() {
    window.removeEventListener('wheel', bloquear, { passive: false });
    window.removeEventListener('touchmove', bloquear, { passive: false });
    window.removeEventListener('keydown', teclado);
  }

  function cerrar(rapido) {
    if (cerrada) return;
    cerrada = true;
    desbloquear();
    try { sessionStorage.setItem('introVista', '1'); } catch (e) {}
    if (rapido) popup.style.transition = 'opacity .4s ease-out';
    popup.classList.add('fade-out');
    setTimeout(function () {
      popup.style.display = 'none';
      video.pause();
    }, rapido ? 400 : 2000);
  }

  window.addEventListener('wheel', bloquear, { passive: false });
  window.addEventListener('touchmove', bloquear, { passive: false });
  window.addEventListener('keydown', teclado);

  if (saltar) saltar.addEventListener('click', function () { cerrar(true); });

  // Empieza a desvanecer 2 s antes del final
  video.addEventListener('timeupdate', function () {
    if (video.duration && video.duration - video.currentTime <= 2) cerrar(false);
  });
  video.addEventListener('ended', function () { cerrar(false); });
  video.addEventListener('error', function () { cerrar(true); });

  var p = video.play();
  if (p && p.catch) p.catch(function () { cerrar(true); });

  // Si el video no arranca en 5 s (conexion lenta), no se retiene al visitante
  setTimeout(function () {
    if (video.readyState < 3 && video.currentTime === 0) cerrar(true);
  }, 5000);
})();
