/* ════════════════════════════════════════════════════════════════
   testimonios.js · "Testimonial Switcher"
   ────────────────────────────────────────────────────────────────
   · La cita se desvanece de una autora a otra.
   · Riel de avatares: el activo se ensancha en una píldora con el nombre.
   · Un anillo de reproducción automática se llena alrededor de la cara activa (duración = DURACION).
   · Se pausa con el cursor encima, con el foco del teclado, fuera de pantalla o con la pestaña oculta.
   Datos: window.SIERVA.TESTIMONIOS en js/datos.js.
   Por qué un bucle propio y no setInterval: el anillo necesita avanzar suave y poder pausarse a la mitad.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const S = window.SIERVA;
  const lista = S.TESTIMONIOS || [];
  const { $, crear, movimientoReducido, alInteractuar, alCambiarVisibilidad, cicloAnimacion } = S.util;
  const seccion = $('testimonios');
  if (!lista.length) {
    seccion.hidden = true;
    return;
  }

  const DURACION = 7000; // ms que dura cada testimonio
  const FUNDIDO = 420; // ms: igual que la transición de .testimonios__caja en testimonios.css
  const cita = $('testimonio-cita');
  const autora = $('testimonio-autora');
  const riel = $('testimonios-riel');

  let activo = 0;
  let transcurrido = 0;
  let pausa = false;
  let enPantalla = false;

  // Los textos de ejemplo llevan "[editar]": no se lee en voz alta ni va en las iniciales
  const sinMarca = (texto) => texto.replace(/\[editar\]\s*/i, '');
  // Iniciales para las autoras sin foto ("[editar] Clienta 1" → "C1")
  const iniciales = (nombre) =>
    sinMarca(nombre)
      .split(/\s+/)
      .map((p) => p[0] || '')
      .join('')
      .slice(0, 2)
      .toUpperCase();

  /* ───── Riel de avatares ───── */
  const CIRC = 2 * Math.PI * 27; // perímetro del anillo (r = 27)
  const botones = lista.map((t, i) => {
    const b = crear('button', 'avatar');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-label', `Testimonio de ${sinMarca(t.nombre)}`);
    const cara = crear('span', 'avatar__cara');
    if (t.foto) {
      const img = crear('img');
      img.src = t.foto;
      img.alt = '';
      cara.append(img);
    } else cara.append(crear('span', 'avatar__iniciales', iniciales(t.nombre)));
    // anillo de reproducción automática
    cara.insertAdjacentHTML(
      'beforeend',
      '<svg class="avatar__anillo" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" /><circle class="avatar__progreso" cx="30" cy="30" r="27" /></svg>',
    );
    const progreso = cara.querySelector('.avatar__progreso');
    progreso.style.strokeDasharray = String(CIRC);
    progreso.style.strokeDashoffset = String(CIRC);
    b.append(cara, crear('span', 'avatar__nombre', t.nombre));
    b.addEventListener('click', () => mostrar(i, true));
    return b;
  });
  riel.append(...botones);

  /* ───── Cambiar de testimonio (fundido de salida → texto nuevo → fundido de entrada) ───── */
  function pintarTexto(t) {
    cita.textContent = `«${t.cita}»`;
    autora.replaceChildren(crear('span', 'testimonios__nombre', t.nombre), crear('span', 'testimonios__detalle', t.detalle));
  }
  function mostrar(i, manual) {
    if (manual && i === activo) return;
    activo = i;
    transcurrido = 0;
    botones.forEach((b, j) => {
      b.setAttribute('aria-selected', String(j === i));
      b.classList.toggle('avatar--activo', j === i);
      b.querySelector('.avatar__progreso').style.strokeDashoffset = String(CIRC);
    });
    const t = lista[i];
    if (movimientoReducido()) return pintarTexto(t);
    const caja = cita.parentElement;
    caja.classList.add('testimonios__caja--cambiando');
    setTimeout(() => {
      pintarTexto(t);
      caja.classList.remove('testimonios__caja--cambiando');
    }, FUNDIDO);
  }

  /* ───── Anillo + avance automático ───── */
  function avanzar(dt) {
    if (!enPantalla || pausa || document.hidden || movimientoReducido() || lista.length < 2) return;
    transcurrido += dt;
    const p = Math.min(1, transcurrido / DURACION);
    botones[activo].querySelector('.avatar__progreso').style.strokeDashoffset = String(CIRC * (1 - p));
    if (p >= 1) mostrar((activo + 1) % lista.length);
  }

  alInteractuar(seccion, (activa) => (pausa = activa));
  alCambiarVisibilidad(seccion, 0.3, (visible) => (enPantalla = visible));

  pintarTexto(lista[0]);
  botones[0].classList.add('avatar--activo');
  botones.forEach((b, j) => b.setAttribute('aria-selected', String(j === 0)));
  cicloAnimacion(avanzar);
})();
