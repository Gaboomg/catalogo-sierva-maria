/* ════════════════════════════════════════════════════════════════
   logo.js · Monograma SM con brillo ("Glow") en el encabezado y en el hero
   Antes el SVG estaba copiado dos veces en index.html con mínimas diferencias;
   ahora se arma aquí una sola vez y cada <svg data-logo="…"> elige su variante.
   Capas (de abajo hacia arriba):
     1. resplandor desenfocado que respira
     2. el monograma oficial (assets/marca/sm-monograma.png, sin fondo)
     3. tinte de color que gira y una luz dura que lo recorre, recortados a la forma del logo
   Las animaciones son SVG nativas (SMIL): funcionan abriendo el archivo con doble clic.
   Los colores de la luz y del tinte vienen de variables.css (clases de efectos.css).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const LOGO = 'assets/marca/sm-monograma.png';
  const ANCHO = 521;
  const ALTO = 439;

  // El encabezado es discreto (más lento y suave); el hero, protagonista
  const VARIANTES = {
    encabezado: { giroLuz: '11s', giroTinte: '17s', desenfoque: 9, respira: '0.16;0.3;0.16', ritmo: '11s', luz: 0.75 },
    hero: { giroLuz: '7s', giroTinte: '11s', desenfoque: 16, respira: '0.22;0.46;0.22', ritmo: '7s', luz: 1 },
  };

  // [posición, clase de color, opacidad] de la luz dura: una franja blanca con bordes dorados
  const LUZ = [
    [0, 'luz-tenue', 0],
    [0.38, 'luz-dorada', 0],
    [0.47, 'luz-dorada', 0.55],
    [0.5, 'luz-blanca', 1],
    [0.53, 'luz-blanca', 0.95],
    [0.56, 'luz-dorada', 0.4],
    [0.66, 'luz-tenue', 0],
    [1, 'luz-tenue', 0],
  ];
  const TINTE = [
    [0, 'tinte-inicio', 0.55],
    [0.5, 'tinte-medio', 0],
    [1, 'tinte-fin', 0.6],
  ];

  const paradas = (lista) => lista.map(([offset, clase, opacidad]) => `<stop offset="${offset}" class="${clase}" stop-opacity="${opacidad}" />`).join('');
  const imagen = (extra = '') => `<image href="${LOGO}" width="${ANCHO}" height="${ALTO}" ${extra}/>`;
  const giro = (desde, hasta, dur) => `<animateTransform attributeName="gradientTransform" type="rotate" values="${desde} 0.5 0.5;${hasta} 0.5 0.5" dur="${dur}" repeatCount="indefinite" />`;

  // Cada logo necesita ids propios: dos SVG en la misma página no pueden compartirlos
  function contenido(id, v) {
    return `
      <defs>
        <mask id="logo-mascara-${id}" mask-type="alpha">${imagen()}</mask>
        <linearGradient id="logo-luz-${id}" x1="0" y1="0.5" x2="1" y2="0.5">${paradas(LUZ)}${giro(0, 360, v.giroLuz)}</linearGradient>
        <linearGradient id="logo-tinte-${id}" x1="0" y1="0" x2="1" y2="1">${paradas(TINTE)}${giro(360, 0, v.giroTinte)}</linearGradient>
        <filter id="logo-resplandor-${id}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${v.desenfoque}" /></filter>
      </defs>
      <image href="${LOGO}" width="${ANCHO}" height="${ALTO}" filter="url(#logo-resplandor-${id})" opacity="0.3">
        <animate attributeName="opacity" values="${v.respira}" dur="${v.ritmo}" repeatCount="indefinite" />
      </image>
      ${imagen()}
      <g mask="url(#logo-mascara-${id})">
        <rect class="logo-glow__tinte" width="${ANCHO}" height="${ALTO}" fill="url(#logo-tinte-${id})" />
        <rect class="logo-glow__luz" width="${ANCHO}" height="${ALTO}" fill="url(#logo-luz-${id})" opacity="${v.luz}" />
      </g>`;
  }

  for (const svg of document.querySelectorAll('svg[data-logo]')) {
    const id = svg.dataset.logo;
    if (VARIANTES[id]) svg.innerHTML = contenido(id, VARIANTES[id]);
  }
})();
