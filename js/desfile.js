/* ════════════════════════════════════════════════════════════════
   desfile.js · "Motion Poster": banda continua de piezas destacadas bajo el hero
   El movimiento es una animación CSS (destacadas.css). Aquí solo se arma la banda:
   se repiten las tarjetas hasta cubrir la pantalla y se duplican para que el bucle no salte,
   y se calcula la duración para que la velocidad sea la misma en cualquier pantalla.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const S = window.SIERVA;
  const { $, repetir } = S.util;
  const { miniTarjeta } = S.componentes;

  const VELOCIDAD = 70; // px por segundo: constante y tranquila
  const ANCHO_TARJETA = 208; // 180 px de tarjeta + 28 px de margen (destacadas.css)
  const CAMBIO_ANCHO = 80; // solo se rearma si la ventana cambia de verdad (no por la barra del celular)

  function armar(pista, lista) {
    const ventana = pista.parentElement;
    const base = repetir(lista, Math.max(lista.length, Math.ceil((ventana.clientWidth * 1.4) / ANCHO_TARJETA)));
    const mitad = base.map((p) => miniTarjeta(p, 'desfile__item'));
    // la copia solo existe para el bucle visual: invisible para lectores de pantalla y teclado
    const copia = base.map((p) => {
      const c = miniTarjeta(p, 'desfile__item');
      c.setAttribute('aria-hidden', 'true');
      c.tabIndex = -1;
      return c;
    });
    pista.replaceChildren(...mitad, ...copia);
    // duración = media pista / velocidad
    const mediaPista = pista.scrollWidth / 2 || mitad.length * ANCHO_TARJETA;
    pista.style.setProperty('--duracion', `${(mediaPista / VELOCIDAD).toFixed(1)}s`);
  }

  S.listo.then((piezas) => {
    const lista = (piezas || []).filter((p) => p.destacada && p.disponible);
    const pista = $('desfile-pista');
    if (!pista || !lista.length) return;
    armar(pista, lista);
    let ancho = window.innerWidth;
    window.addEventListener('resize', () => {
      if (Math.abs(window.innerWidth - ancho) <= CAMBIO_ANCHO) return;
      ancho = window.innerWidth;
      armar(pista, lista);
    });
  });
})();
