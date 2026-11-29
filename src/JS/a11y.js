// Accesibilidad: enlace de salto, dialogos (foco, Escape, fondo inerte), controles de pausa y roles de teclado
(function () {
  var D = {
    es: { skip: 'Saltar al contenido', nav: 'Principal', menu: 'Menú', intro: 'Introducción', cerrar: 'Cerrar',
      ctx: 'Contexto del proyecto', hist: 'Historia', relatoDlg: 'Video del relato', relato: 'Reproducir el video del relato', story: 'Relato ',
      ant: 'Anterior', sig: 'Siguiente', carrusel: 'Postales de la Amazonía', carrusel2: 'carrusel',
      pausaV: 'Pausar video de fondo', playV: 'Reproducir video de fondo', pausaC: 'Pausar carrusel', playC: 'Reanudar carrusel',
      tituloIndex: 'Corrientes de memoria: narrativa transmedia de la Amazonía' },
    en: { skip: 'Skip to content', nav: 'Main', menu: 'Menu', intro: 'Introduction', cerrar: 'Close',
      ctx: 'Project context', hist: 'History', relatoDlg: 'Story video', relato: 'Play the story video', story: 'Story ',
      ant: 'Previous', sig: 'Next', carrusel: 'Postcards from the Amazon', carrusel2: 'carousel',
      pausaV: 'Pause background video', playV: 'Play background video', pausaC: 'Pause carousel', playC: 'Resume carousel',
      tituloIndex: 'Corrientes de memoria: transmedia narrative of the Amazon' }
  };
  function esEn() { return typeof isEspanish !== 'undefined' && !isEspanish; }
  function L(k) { return D[esEn() ? 'en' : 'es'][k]; }
  var rm = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function activar(el, fn) {
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn ? fn() : el.click(); }
    });
  }

  var IC_PAUSA = '<svg class="i-pausa" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
  var IC_PLAY = '<svg class="i-play" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>';
  function crearControl(padre) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'control-pausa'; b.innerHTML = IC_PAUSA + IC_PLAY;
    if (window.getComputedStyle(padre).position === 'static') padre.style.position = 'relative';
    padre.appendChild(b);
    return b;
  }

  var skip, ctlVideo, ctlCarr, video, carrContenedor;

  // ----- Enlace de salto
  if ($('#contenido')) {
    skip = document.createElement('a');
    skip.className = 'skip-link'; skip.href = '#contenido';
    document.body.insertBefore(skip, document.body.firstChild);
  }

  // ----- Video de fondo: decorativo y con control de pausa
  video = $('video.banner-video');
  if (video) {
    video.setAttribute('aria-hidden', 'true'); video.tabIndex = -1;
    ctlVideo = crearControl(video.parentNode);
    var actualizarV = function () {
      ctlVideo.classList.toggle('pausado', video.paused);
      ctlVideo.setAttribute('aria-label', video.paused ? L('playV') : L('pausaV'));
    };
    ctlVideo.addEventListener('click', function () {
      if (video.paused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); } else video.pause();
    });
    video.addEventListener('play', actualizarV); video.addEventListener('pause', actualizarV);
    if (rm.matches) video.pause();
    actualizarV();
  }

  // ----- Carrusel: region, botones con nombre y pausa
  carrContenedor = $('.carousel-container');
  if (carrContenedor) {
    carrContenedor.setAttribute('role', 'region');
    carrContenedor.setAttribute('aria-roledescription', 'carrusel');
    window.carruselPausado = rm.matches; window.carruselHover = false;
    ctlCarr = crearControl(carrContenedor);
    var actualizarC = function () {
      ctlCarr.classList.toggle('pausado', window.carruselPausado);
      ctlCarr.setAttribute('aria-label', window.carruselPausado ? L('playC') : L('pausaC'));
    };
    ctlCarr.addEventListener('click', function () { window.carruselPausado = !window.carruselPausado; actualizarC(); });
    carrContenedor.addEventListener('mouseenter', function () { window.carruselHover = true; });
    carrContenedor.addEventListener('mouseleave', function () { window.carruselHover = false; });
    carrContenedor.addEventListener('focusin', function () { window.carruselHover = true; });
    carrContenedor.addEventListener('focusout', function () { window.carruselHover = false; });
    actualizarC();
  }

  // ----- Relatos: miniaturas y selector
  var relImg = $('#RelatosdefaultImage');
  if (relImg) { relImg.setAttribute('role', 'button'); relImg.tabIndex = 0; activar(relImg); }
  var circulos = $$('.circle');
  function marcarCirculos() {
    setTimeout(function () {
      circulos.forEach(function (c) {
        var bg = (c.style.backgroundColor || c.style.background || '').replace(/\s/g, '').toLowerCase();
        c.setAttribute('aria-pressed', (bg.indexOf('48,77,61') > -1 || bg.indexOf('#304d3d') > -1) ? 'true' : 'false');
      });
    }, 0);
  }
  circulos.forEach(function (c, i) {
    c.setAttribute('role', 'button'); c.tabIndex = 0;
    c.addEventListener('click', marcarCirculos); activar(c);
  });
  if (circulos.length) marcarCirculos();

  // ----- Tarjetas de experiencias (div con onclick) como enlaces
  $$('.card[onclick]').forEach(function (card, i) {
    var t = $('.title', card);
    if (t) { if (!t.id) t.id = 'card-titulo-' + i; card.setAttribute('aria-labelledby', t.id); }
    card.setAttribute('role', 'link'); card.tabIndex = 0; activar(card);
  });

  // ----- Dialogos
  var DLG = [
    { id: 'Aboutpopup', cerrar: 'AboutclosePopup', label: 'ctx', escape: true },
    { id: 'historypopup', cerrar: 'historyclosePopup', label: 'hist', escape: true },
    { id: 'RelatosVideoPopUp', cerrar: 'Relatosclose-btn', label: 'relatoDlg', escape: true },
    { id: 'mobile-menupopup', cerrar: 'close-mobile-menubtn', label: 'menu', escape: false },
    { id: 'video-popup', cerrar: 'saltar-intro', label: 'intro', escape: false }
  ].map(function (d) { d.el = document.getElementById(d.id); d.btn = document.getElementById(d.cerrar); return d; })
   .filter(function (d) { return d.el; });

  var secuencia = 0;
  function visible(el) {
    var cs = window.getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && !el.classList.contains('fade-out');
  }
  function inertar(dialogo) {
    var lista = [];
    for (var n = dialogo; n && n !== document.body; n = n.parentNode) {
      Array.prototype.slice.call(n.parentNode.children).forEach(function (s) {
        if (s !== n && !/^(SCRIPT|STYLE|LINK|NOSCRIPT)$/.test(s.nodeName) && !s.hasAttribute('inert')) { s.setAttribute('inert', ''); lista.push(s); }
      });
    }
    return lista;
  }
  function abierto(d) {
    d.abierto = true; d.orden = ++secuencia; d.previo = document.activeElement;
    d.inertes = inertar(d.el);
    setTimeout(function () { if (d.btn) d.btn.focus(); }, 0);
  }
  function cerrado(d) {
    d.abierto = false;
    (d.inertes || []).forEach(function (s) { s.removeAttribute('inert'); }); d.inertes = [];
    if (d.previo && document.contains(d.previo) && d.previo.focus) { try { d.previo.focus(); } catch (e) {} }
    d.previo = null;
  }
  function evaluar(d) { var v = visible(d.el); if (v && !d.abierto) abierto(d); else if (!v && d.abierto) cerrado(d); }

  DLG.forEach(function (d) {
    d.el.setAttribute('role', 'dialog'); d.el.setAttribute('aria-modal', 'true');
    new MutationObserver(function () { evaluar(d); }).observe(d.el, { attributes: true, attributeFilter: ['style', 'class'] });
    evaluar(d);
  });

  document.addEventListener('keydown', function (e) {
    var d = null;
    DLG.forEach(function (x) { if (x.abierto && (!d || x.orden > d.orden)) d = x; });
    if (!d) return;
    if (e.key === 'Escape' && d.escape && d.btn) { e.preventDefault(); d.btn.click(); return; }
    if (e.key === 'Tab') {
      var f = $$('a[href],button:not([disabled]),video[controls],input,select,textarea,[tabindex]:not([tabindex="-1"])', d.el)
        .filter(function (x) { return x.offsetParent !== null || x === document.activeElement; });
      if (!f.length) return;
      var primero = f[0], ultimo = f[f.length - 1];
      if (!d.el.contains(document.activeElement)) { e.preventDefault(); primero.focus(); }
      else if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    }
  });

  // ----- Etiquetas segun idioma (las llama idioma.js)
  window.a11yEtiquetas = function () {
    var en = esEn();
    if (skip) skip.textContent = L('skip');
    var nav = $('nav#menu'); if (nav) nav.setAttribute('aria-label', L('nav'));
    var h1 = $('h1.titulo-index'); if (h1) { h1.textContent = L('tituloIndex'); document.title = L('tituloIndex'); }
    DLG.forEach(function (d) { d.el.setAttribute('aria-label', L(d.label)); });
    ['AboutclosePopup', 'historyclosePopup', 'Relatosclose-btn'].forEach(function (id) { var b = document.getElementById(id); if (b) b.setAttribute('aria-label', L('cerrar')); });
    if (relImg) relImg.setAttribute('aria-label', L('relato'));
    circulos.forEach(function (c, i) { c.setAttribute('aria-label', L('story') + (i + 1)); });
    var izq = $('.carousel-control-left'), der = $('.carousel-control-right');
    if (izq) izq.setAttribute('aria-label', L('ant'));
    if (der) der.setAttribute('aria-label', L('sig'));
    if (carrContenedor) {
      carrContenedor.setAttribute('aria-label', L('carrusel'));
      carrContenedor.setAttribute('aria-roledescription', L('carrusel2'));
      ctlCarr.setAttribute('aria-label', window.carruselPausado ? L('playC') : L('pausaC'));
    }
    if (video) ctlVideo.setAttribute('aria-label', video.paused ? L('playV') : L('pausaV'));
    ['isEng', 'isEng-movil'].forEach(function (id) { var a = document.getElementById(id); if (a) { a.lang = 'en'; if (en) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); } });
    ['isEsp', 'isEsp-movil'].forEach(function (id) { var a = document.getElementById(id); if (a) { a.lang = 'es'; if (!en) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); } });
  };
  window.a11yEtiquetas();
})();
