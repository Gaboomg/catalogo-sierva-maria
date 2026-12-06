/* ════════════════════════════════════════════════════════════════
   entrada.js · Pantalla de entrada (una vez por visita)
   · js/arranque.js decide en el <head> si se muestra (una vez por visita;
     nunca si la persona eligió "Reducir movimiento" en el pie).
   · Espera a que carguen las fuentes, anima ~2.6 s y se desvanece. Un clic o una tecla la saltan.
   · Al terminar agrega html.entrada-terminada: ahí arrancan las animaciones del hero.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const { $, sesion, CLAVES } = window.SIERVA.util;
  const html = document.documentElement;
  const el = $('entrada');
  if (!el) return;
  if (!html.classList.contains('con-entrada')) {
    el.remove();
    return;
  }
  sesion.guardar(CLAVES.entradaVista, '1'); // no vuelve a salir en esta visita

  const DURACION = 2600; // ms en pantalla después de que cargan las fuentes
  const SALIDA = 850; // ms del fundido de salida (entrada.css usa 800 ms + margen)
  const ESPERA_FUENTES = 900; // ms máximos: sin internet no se queda esperando las fuentes

  let terminada = false;
  function terminar() {
    if (terminada) return;
    terminada = true;
    el.classList.add('entrada--saliendo');
    html.classList.add('entrada-terminada');
    setTimeout(() => el.remove(), SALIDA);
  }

  function empezar() {
    el.classList.add('entrada--lista');
    setTimeout(terminar, DURACION);
  }

  // Espera las fuentes para que el título no se escriba con la letra de respaldo
  const fuentes = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fuentes, new Promise((r) => setTimeout(r, ESPERA_FUENTES))]).then(empezar);

  el.addEventListener('click', terminar);
  document.addEventListener('keydown', function alTeclear(e) {
    if (['Escape', 'Enter', ' '].includes(e.key)) {
      terminar();
      document.removeEventListener('keydown', alTeclear);
    }
  });
})();
