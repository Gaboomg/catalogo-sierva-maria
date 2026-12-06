/* ════════════════════════════════════════════════════════════════
   preferencias.js · Botones que la persona usa para ajustar la página a su gusto
   Las dos elecciones se guardan en el navegador y js/arranque.js las aplica al volver.
   · Modo claro / oscuro: cambia al instante (las variables de color hacen el resto).
   · "Reducir movimiento": recarga la página, porque la entrada y las apariciones
     se deciden al cargar (más simple y seguro que detener cada animación en vivo).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const { $, local, CLAVES, movimientoReducido } = window.SIERVA.util;
  const html = document.documentElement;

  /* ───────── Modo claro / oscuro (claro por defecto) ───────── */
  const botonTema = $('tema-boton');
  const esOscuro = () => html.getAttribute('data-tema') === 'oscuro';
  function pintarTema() {
    botonTema.querySelector('.tema-boton__texto').textContent = esOscuro() ? 'Modo claro' : 'Modo oscuro';
    botonTema.setAttribute('aria-label', esOscuro() ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }
  botonTema.addEventListener('click', () => {
    const nuevo = esOscuro() ? 'claro' : 'oscuro';
    html.setAttribute('data-tema', nuevo);
    local.guardar(CLAVES.tema, nuevo);
    pintarTema();
  });
  pintarTema();

  /* ───────── Reducir movimiento (accesibilidad) ───────── */
  const botonMovimiento = $('movimiento');
  const reducido = movimientoReducido();
  botonMovimiento.setAttribute('aria-pressed', String(reducido));
  botonMovimiento.textContent = reducido ? 'Activar movimiento' : 'Reducir movimiento';
  botonMovimiento.addEventListener('click', () => {
    if (reducido) local.borrar(CLAVES.movimiento);
    else local.guardar(CLAVES.movimiento, 'reducido');
    window.location.reload();
  });
  // Las animaciones SVG del logo (SMIL) no obedecen al CSS: se detienen aquí
  if (reducido) for (const svg of document.querySelectorAll('svg.logo-glow')) svg.pauseAnimations && svg.pauseAnimations();
})();
