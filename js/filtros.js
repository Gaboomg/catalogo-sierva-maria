/* ════════════════════════════════════════════════════════════════
   filtros.js · Panel de filtros y orden del catálogo
   Las opciones de categoría y talla salen de las piezas (nada escrito a mano):
   si el equipo agrega una categoría en datos.js, su casilla aparece sola.
   Publica window.SIERVA.filtros:
     iniciar(piezas, alCambiar) → arma el panel y avisa cada vez que algo cambia
     resultado()                → piezas que pasan los filtros, ya ordenadas
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const S = window.SIERVA;
  const { $, crear, formatoPrecio, normalizar } = S.util;

  const ui = {
    formulario: $('filtros'),
    categorias: $('filtro-categorias'),
    tallas: $('filtro-tallas'),
    disponibles: $('filtro-disponibles'),
    destacadas: $('filtro-destacadas'),
    precio: $('filtro-precio'),
    precioSalida: $('precio-salida'),
    buscar: $('filtro-buscar'),
    ordenInicial: $('orden-recientes'),
    abrir: $('filtros-abrir'),
    limpiar: $('filtros-limpiar'),
  };

  // Orden lógico de tallas (las que no estén aquí van al final, en orden alfabético)
  const ORDEN_TALLAS = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', 'Unitalla'];
  function compararTallas(a, b) {
    const ia = ORDEN_TALLAS.indexOf(a);
    const ib = ORDEN_TALLAS.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b, 'es');
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  }

  let piezas = [];
  let precioTope = 0;
  let posicion = new Map(); // id → lugar en datos.js (desempate estable de todos los órdenes)
  let fechas = new Map(); // id → fecha efectiva de llegada

  /* ───────── Casilla ("Task Checkbox"): el input real queda oculto y se dibuja .casilla__caja ───────── */
  function casilla(valor) {
    const label = crear('label', 'casilla');
    const input = crear('input');
    input.type = 'checkbox';
    input.value = valor;
    const caja = crear('span', 'casilla__caja');
    caja.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8.6l3 3L12.8 4.6"/></svg>';
    label.append(input, caja, crear('span', 'casilla__texto', valor));
    return label;
  }
  const marcadas = (contenedor) => new Set([...contenedor.querySelectorAll('input:checked')].map((i) => i.value));

  function actualizarSalidaPrecio() {
    ui.precioSalida.textContent = `· ${formatoPrecio.format(Number(ui.precio.value))}`;
  }

  /* "Más recientes" usa `llegada` (AAAA-MM-DD). Si a una pieza le falta, hereda la fecha
     de la pieza de arriba en la lista (o queda como la más reciente si es la primera):
     así, sin fechas, el orden es simplemente el de la lista. */
  function fechasEfectivas(lista) {
    const mapa = new Map();
    let anterior = Number.POSITIVE_INFINITY;
    for (const p of lista) {
      const t = p.llegada ? Date.parse(p.llegada) : NaN;
      if (!Number.isNaN(t)) anterior = t;
      mapa.set(p.id, anterior);
    }
    return mapa;
  }

  const ORDENES = {
    'precio-asc': (a, b) => a.precio - b.precio,
    'precio-desc': (a, b) => b.precio - a.precio,
    recientes: (a, b) => fechas.get(b.id) - fechas.get(a.id),
  };

  function resultado() {
    const categorias = marcadas(ui.categorias);
    const tallas = marcadas(ui.tallas);
    const soloDisponibles = ui.disponibles.checked;
    const soloDestacadas = ui.destacadas.checked;
    const maximo = Number(ui.precio.value);
    const texto = normalizar(ui.buscar.value.trim());

    const lista = piezas.filter(
      (p) =>
        (!categorias.size || categorias.has(p.categoria)) &&
        (!tallas.size || tallas.has(p.talla)) &&
        (!soloDisponibles || p.disponible) &&
        (!soloDestacadas || p.destacada) &&
        p.precio <= maximo &&
        (!texto || normalizar(p.nombre).includes(texto)),
    );
    const comparar = ORDENES[ui.formulario.elements.orden.value] || ORDENES.recientes;
    // empate → se respeta el orden de datos.js
    return lista.sort((a, b) => comparar(a, b) || posicion.get(a.id) - posicion.get(b.id));
  }

  function limpiar() {
    for (const i of ui.formulario.querySelectorAll('input[type="checkbox"]')) i.checked = false;
    ui.buscar.value = '';
    ui.ordenInicial.checked = true;
    ui.precio.value = String(precioTope);
    actualizarSalidaPrecio();
  }

  function iniciar(lista, alCambiar) {
    piezas = lista;
    posicion = new Map(piezas.map((p, i) => [p.id, i]));
    fechas = fechasEfectivas(piezas);

    const categorias = [...new Set(piezas.map((p) => p.categoria))].sort((a, b) => a.localeCompare(b, 'es'));
    const tallas = [...new Set(piezas.map((p) => p.talla))].sort(compararTallas);
    ui.categorias.replaceChildren(...categorias.map(casilla));
    ui.tallas.replaceChildren(...tallas.map(casilla));

    // El tope del rango de precio se redondea hacia arriba a la siguiente centena
    precioTope = Math.ceil(Math.max(0, ...piezas.map((p) => p.precio)) / 100) * 100;
    ui.precio.max = String(precioTope);
    ui.precio.value = String(precioTope);
    actualizarSalidaPrecio();

    // el rango avisa en "input" (mientras se arrastra); por eso se ignora su "change"
    ui.formulario.addEventListener('change', (e) => {
      if (e.target !== ui.precio) alCambiar();
    });
    ui.buscar.addEventListener('input', alCambiar);
    ui.precio.addEventListener('input', () => {
      actualizarSalidaPrecio();
      alCambiar();
    });
    ui.limpiar.addEventListener('click', () => {
      limpiar();
      alCambiar();
    });
  }

  // Enter en la búsqueda no debe recargar la página (el filtro ya es en vivo)
  ui.formulario.addEventListener('submit', (e) => e.preventDefault());

  // Celular: el panel se pliega detrás del botón "Filtros"
  ui.abrir.addEventListener('click', () => {
    const abierto = ui.abrir.getAttribute('aria-expanded') !== 'true';
    ui.abrir.setAttribute('aria-expanded', String(abierto));
    ui.formulario.classList.toggle('filtros--abiertos', abierto);
  });

  S.filtros = { iniciar, resultado };
})();
