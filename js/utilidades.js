/* ════════════════════════════════════════════════════════════════
   utilidades.js · Herramientas pequeñas que usan todos los demás archivos
   Se carga en el <head> (antes que todo) y publica window.SIERVA.util.
   Aquí no se toca la página: solo se definen funciones. Así cualquier archivo
   puede usarlas sin preocuparse del orden en que se cargó el HTML.
   ════════════════════════════════════════════════════════════════ */
window.SIERVA = window.SIERVA || {};

(function () {
  'use strict';

  const html = document.documentElement;

  /* ───────── DOM ───────── */
  const $ = (id) => document.getElementById(id);

  // Crea un elemento con clase y texto opcionales. Todo texto va con textContent (nunca innerHTML con datos).
  function crear(etiqueta, clase, texto) {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }

  // "Reducir movimiento" se elige con el botón del pie y se marca en <html> (ver js/arranque.js)
  const movimientoReducido = () => html.classList.contains('movimiento-reducido');

  /* ───────── Almacenamiento del navegador ─────────
     En navegación privada o con el almacenamiento bloqueado, localStorage lanza errores.
     Estas envolturas los absorben: la página sigue funcionando, solo no recuerda la elección. */
  function crearAlmacen(tipo) {
    return {
      leer(clave) {
        try {
          return window[tipo].getItem(clave);
        } catch (e) {
          return null;
        }
      },
      guardar(clave, valor) {
        try {
          window[tipo].setItem(clave, valor);
        } catch (e) {
          /* sin almacenamiento: la elección dura mientras la página está abierta */
        }
      },
      borrar(clave) {
        try {
          window[tipo].removeItem(clave);
        } catch (e) {
          /* nada que borrar */
        }
      },
    };
  }
  const local = crearAlmacen('localStorage'); // se recuerda entre visitas
  const sesion = crearAlmacen('sessionStorage'); // solo mientras la pestaña está abierta

  // Todas las claves que la página guarda en el navegador, en un solo lugar
  const CLAVES = {
    tema: 'sierva-tema',
    movimiento: 'sierva-movimiento',
    entradaVista: 'sierva-entrada-vista',
    favoritos: 'sierva-favoritos',
  };

  /* ───────── Texto y números ───────── */
  const formatoPrecio = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });
  const precioTexto = (precio) => `${formatoPrecio.format(precio)} MXN`;

  // Quita acentos y mayúsculas para que "abrigo" encuentre "Abrigo de paño"
  const normalizar = (texto) => String(texto).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  // Módulo que también funciona con negativos (para las bandas que dan la vuelta)
  const modulo = (a, n) => ((a % n) + n) % n;

  // Repite la lista hasta tener al menos `minimo` elementos (con pocas piezas, los flujos no tendrían huecos)
  function repetir(lista, minimo) {
    const salida = [];
    while (salida.length < minimo) salida.push(...lista);
    return salida;
  }

  /* ───────── WhatsApp ─────────
     El número sale de CONTACTO en js/datos.js; se lee al momento porque este archivo carga antes. */
  const enlaceWhatsApp = (mensaje) => `https://wa.me/${window.SIERVA.CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje)}`;

  /* ───────── Observar la pantalla ───────── */
  // Llama a `alEntrar(elemento)` UNA vez, la primera vez que el elemento aparece en pantalla
  function alAparecer(elementos, alEntrar, opciones) {
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        observador.unobserve(e.target);
        alEntrar(e.target);
      }
    }, opciones);
    for (const el of elementos) observador.observe(el);
  }

  // Avisa cada vez que el elemento entra o sale de pantalla (para pausar animaciones que no se ven)
  function alCambiarVisibilidad(elemento, umbral, avisar) {
    new IntersectionObserver((e) => avisar(e[0].isIntersecting), { threshold: umbral }).observe(elemento);
  }

  // Avisa true mientras el cursor o el foco del teclado están dentro de `zona` (para pausar carruseles)
  function alInteractuar(zona, avisar) {
    zona.addEventListener('pointerenter', () => avisar(true));
    zona.addEventListener('pointerleave', () => avisar(false));
    zona.addEventListener('focusin', () => avisar(true));
    zona.addEventListener('focusout', () => avisar(false));
  }

  // Bucle de animación: llama a `cuadro(dt)` en cada cuadro con los ms transcurridos.
  // dt se limita a 64 ms para que, al volver de otra pestaña, nada dé un salto.
  function cicloAnimacion(cuadro) {
    let ultimo = performance.now();
    function paso(ahora) {
      const dt = Math.min(64, ahora - ultimo);
      ultimo = ahora;
      cuadro(dt);
      requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }

  // Quita una imagen opcional si su archivo no existe (p. ej. el tiburón mientras no haya foto)
  function quitarSiFalta(img) {
    if (img.complete && img.naturalWidth === 0) img.remove();
    else img.addEventListener('error', () => img.remove(), { once: true });
  }

  window.SIERVA.util = {
    $,
    crear,
    movimientoReducido,
    local,
    sesion,
    CLAVES,
    formatoPrecio,
    precioTexto,
    normalizar,
    modulo,
    repetir,
    enlaceWhatsApp,
    alAparecer,
    alCambiarVisibilidad,
    alInteractuar,
    cicloAnimacion,
    quitarSiFalta,
  };
})();
