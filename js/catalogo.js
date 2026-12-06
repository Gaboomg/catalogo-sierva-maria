/* ════════════════════════════════════════════════════════════════
   catalogo.js · Capa de datos del catálogo y TODOS los puntos de conexión con el backend
   ────────────────────────────────────────────────────────────────
   Aquí no se pinta nada: solo se obtienen y se guardan datos. Así, cuando exista la API,
   este es el único archivo de código que cambia (buscar "BACKEND:"):
     1. obtenerPiezas()        → de dónde salen las piezas
     2. registrarPedido()      → avisar al servidor que alguien pidió una pieza
     3. sincronizarFavoritos() → guardar los favoritos en la cuenta de la clienta
   Publica:
     window.SIERVA.listo    → promesa con la lista de piezas (o null si no se pudo cargar)
     window.SIERVA.catalogo → registrarPedido, esFavorito, alternarFavorito
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const S = window.SIERVA;
  const { local, CLAVES } = S.util;

  /* ───────── BACKEND: 1 · Cargar piezas ─────────
     Hoy lee el arreglo local de js/datos.js.
     Cuando exista la API, reemplazar el cuerpo por algo como:
       const respuesta = await fetch('/api/piezas');
       if (!respuesta.ok) throw new Error('No se pudieron cargar las piezas');
       return await respuesta.json();   // mismo formato de campos que en datos.js
  */
  async function obtenerPiezas() {
    return S.PIEZAS;
  }

  /* ───────── BACKEND: 2 · Registrar el pedido ─────────
     Se llama justo antes de abrir WhatsApp. Hoy no hace nada.
     Con backend, por ejemplo:
       fetch('/api/pedidos', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ piezaId: pieza.id, fecha: new Date().toISOString() }),
         keepalive: true, // para que el aviso salga aunque se abra WhatsApp
       });
     No debe bloquear: el pedido real sucede en WhatsApp.
  */
  function registrarPedido(pieza) {
    void pieza; // se usará cuando exista la API
  }

  /* ───────── Favoritos ("Guardar") ─────────
     Se guardan en el navegador (localStorage, clave CLAVES.favoritos).
     BACKEND: 3 · cuando haya cuentas de clienta, sincronizar aquí, por ejemplo:
       fetch('/api/favoritos', { method: 'PUT', headers: {'Content-Type':'application/json'},
                                 body: JSON.stringify([...favoritos]) });
  */
  const favoritos = new Set(leerFavoritos());
  function leerFavoritos() {
    try {
      const lista = JSON.parse(local.leer(CLAVES.favoritos) || '[]');
      return Array.isArray(lista) ? lista : [];
    } catch (e) {
      return []; // dato dañado en el navegador: se empieza de cero
    }
  }
  function sincronizarFavoritos() {
    local.guardar(CLAVES.favoritos, JSON.stringify([...favoritos]));
  }
  const esFavorito = (id) => favoritos.has(id);
  function alternarFavorito(id) {
    if (favoritos.has(id)) favoritos.delete(id);
    else favoritos.add(id);
    sincronizarFavoritos();
  }

  S.catalogo = { registrarPedido, esFavorito, alternarFavorito };

  // Una sola carga para toda la página: tarjetas, desfile y destacadas esperan esta promesa.
  // Si falla, resuelve null (no rechaza) para que cada sección decida cómo mostrarse.
  S.listo = obtenerPiezas()
    .then((lista) => (Array.isArray(lista) ? lista : []))
    .catch(() => null);
})();
