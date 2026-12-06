/* ════════════════════════════════════════════════════════════════
   efectos.js · Apariciones al hacer scroll, títulos con tinta y ornamentos vivos
   ────────────────────────────────────────────────────────────────
   · .tinta    → los títulos se escriben al entrar en pantalla (una sola vez) y luego quedan quietos.
   · .revelar  → textos y bloques aparecen con un fundido hacia arriba (una sola vez), escalonados.
   · .ornamento→ aparecen con un leve crecimiento; luego respiran y tienen un destello dorado lento,
                 con tiempos distintos para cada uno; se pausan fuera de pantalla.
   · [data-opcional] → imágenes que pueden no existir todavía (tiburón): se quitan si faltan.
   Los estilos están en css/efectos.css. Publica window.SIERVA.efectos.prepararTinta (lo usa trazos.js).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const S = window.SIERVA;
  const { movimientoReducido, alAparecer, quitarSiFalta } = S.util;
  const reducido = movimientoReducido();

  const ESCALON = 140; // ms entre bloques hermanos que aparecen uno tras otro

  // Al terminar la tinta se quita la máscara: la letra queda quieta y nítida (efectos.css)
  function prepararTinta(titulo) {
    titulo.classList.add('tinta');
    titulo.addEventListener('animationend', (e) => {
      if (e.animationName === 'tinta') titulo.classList.add('tinta-lista');
    });
  }

  // 0 · Imágenes opcionales
  for (const img of document.querySelectorAll('img[data-opcional]')) quitarSiFalta(img);

  // 1 · Títulos que se escriben con tinta
  const TITULOS = '.hero__titulo, .seccion__subtitulo, .paso .titulo, .cartel .titulo, .pie__marca .titulo';
  for (const t of document.querySelectorAll(TITULOS)) prepararTinta(t);

  // 2 · Hero: frase y botones aparecen después del título
  const frase = document.querySelector('.hero__frase');
  const botones = document.querySelector('.hero__botones');
  if (frase) frase.classList.add('revelar'), frase.style.setProperty('--retraso', '900ms');
  if (botones) botones.classList.add('revelar'), botones.style.setProperty('--retraso', '1200ms');

  // Escalonado: los .revelar hermanos aparecen uno tras otro
  for (const el of document.querySelectorAll('.revelar')) {
    if (el.style.getPropertyValue('--retraso')) continue;
    const hermanos = [...el.parentElement.children].filter((c) => c.classList.contains('revelar'));
    const i = hermanos.indexOf(el);
    if (i > 0) el.style.setProperty('--retraso', `${i * ESCALON}ms`);
  }

  // 3 · Ornamentos: cada uno con su propio ritmo de destello (9–13 s) para que no brillen a la vez
  const ornamentos = document.querySelectorAll('.ornamento');
  for (const o of ornamentos) {
    o.style.setProperty('--brillo-dur', `${(9 + Math.random() * 4).toFixed(1)}s`);
    o.style.setProperty('--brillo-retraso', `${(-Math.random() * 10).toFixed(1)}s`);
  }

  S.efectos = { prepararTinta };

  if (reducido || !('IntersectionObserver' in window)) {
    for (const el of document.querySelectorAll('.revelar, .tinta, .ornamento')) el.classList.add('visible', 'en-pantalla', 'tinta-lista');
    return;
  }

  // Aparición única de textos y títulos
  alAparecer(document.querySelectorAll('.revelar, .tinta'), (el) => el.classList.add('visible'), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  // Ornamentos: aparecen una vez y sus animaciones solo corren mientras están en pantalla
  const vivos = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        e.target.classList.toggle('en-pantalla', e.isIntersecting);
        if (e.isIntersecting) e.target.classList.add('visible');
      }
    },
    { threshold: 0.04 },
  );
  for (const o of ornamentos) vivos.observe(o);
})();
