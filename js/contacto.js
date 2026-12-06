/* ════════════════════════════════════════════════════════════════
   contacto.js · Datos de contacto del encabezado y del pie
   Salen de CONTACTO en js/datos.js: si cambia el número o la dirección,
   se cambia allá una vez y se actualiza en toda la página.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const { CONTACTO, util } = window.SIERVA;
  const { $, enlaceWhatsApp } = util;

  const enlaceGeneral = enlaceWhatsApp('Hola, vi el catálogo de Sierva María y tengo una pregunta.');
  $('whatsapp-encabezado').href = enlaceGeneral;
  $('pie-whatsapp').href = enlaceGeneral;
  $('pie-whatsapp').textContent = CONTACTO.whatsappVisible;
  $('pie-instagram').href = `https://www.instagram.com/${CONTACTO.instagram}/`;
  $('pie-instagram').textContent = `@${CONTACTO.instagram}`;
  $('pie-direccion').textContent = CONTACTO.direccion;
  $('pie-envios').textContent = CONTACTO.envios;
  $('anio').textContent = String(new Date().getFullYear()); // el año del © nunca se queda viejo
})();
