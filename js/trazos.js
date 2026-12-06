/* ════════════════════════════════════════════════════════════════
   trazos.js · Marcos y ornamentos en línea fina dorada que se DIBUJAN trazo por trazo
   Dibujos ORIGINALES inspirados en referencias/decoracion-art-nouveau (no se copian las imágenes):
     01 divisores → divisor entre secciones      02 esquinas celtas → esquinas del hero
     03 esquina de línea fina → carteles          04 marco de arco → testimonios
     05 paneles verticales → marco de cada título de sección
     Lirios (flores) → SOLO en el pie.
   Al entrar una sección en pantalla: se dibuja su panel línea por línea y después aparece el título.
   Estilos y animación (stroke-dashoffset) en css/decoracion.css.
   Por qué SVG generado aquí: una sola definición por dibujo, reflejada para cada esquina o lado,
   y cada línea lleva su índice --i para dibujarse después de la anterior.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const S = window.SIERVA;
  const { movimientoReducido, alAparecer } = S.util;
  const { prepararTinta } = S.efectos;
  const NS = 'http://www.w3.org/2000/svg';

  // Cada línea: [d, espejo?] · espejo = ancho del viewBox para repetirla reflejada (simetría)
  const DIBUJOS = {
    panel: {
      vb: '0 0 400 600',
      ajuste: 'none',
      lineas: [
        ['M4 600 L4 150 C4 60 92 4 200 4 C308 4 396 60 396 150 L396 600'],
        ['M18 600 L18 158 C18 78 98 20 200 20 C302 20 382 78 382 158 L382 600'],
        ['M30 586 C48 480 22 400 40 320 C54 254 30 214 54 172', 400],
        ['M150 44 C176 30 224 30 250 44 M200 34 L200 10'],
        ['M4 600 C-14 600 -18 576 0 572 M396 600 C414 600 418 576 400 572'],
      ],
    },
    floritura: {
      vb: '0 0 600 40',
      lineas: [
        ['M300 8 L312 20 L300 32 L288 20 Z'],
        ['M240 16 L245 20 L240 24 L235 20 Z', 600],
        ['M318 20 C372 20 430 23 494 18 C536 15 566 6 578 16 C588 25 574 34 564 26 C558 21 564 15 570 18', 600],
      ],
    },
    celta: {
      vb: '0 0 200 200',
      lineas: [
        ['M196 20 L44 20 Q20 20 20 44 L20 196'],
        ['M196 32 L54 32 Q32 32 32 54 L32 196'],
        ['M58 32 C58 74 74 90 112 90 C140 90 150 72 140 60 C130 48 110 56 112 74'],
        ['M32 58 C74 58 90 74 90 112 C90 140 72 150 60 140 C48 130 56 110 74 112'],
        ['M84 84 C104 64 126 46 160 40 M84 84 C64 104 46 126 40 160'],
      ],
    },
    divisor: {
      vb: '0 0 600 60',
      lineas: [
        ['M300 17 L313 30 L300 43 L287 30 Z'],
        ['M318 30 C352 30 372 12 410 14 C448 16 462 40 498 37 C524 35 536 22 556 23', 600],
        ['M556 23 C575 24 580 41 566 43 C556 44 553 35 561 33', 600],
        ['M328 35 C364 46 398 50 432 41', 600],
      ],
    },
    fina: {
      vb: '0 0 160 320',
      ajuste: 'none',
      lineas: [
        ['M12 300 C10 220 18 140 14 60 C12 30 32 10 56 14 C80 18 80 44 62 48 C48 51 42 38 52 32'],
        ['M14 14 C60 12 110 18 150 12'],
        ['M26 290 C24 220 30 150 26 76'],
      ],
    },
    arco: {
      vb: '0 0 400 300',
      ajuste: 'none',
      lineas: [
        ['M2 300 L2 92 Q2 2 200 2 Q398 2 398 92 L398 300'],
        ['M12 292 L12 96 Q12 12 200 12 Q388 12 388 96 L388 292'],
        ['M2 300 L398 300'],
        ['M176 -6 C188 4 212 4 224 -6 M200 2 L200 -12'],
      ],
    },
    lirio: {
      vb: '0 0 160 240',
      lineas: [
        ['M14 236 C22 190 34 146 62 108'],
        ['M62 108 C52 80 56 58 74 38 C78 62 76 86 62 108'],
        ['M62 108 C44 96 26 90 12 70 C34 70 52 84 62 108'],
        ['M62 108 C82 98 100 88 118 72 C102 68 80 82 62 108'],
        ['M66 98 L84 70 M70 102 L96 82'],
        ['M24 212 C6 186 8 158 26 138 C36 166 36 190 24 212'],
        ['M14 236 C52 214 98 196 118 156'],
        ['M118 156 C110 136 116 118 130 108 C136 124 132 142 118 156'],
      ],
    },
  };

  function trazo(nombre, clases, retraso) {
    const def = DIBUJOS[nombre];
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', def.vb);
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    if (def.ajuste) svg.setAttribute('preserveAspectRatio', def.ajuste);
    svg.setAttribute('class', `trazo trazo--${nombre} ${clases || ''}`);
    if (retraso) svg.style.setProperty('--retraso', `${retraso}ms`);
    let i = 0;
    for (const [d, espejo] of def.lineas) {
      for (const reflejo of espejo ? [false, true] : [false]) {
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', d);
        p.setAttribute('pathLength', '1');
        if (reflejo) p.setAttribute('transform', `translate(${espejo} 0) scale(-1 1)`);
        p.style.setProperty('--i', String(i)); // una línea después de otra (la simétrica a la vez)
        svg.append(p);
      }
      i++;
    }
    return svg;
  }

  // Cada zona se dibuja la primera vez que entra en pantalla: sus trazos y, después, sus títulos
  const zonas = new Map(); // elemento observado → { trazos, titulos }
  const registrar = (zona, trazos, titulos = []) => zonas.set(zona, { trazos, titulos });

  // 05 · Panel vertical como marco de cada título de sección; luego el título y su floritura
  for (const cabeza of document.querySelectorAll('.seccion__cabeza')) {
    const panel = trazo('panel');
    const flor = trazo('floritura', '', 1800);
    cabeza.prepend(panel);
    const titulo = cabeza.querySelector('.seccion__titulo');
    if (titulo) {
      titulo.after(flor);
      prepararTinta(titulo);
      titulo.style.setProperty('--retraso', '1100ms'); // aparece cuando el panel ya va dibujado
    }
    const subtitulo = cabeza.querySelector('.seccion__subtitulo');
    if (subtitulo) subtitulo.style.setProperty('--retraso', '2200ms'); // y el subtítulo al final
    registrar(cabeza, [panel, flor], titulo ? [titulo] : []);
  }

  // 02 · Hero: floritura bajo el nombre + esquinas celtas, una tras otra
  const hero = document.querySelector('.hero');
  const nombre = document.querySelector('.hero__titulo');
  if (hero && nombre) {
    const flor = trazo('floritura', '', 1500);
    nombre.after(flor);
    const esquinas = ['ti', 'td', 'bi', 'bd'].map((esquina, i) => trazo('celta', esquina, 300 + i * 150));
    hero.append(...esquinas);
    registrar(hero, [flor, ...esquinas]);
  }

  // 01 · Divisores entre secciones
  for (const divisor of document.querySelectorAll('.divisor')) {
    const linea = trazo('divisor');
    divisor.append(linea);
    registrar(divisor, [linea]);
  }

  // 03 · Esquinas de línea fina en los carteles de curaduría
  for (const cartel of document.querySelectorAll('.cartel')) {
    const esquinas = [trazo('fina', 'izq'), trazo('fina', 'der', 200)];
    cartel.append(...esquinas);
    registrar(cartel, esquinas);
  }

  // 04 · Arco alrededor de los testimonios
  const caja = document.querySelector('.testimonios__caja');
  if (caja) {
    const arco = trazo('arco');
    caja.prepend(arco);
    registrar(caja, [arco]);
  }

  // Flores SOLO en el pie (lirios en trazo fino)
  const pie = document.querySelector('.pie');
  if (pie) {
    const lirios = [trazo('lirio', 'izq'), trazo('lirio', 'der', 250)];
    pie.prepend(...lirios);
    registrar(pie, lirios);
  }

  function dibujar({ trazos, titulos }) {
    for (const svg of trazos) svg.classList.add('dibujar');
    for (const t of titulos) t.classList.add('visible');
  }

  // Movimiento reducido: todo dibujado de una vez y los títulos sin máscara
  if (movimientoReducido() || !('IntersectionObserver' in window)) {
    for (const zona of zonas.values()) {
      dibujar(zona);
      for (const t of zona.titulos) t.classList.add('tinta-lista');
    }
    return;
  }
  alAparecer(zonas.keys(), (el) => dibujar(zonas.get(el)), { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
})();
