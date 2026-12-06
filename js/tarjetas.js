/* ════════════════════════════════════════════════════════════════
   tarjetas.js · Cuadrícula de tarjetas del catálogo y su contador
   Espera las piezas (catalogo.js), arma los filtros (filtros.js) y vuelve a pintar
   la cuadrícula cada vez que un filtro cambia. Al tocar una tarjeta se abre el detalle (dialogo.js).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const S = window.SIERVA;
  const { $, crear, precioTexto } = S.util;
  const { fotoPieza, botonPedido, botonGuardar } = S.componentes;

  const ui = {
    contador: $('contador'),
    cuadricula: $('cuadricula'),
    sinResultados: $('sin-resultados'),
  };

  const plural = (n, una, varias) => `${n} ${n === 1 ? una : varias}`;

  function tarjeta(pieza, i) {
    const art = crear('article', `tarjeta${pieza.disponible ? '' : ' tarjeta--vendida'}`);
    art.style.setProperty('--i', String(Math.min(i, 8))); // escalonado suave al aparecer (tarjetas.css)
    // la tarjeta completa abre el detalle: se comporta como botón para teclado y lectores de pantalla
    art.tabIndex = 0;
    art.setAttribute('role', 'button');
    art.setAttribute('aria-haspopup', 'dialog');
    art.setAttribute('aria-label', `${pieza.nombre}, ${precioTexto(pieza.precio)}, talla ${pieza.talla}${pieza.disponible ? '' : ', vendida'}. Ver detalle`);

    const foto = crear('div', 'tarjeta__foto');
    foto.dataset.foto = ''; // dialogo.js toma esta ventana como punto de partida de la foto
    foto.append(fotoPieza(pieza), pieza.disponible ? crear('span', 'unica', 'Única') : crear('span', 'vendida', 'Vendida'));

    const datos = crear('div', 'tarjeta__datos');
    datos.append(crear('p', 'precio', precioTexto(pieza.precio)), crear('span', 'tarjeta__talla', `Talla ${pieza.talla}`));
    const acciones = crear('div', 'tarjeta__acciones');
    acciones.append(botonPedido(pieza), botonGuardar(pieza));
    const cuerpo = crear('div', 'tarjeta__cuerpo');
    cuerpo.append(crear('p', 'tarjeta__categoria', pieza.categoria), crear('h3', 'tarjeta__nombre', pieza.nombre), datos, acciones);
    art.append(foto, cuerpo);

    const abrir = () => S.abrirDetalle(pieza, art);
    art.addEventListener('click', abrir);
    art.addEventListener('keydown', (e) => {
      if (e.target === art && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        abrir();
      }
    });
    return art;
  }

  function pintar() {
    const lista = S.filtros.resultado();
    ui.cuadricula.replaceChildren(...lista.map(tarjeta));
    const disponibles = lista.filter((p) => p.disponible).length;
    ui.contador.textContent = `${plural(lista.length, 'pieza', 'piezas')} · ${plural(disponibles, 'disponible', 'disponibles')}`;
    ui.sinResultados.hidden = lista.length > 0;
  }

  S.listo.then((piezas) => {
    if (piezas === null) {
      ui.contador.textContent = 'No pudimos cargar el catálogo. Escríbenos por WhatsApp y con gusto te ayudamos.';
      return;
    }
    S.filtros.iniciar(piezas, pintar);
    pintar();
  });
})();
