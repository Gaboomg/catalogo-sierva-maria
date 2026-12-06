/* ════════════════════════════════════════════════════════════════
   dialogo.js · Detalle de pieza con efecto "Morph Dialog"
   ────────────────────────────────────────────────────────────────
   Al tocar una tarjeta:
     · el diálogo CRECE desde la forma de la tarjeta (clip-path en arco → marco completo),
     · la FOTO sale de la tarjeta y salta a su lugar dentro del diálogo,
     · los datos aparecen después con un fundido.
   Al cerrar, todo regresa a la tarjeta (la misma animación al revés).
   Técnica: FLIP con la Web Animations API (sin librerías; funciona abriendo index.html con doble clic).
   Lo usan las tarjetas del catálogo, el desfile y las piezas destacadas → window.SIERVA.abrirDetalle(pieza, elemento)
   El elemento de origen debe tener dentro un nodo con [data-foto] (la ventana en arco de la foto).
   Por qué FLIP: medir el inicio y el final y animar solo transform/clip-path es fluido incluso en celulares.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const S = window.SIERVA;
  const { $, crear, precioTexto, movimientoReducido } = S.util;
  const { fotoPieza, botonPedido, botonGuardar } = S.componentes;

  const dlg = $('detalle');
  const marco = $('detalle-marco');
  const foto = $('detalle-foto');
  const info = $('detalle-info');
  const ui = {
    cerrar: $('detalle-cerrar'),
    categoria: $('detalle-categoria'),
    nombre: $('detalle-nombre'),
    precio: $('detalle-precio'),
    datos: $('detalle-datos'),
    descripcion: $('detalle-descripcion'),
    acciones: $('detalle-acciones'),
  };

  const DURACION = 640; // ms: lento y elegante
  const SUAVE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const SALTO = 'cubic-bezier(0.34, 1.28, 0.64, 1)'; // la foto "salta" a su lugar con un rebote mínimo

  let origen = null; // elemento desde el que se abrió
  let fotoOrigen = null; // su ventana de foto (se oculta mientras la foto "viaja")
  let animando = false;

  /* ───────── Contenido ───────── */
  function rellenar(pieza) {
    foto.replaceChildren(fotoPieza(pieza));
    if (!pieza.disponible) foto.append(crear('span', 'vendida', 'Vendida'));
    ui.categoria.textContent = pieza.categoria;
    ui.nombre.textContent = pieza.nombre;
    ui.precio.textContent = precioTexto(pieza.precio);
    ui.descripcion.textContent = pieza.descripcion;
    const filas = [
      ['Talla', pieza.talla],
      ['Precio', 'Fijo'],
      ['Piezas', 'Única: solo hay una'],
      ['Estado', pieza.disponible ? 'Disponible' : 'Vendida'],
    ];
    ui.datos.replaceChildren(...filas.flatMap(([dt, dd]) => [crear('dt', '', dt), crear('dd', '', dd)]));
    ui.acciones.replaceChildren(botonPedido(pieza), botonGuardar(pieza));
  }

  /* ───────── Geometría FLIP ─────────
     El marco del diálogo empieza recortado al tamaño de la tarjeta y desplazado hasta ella;
     la foto empieza exactamente donde estaba la foto de la tarjeta. */
  function fotogramas() {
    const tarjeta = origen.getBoundingClientRect();
    const fotoT = (fotoOrigen || origen).getBoundingClientRect();
    const m = marco.getBoundingClientRect();
    const f = foto.getBoundingClientRect();

    const w = Math.min(tarjeta.width, m.width);
    const h = Math.min(tarjeta.height, m.height);
    const ix = (m.width - w) / 2;
    const iy = (m.height - h) / 2;
    const dx = tarjeta.left + tarjeta.width / 2 - (m.left + m.width / 2);
    const dy = tarjeta.top + tarjeta.height / 2 - (m.top + m.height / 2);
    const arco = Math.min(160, h / 2);
    const radioFinal = getComputedStyle(marco).borderRadius || '36px';

    const marcoKF = [
      { transform: `translate(${dx}px, ${dy}px)`, clipPath: `inset(${iy}px ${ix}px ${iy}px ${ix}px round ${w / 2}px ${w / 2}px 32px 32px / ${arco}px ${arco}px 32px 32px)` },
      { transform: 'translate(0px, 0px)', clipPath: `inset(0px 0px 0px 0px round ${radioFinal})` },
    ];
    // La foto se mueve con el marco; se compensa ese desplazamiento para que salga de su lugar exacto
    const fdx = fotoT.left - f.left - dx;
    const fdy = fotoT.top - f.top - dy;
    const fotoKF = [
      { transform: `translate(${fdx}px, ${fdy}px) scale(${fotoT.width / f.width}, ${fotoT.height / f.height})` },
      { transform: 'translate(0px, 0px) scale(1, 1)' },
    ];
    return { marcoKF, fotoKF };
  }

  /* ───────── Abrir ───────── */
  function abrir(pieza, elemento) {
    if (animando || dlg.open) return;
    origen = elemento;
    fotoOrigen = elemento ? elemento.querySelector('[data-foto]') : null;
    rellenar(pieza);
    document.documentElement.classList.add('detalle-abierto'); // la página de fondo no se desplaza
    dlg.showModal();
    ui.cerrar.focus({ preventScroll: true });
    marco.scrollTop = 0;

    if (movimientoReducido() || !origen) {
      marco.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
      return;
    }
    const { marcoKF, fotoKF } = fotogramas();
    animando = true;
    if (fotoOrigen) fotoOrigen.style.visibility = 'hidden';
    dlg.classList.add('detalle--entrando');
    const a = marco.animate(marcoKF, { duration: DURACION, easing: SUAVE });
    foto.animate(fotoKF, { duration: DURACION + 80, easing: SALTO });
    info.animate(
      [
        { opacity: 0, transform: 'translateY(14px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 460, delay: DURACION * 0.45, easing: SUAVE, fill: 'backwards' },
    );
    a.finished.finally(() => {
      animando = false;
      dlg.classList.remove('detalle--entrando');
    });
  }

  /* ───────── Cerrar (la animación al revés, de regreso a la tarjeta) ───────── */
  function terminarCierre() {
    dlg.close();
    document.documentElement.classList.remove('detalle-abierto');
    if (fotoOrigen) fotoOrigen.style.visibility = '';
    if (origen && document.contains(origen)) origen.focus({ preventScroll: true });
    origen = null;
    fotoOrigen = null;
    animando = false;
  }

  function cerrar() {
    if (animando || !dlg.open) return;
    animando = true;
    dlg.classList.add('detalle--saliendo');
    const fin = () => {
      dlg.classList.remove('detalle--saliendo');
      terminarCierre();
    };
    // Si la tarjeta ya no está visible (se filtró o no existe), se cierra con un fundido
    const visible = origen && document.contains(origen) && origen.getClientRects().length > 0;
    if (movimientoReducido() || !visible) {
      marco.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(0.97)' }], { duration: 260, easing: SUAVE }).finished.then(fin, fin);
      return;
    }
    marco.scrollTop = 0;
    const { marcoKF, fotoKF } = fotogramas();
    info.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' });
    foto.animate([...fotoKF].reverse(), { duration: DURACION - 80, easing: SUAVE, fill: 'forwards' });
    marco.animate([...marcoKF].reverse(), { duration: DURACION - 60, easing: SUAVE, fill: 'forwards' }).finished.then(() => {
      // limpia las animaciones "fill" para la próxima vez
      for (const el of [marco, foto, info]) el.getAnimations().forEach((an) => an.cancel());
      fin();
    }, fin);
  }

  /* ───────── Eventos ───────── */
  ui.cerrar.addEventListener('click', cerrar);
  // Clic en el fondo (fuera del marco) también cierra
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) cerrar();
  });
  // Tecla Escape: cerrar con la misma animación
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault();
    cerrar();
  });

  S.abrirDetalle = abrir;
})();
