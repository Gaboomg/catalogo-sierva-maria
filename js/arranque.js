/* ════════════════════════════════════════════════════════════════
   arranque.js · Decide cómo se pinta la página ANTES de que aparezca (va en el <head>)
   Si esto corriera al final, se vería un parpadeo: primero claro y luego oscuro,
   o la entrada que aparece y se quita. Por eso marca <html> de inmediato:
     · html.js                    → hay JavaScript (activa las apariciones al hacer scroll)
     · data-tema="claro|oscuro"   → tema guardado; claro por defecto
     · html.movimiento-reducido   → la persona eligió "Reducir movimiento" en el pie
     · html.con-entrada / .sin-entrada → la entrada sale una vez por visita y nunca con movimiento reducido
   La página se anima SIEMPRE, aunque Windows o macOS tengan las animaciones apagadas:
   solo se reduce si la persona lo pide con el botón (no se usa prefers-reduced-motion a propósito).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const { local, sesion, CLAVES } = window.SIERVA.util;
  const html = document.documentElement;

  html.classList.add('js');
  html.setAttribute('data-tema', local.leer(CLAVES.tema) === 'oscuro' ? 'oscuro' : 'claro');

  const reducido = local.leer(CLAVES.movimiento) === 'reducido';
  if (reducido) html.classList.add('movimiento-reducido');

  const yaVista = sesion.leer(CLAVES.entradaVista) === '1';
  html.classList.add(yaVista || reducido ? 'sin-entrada' : 'con-entrada');
})();
