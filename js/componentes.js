/* ════════════════════════════════════════════════════════════════
   componentes.js · Piezas de interfaz que se repiten en varias secciones
   Una pieza del catálogo se ve igual en la tarjeta, en el detalle y en los carruseles;
   por eso su foto, sus botones y la mini tarjeta se construyen en un solo lugar.
   Publica window.SIERVA.componentes.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const S = window.SIERVA;
  const { crear, precioTexto, enlaceWhatsApp } = S.util;
  const { registrarPedido, esFavorito, alternarFavorito } = S.catalogo;

  // Mensaje de WhatsApp ya escrito con nombre, talla y precio
  const mensajePedido = (pieza) =>
    `Hola, me interesa esta pieza de Sierva María:\n• ${pieza.nombre}\n• Talla: ${pieza.talla}\n• Precio: ${precioTexto(pieza.precio)}\n¿Sigue disponible?`;

  // Foto de la pieza, o marco decorativo con su nombre si todavía no hay foto
  function fotoPieza(pieza) {
    if (pieza.imagen) {
      const img = crear('img', 'foto');
      img.src = pieza.imagen;
      img.alt = pieza.nombre;
      img.loading = 'lazy';
      img.decoding = 'async';
      return img;
    }
    const marco = crear('div', 'sin-foto');
    const voluta = crear('img');
    voluta.src = 'assets/deco/trazo-voluta.svg';
    voluta.alt = '';
    voluta.setAttribute('aria-hidden', 'true');
    marco.append(voluta, crear('span', '', pieza.nombre));
    return marco;
  }

  // Botón de pedido: enlace a WhatsApp si está disponible, desactivado si ya se vendió.
  // stopPropagation: el botón vive dentro de la tarjeta, y tocarlo no debe abrir también el detalle.
  function botonPedido(pieza) {
    const boton = crear('a', 'boton boton--whatsapp', pieza.disponible ? 'Pedir por WhatsApp' : 'Vendida');
    if (pieza.disponible) {
      boton.href = enlaceWhatsApp(mensajePedido(pieza));
      boton.target = '_blank';
      boton.rel = 'noopener';
      boton.addEventListener('click', (e) => {
        e.stopPropagation();
        registrarPedido(pieza);
      });
    } else {
      boton.setAttribute('aria-disabled', 'true');
      boton.addEventListener('click', (e) => e.stopPropagation());
    }
    return boton;
  }

  /* ───────── Botón Guardar ("Save Slide") ─────────
     La misma pieza puede tener varios botones a la vista (tarjeta y detalle):
     todos llevan data-guardar=id y se repintan juntos al cambiar. */
  function pintarGuardar(boton, id) {
    const activo = esFavorito(id);
    boton.setAttribute('aria-pressed', String(activo));
    boton.setAttribute('aria-label', activo ? 'Quitar de guardados' : 'Guardar en favoritos');
  }
  function botonGuardar(pieza) {
    const boton = crear('button', 'guardar');
    boton.type = 'button';
    boton.dataset.guardar = pieza.id;
    const icono = crear('span', 'guardar__icono');
    icono.innerHTML =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg>';
    boton.append(icono, crear('span', 'guardar__texto', 'Guardar'));
    pintarGuardar(boton, pieza.id);
    boton.addEventListener('click', (e) => {
      e.stopPropagation();
      alternarFavorito(pieza.id);
      for (const b of document.querySelectorAll(`[data-guardar="${CSS.escape(pieza.id)}"]`)) pintarGuardar(b, pieza.id);
    });
    return boton;
  }

  // Mini tarjeta en arco (foto + nombre + precio) del desfile, el túnel y el prisma.
  // `clase` da el prefijo BEM de cada sección (desfile__item, tunel__tarjeta, prisma__tarjeta).
  function miniTarjeta(pieza, clase) {
    const el = crear('button', `${clase} mini`);
    el.type = 'button';
    el.setAttribute('aria-label', `${pieza.nombre}, ${precioTexto(pieza.precio)}. Ver detalle`);
    const foto = crear('span', `${clase}__foto`);
    foto.dataset.foto = ''; // el detalle hace "salir" la foto desde aquí
    foto.append(fotoPieza(pieza));
    el.append(foto, crear('span', `${clase}__nombre`, pieza.nombre), crear('span', `${clase}__precio precio`, precioTexto(pieza.precio)));
    el.addEventListener('click', () => S.abrirDetalle(pieza, el));
    return el;
  }

  S.componentes = { fotoPieza, botonPedido, botonGuardar, miniTarjeta };
})();
