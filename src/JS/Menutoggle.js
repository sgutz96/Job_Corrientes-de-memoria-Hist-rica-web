// Menu movil: abrir, cerrar (boton, Escape, clic fuera o al elegir una opcion)
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menupopup');
const closeBtn = document.getElementById('close-mobile-menubtn');

function abrirMenu() {
  mobileMenu.classList.add('active');
  mobileMenu.style.visibility = 'visible';
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function cerrarMenu() {
  mobileMenu.classList.remove('active');
  mobileMenu.style.visibility = 'hidden';
  menuToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

menuToggle.setAttribute('role', 'button');
menuToggle.setAttribute('tabindex', '0');
if (typeof etiquetasA11y === 'function') etiquetasA11y();
else menuToggle.setAttribute('aria-label', 'Abrir menú');
menuToggle.setAttribute('aria-expanded', 'false');

menuToggle.addEventListener('click', abrirMenu);
menuToggle.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrirMenu(); }
});
closeBtn.addEventListener('click', cerrarMenu);

// Al elegir una seccion el menu se cierra para dejar ver la pagina
mobileMenu.querySelectorAll('.menu-list-mobile a').forEach((a) => a.addEventListener('click', cerrarMenu));

// Clic fuera del contenido
mobileMenu.addEventListener('click', (e) => { if (e.target === mobileMenu) cerrarMenu(); });

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileMenu.classList.contains('active')) cerrarMenu();
});
