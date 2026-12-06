/* ════════════════════════════════════════════════════════════════
   destacadas.js · Sección "Piezas destacadas" (destacada: true y disponible en datos.js)
   ────────────────────────────────────────────────────────────────
   Dos vistas del mismo carrusel; solo se anima la que corresponde al tamaño de pantalla:
   1. Túnel ("Tunnel Fold", SOLO ESCRITORIO): visto desde dentro de un túnel.
      Una banda continua de tarjetas doblada en "V" hacia un punto de fuga: entra por la
      izquierda, viaja al fondo del túnel y vuelve hacia ti por la derecha. Las tarjetas crecen
      y giran hacia el espectador al acercarse, y al salir del marco se estiran con desenfoque
      y una franja espectral (aberración cromática).
   2. Prisma ("Prism Edge", SOLO CELULAR): flujo vertical continuo de tarjetas en cápsula visto
      a través de un borde de cristal curvo: al llegar al borde cada tarjeta se difumina, se estira,
      se divide en una franja espectral y deja una neblina pálida (canvas).
   Las tarjetas se pueden tocar para abrir el detalle. El movimiento se pausa con el cursor o el dedo
   encima, con el foco del teclado, con el detalle abierto, fuera de pantalla o con la pestaña oculta.
   Por qué JS y no CSS: cada tarjeta cambia de giro, tamaño y desenfoque según su lugar en la banda.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const S = window.SIERVA;
  const { $, modulo, repetir, movimientoReducido, alInteractuar, alCambiarVisibilidad, cicloAnimacion } = S.util;
  const { miniTarjeta } = S.componentes;
  const esCelular = window.matchMedia('(max-width: 760px)'); // mismo corte que destacadas.css
  const detalleAbierto = () => document.documentElement.classList.contains('detalle-abierto');
  const PAUSA_TRAS_TOQUE = 1400; // ms: al soltar el dedo, el flujo sigue después de un momento

  // Franjas espectrales al salir por el borde (aberración cromática)
  const FRANJA_TUNEL = ['rgba(232, 60, 110, 0.5)', 'rgba(70, 170, 255, 0.5)'];
  const FRANJA_CALIDA = 'rgba(232, 120, 60, 0.5)';
  const FRANJA_FRIA = 'rgba(70, 150, 255, 0.45)';
  const NIEBLA = '250, 246, 238'; // crema muy pálida de la neblina del prisma (canvas)

  /* ═══════════ 1 · TÚNEL ═══════════ */
  function tunel(lista) {
    const zona = $('tunel');
    const escena = $('tunel-escena');
    const tarjetas = repetir(lista, 14).map((p) => miniTarjeta(p, 'tunel__tarjeta'));
    escena.replaceChildren(...tarjetas);

    const PASO = 244; // separación entre tarjetas a lo largo de la banda (px)
    const LARGO = tarjetas.length * PASO; // largo total de la banda
    const MITAD = LARGO / 2;
    const GRADOS = 64; // ángulo de las paredes del túnel
    const GIRO = (GRADOS * Math.PI) / 180;
    const COS = Math.cos(GIRO);
    const SEN = Math.sin(GIRO);
    const FONDO = MITAD * SEN - 380; // qué tan lejos queda el punto de fuga (los bordes quedan muy cerca de ti)
    const VELOCIDAD = 40; // px por segundo a lo largo de la banda: lento

    let avance = 0;
    function dibujar() {
      tarjetas.forEach((t, i) => {
        // s: posición sobre la banda (negativo = pared izquierda, 0 = fondo del túnel, positivo = pared derecha)
        const s = modulo(i * PASO + avance, LARGO) - MITAD;
        const a = Math.abs(s);
        const x = s * COS;
        const z = -FONDO + a * SEN; // al centro: lejos · en los bordes: cerca de ti
        const giro = -Math.max(-1, Math.min(1, s / 70)) * GRADOS; // giran para quedar sobre la pared
        // salida por el borde: se estira, se desenfoca y se separa en franjas de color
        const salida = Math.max(0, (a / MITAD - 0.7) / 0.3);
        const k = salida * 16;
        const estira = 1 + salida * 0.35;
        t.style.transform = `translate(-50%, -50%) translate3d(${x}px, 0, ${z}px) rotateY(${giro}deg) scale(${estira}, 1)`;
        t.style.filter = salida > 0.02 ? `blur(${(salida * 6).toFixed(2)}px) drop-shadow(${-k}px 0 0 ${FRANJA_TUNEL[0]}) drop-shadow(${k}px 0 0 ${FRANJA_TUNEL[1]})` : 'none';
        // se desvanecen al fundirse en el punto de fuga y al salir del marco
        t.style.opacity = String(Math.min(1, a / 140) * Math.max(0, 1 - Math.max(0, salida - 0.55) * 2.2));
        t.style.zIndex = String(Math.round(2000 + z));
        t.tabIndex = a < MITAD * 0.6 && a > 120 ? 0 : -1;
      });
    }
    return {
      zona,
      paso(dt) {
        avance += (VELOCIDAD * dt) / 1000;
        dibujar();
      },
      dibujar,
    };
  }

  /* ═══════════ 2 · PRISMA ═══════════ */
  function prisma(lista) {
    const zona = $('prisma');
    const pista = $('prisma-pista');
    const lienzo = $('prisma-niebla');
    const tarjetas = repetir(lista, 6).map((p) => miniTarjeta(p, 'prisma__tarjeta'));
    pista.replaceChildren(...tarjetas);

    const PASO = 300; // separación vertical entre cápsulas
    const LARGO = tarjetas.length * PASO;
    const MITAD = LARGO / 2;
    const VELOCIDAD = 30; // px por segundo, hacia arriba
    let avance = 0;
    const anterior = new Array(tarjetas.length).fill(0);

    // Neblina pálida (canvas ligero)
    const ctx = lienzo.getContext('2d');
    const nubes = [];
    let w = 0;
    let h = 0;
    function ajustar() {
      const r = lienzo.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      lienzo.width = Math.round(w * dpr);
      lienzo.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function niebla(arriba) {
      for (let j = 0; j < 6; j++) {
        nubes.push({
          x: w * (0.25 + Math.random() * 0.5),
          y: arriba ? 30 + Math.random() * 30 : h - 30 - Math.random() * 30,
          r: 50 + Math.random() * 60,
          vida: 0,
          dur: 1500 + Math.random() * 800,
          dy: (arriba ? -1 : 1) * (8 + Math.random() * 10),
        });
      }
    }
    function dibujarNiebla(dt) {
      ctx.clearRect(0, 0, w, h);
      for (let j = nubes.length - 1; j >= 0; j--) {
        const c = nubes[j];
        c.vida += dt;
        const t = c.vida / c.dur;
        if (t >= 1) {
          nubes.splice(j, 1);
          continue;
        }
        const y = c.y + c.dy * t;
        const g = ctx.createRadialGradient(c.x, y, 0, c.x, y, c.r * (1 + t * 0.6));
        g.addColorStop(0, `rgba(${NIEBLA}, ${Math.sin(Math.PI * t) * 0.38})`);
        g.addColorStop(1, `rgba(${NIEBLA}, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
    }

    function dibujar() {
      const borde = h / 2 || 270; // distancia del centro al cristal
      tarjetas.forEach((t, i) => {
        // y: posición vertical respecto al centro de la ventana (sube con el tiempo)
        const y = modulo(i * PASO - avance, LARGO) - MITAD;
        // cruzó el borde superior → deja neblina
        if (anterior[i] > -borde * 0.85 && y <= -borde * 0.85) niebla(true);
        anterior[i] = y;
        const a = Math.abs(y);
        const k = Math.max(0, Math.min(1, (a - borde * 0.45) / (borde * 0.55))); // 0 al centro · 1 en el cristal
        const franja = k * 18;
        const calido = y < 0 ? FRANJA_CALIDA : FRANJA_FRIA;
        const frio = y < 0 ? FRANJA_FRIA : FRANJA_CALIDA;
        t.style.transform = `translate(-50%, -50%) translateY(${y}px) scale(${1 - k * 0.12}, ${1 + k * 0.4})`;
        t.style.filter = k > 0.02 ? `blur(${(k * 9).toFixed(2)}px) drop-shadow(0 ${-franja}px 0 ${calido}) drop-shadow(0 ${franja}px 0 ${frio})` : 'none';
        t.style.opacity = String(Math.max(0, 1 - Math.max(0, k - 0.35) * 1.4));
        t.style.zIndex = String(100 - Math.round(a / 10));
        t.tabIndex = k < 0.3 ? 0 : -1;
      });
    }
    ajustar();
    return {
      zona,
      paso(dt) {
        avance += (VELOCIDAD * dt) / 1000;
        dibujar();
        dibujarNiebla(dt);
      },
      dibujar,
      ajustar,
    };
  }

  /* ═══════════ Bucle compartido: solo se dibuja el que corresponde al tamaño de pantalla ═══════════ */
  function destacadas(lista) {
    const seccion = $('destacadas');
    if (!lista.length) {
      seccion.hidden = true;
      return;
    }
    const tunelVista = tunel(lista);
    const prismaVista = prisma(lista);
    let enPantalla = false;
    let pausa = false;

    for (const zona of [tunelVista.zona, prismaVista.zona]) {
      alInteractuar(zona, (activo) => (pausa = activo));
      // en celular: el dedo encima pausa; al soltar, sigue después de un momento
      zona.addEventListener('touchstart', () => (pausa = true), { passive: true });
      zona.addEventListener('touchend', () => setTimeout(() => (pausa = false), PAUSA_TRAS_TOQUE), { passive: true });
    }
    alCambiarVisibilidad(seccion, 0.05, (visible) => (enPantalla = visible));
    window.addEventListener('resize', () => prismaVista.ajustar());
    esCelular.addEventListener('change', () => prismaVista.ajustar());

    tunelVista.dibujar();
    prismaVista.dibujar();
    cicloAnimacion((dt) => {
      if (!enPantalla || document.hidden) return;
      const activa = esCelular.matches ? prismaVista : tunelVista;
      if (pausa || detalleAbierto() || movimientoReducido()) activa.dibujar();
      else activa.paso(dt);
    });
  }

  S.listo.then((piezas) => destacadas((piezas || []).filter((p) => p.destacada && p.disponible)));
})();
