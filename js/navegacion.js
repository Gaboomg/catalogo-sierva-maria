/* ════════════════════════════════════════════════════════════════
   navegacion.js · Encabezado fijo
   · Menú hamburguesa en celular: se abre y se cierra, y se cierra solo al elegir una sección o con Escape.
   · Sombra del encabezado solo al bajar: arriba del todo se funde con el hero.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const { $ } = window.SIERVA.util;

  /* ───────── Menú hamburguesa ───────── */
  const boton = $('menu-boton');
  const menu = $('menu');
  function abrirMenu(abrir) {
    boton.setAttribute('aria-expanded', String(abrir));
    boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    menu.classList.toggle('menu--abierto', abrir);
  }
  boton.addEventListener('click', () => abrirMenu(boton.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) abrirMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') abrirMenu(false);
  });

  /* ───────── Sombra del encabezado al bajar ───────── */
  const encabezado = $('encabezado');
  const alBajar = () => encabezado.classList.toggle('encabezado--sombra', window.scrollY > 10);
  window.addEventListener('scroll', alBajar, { passive: true });
  alBajar();
})();
