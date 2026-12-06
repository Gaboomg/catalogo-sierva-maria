/* ════════════════════════════════════════════════════════════════
   datos.js · ÚNICO archivo que el equipo edita
   ────────────────────────────────────────────────────────────────
   · CONTACTO: número de WhatsApp, Instagram, dirección y nota de envíos.
   · PIEZAS: el catálogo. Hoy son 12 piezas de MUESTRA (inventadas, solo para ver la estructura).
     Cuando Maria mande fotos y precios, se reemplaza el arreglo completo por las piezas reales (40-50).
   · Las categorías y tallas de los filtros se generan solas a partir de estas piezas.

   BACKEND: cuando exista la API, este arreglo deja de usarse y las piezas llegan
   desde el servidor (ver obtenerPiezas() en js/catalogo.js). Cada pieza debe
   conservar exactamente estos campos.

   Campos de cada pieza:
     id          texto único, sin espacios (ej. "vestido-lunares-70")
     nombre      nombre de la pieza (se muestra en letra gótica)
     categoria   Vestidos · Blusas · Faldas · Abrigos · Accesorios (o las que se agreguen)
     precio      número en pesos MXN, sin signo ni comas (ej. 890)
     talla       XS · S · M · L · XL · Unitalla
     descripcion texto corto: tela, época, estado, medidas
     imagen      ruta de la foto (ej. "assets/piezas/vestido-lunares.jpg") o null si aún no hay foto
     disponible  true = se puede pedir · false = ya se vendió (se marca "Vendida")
     destacada   true = sale en el desfile, en "Piezas destacadas" y en el filtro "Solo destacadas"
     llegada     (opcional) fecha en que llegó la pieza, 'AAAA-MM-DD'. Sirve para el orden "Más recientes".
                 Si una pieza no la tiene, cuenta su lugar en la lista: más arriba = más reciente.
   ════════════════════════════════════════════════════════════════ */

window.SIERVA = window.SIERVA || {};

/* ───────── Contacto ───────── */
window.SIERVA.CONTACTO = {
  whatsapp: '524611788418',          // con lada de México (52), sin espacios ni signos: se usa en wa.me
  whatsappVisible: '461 178 8418',   // como se muestra en la página
  instagram: 'sier.vamaria',
  direccion: 'Guadalupe 101, Celaya, Gto.',
  envios: 'Envíos a toda la República.', // [editar] agregar costo y tiempos cuando estén definidos
};

/* ───────── Piezas (MUESTRA — reemplazar por las reales) ───────── */
window.SIERVA.PIEZAS = [
  {
    id: 'vestido-lunares-70',
    nombre: 'Vestido de lunares',
    categoria: 'Vestidos',
    precio: 890,
    talla: 'M',
    descripcion: 'MUESTRA · Vestido midi de los años setenta, lunares sobre fondo negro, cuello camisero. Muy buen estado.',
    imagen: null,
    disponible: true,
    destacada: true,
    llegada: '2026-11-24',
  },
  {
    id: 'vestido-terciopelo-verde',
    nombre: 'Vestido de terciopelo',
    categoria: 'Vestidos',
    precio: 1150,
    talla: 'S',
    descripcion: 'MUESTRA · Terciopelo verde botella, manga larga y espalda con botones forrados.',
    imagen: null,
    disponible: true,
    destacada: true,
    llegada: '2026-11-24',
  },
  {
    id: 'vestido-camisero-floral',
    nombre: 'Vestido camisero floral',
    categoria: 'Vestidos',
    precio: 780,
    talla: 'L',
    descripcion: 'MUESTRA · Algodón estampado con flores pequeñas y cinturón de la misma tela.',
    imagen: null,
    disponible: false, // ← ejemplo de pieza VENDIDA
    destacada: false,
    llegada: '2026-11-10',
  },
  {
    id: 'blusa-seda-marfil',
    nombre: 'Blusa de seda',
    categoria: 'Blusas',
    precio: 520,
    talla: 'M',
    descripcion: 'MUESTRA · Seda color marfil con caída suave y botones de concha.',
    imagen: null,
    disponible: true,
    destacada: false,
    llegada: '2026-11-20',
  },
  {
    id: 'blusa-bordada',
    nombre: 'Blusa bordada',
    categoria: 'Blusas',
    precio: 450,
    talla: 'S',
    descripcion: 'MUESTRA · Manta con bordado a mano en el cuello y los puños.',
    imagen: null,
    disponible: true,
    destacada: true,
    llegada: '2026-11-22',
  },
  {
    id: 'blusa-mono-carmin',
    nombre: 'Blusa con moño',
    categoria: 'Blusas',
    precio: 480,
    talla: 'XS',
    descripcion: 'MUESTRA · Crepé color carmín con moño al cuello.',
    imagen: null,
    disponible: true,
    destacada: false,
    llegada: '2026-11-18',
  },
  {
    id: 'falda-plisada-lana',
    nombre: 'Falda plisada',
    categoria: 'Faldas',
    precio: 620,
    talla: 'M',
    descripcion: 'MUESTRA · Lana a cuadros, plisado completo, largo a media pierna.',
    imagen: null,
    disponible: true,
    destacada: false,
    llegada: '2026-11-15',
  },
  {
    id: 'falda-lapiz-tweed',
    nombre: 'Falda de tweed',
    categoria: 'Faldas',
    precio: 690,
    talla: 'S',
    descripcion: 'MUESTRA · Corte lápiz en tweed tostado, forrada.',
    imagen: null,
    disponible: true,
    destacada: false,
    llegada: '2026-11-12',
  },
  {
    id: 'abrigo-pano-camel',
    nombre: 'Abrigo de paño',
    categoria: 'Abrigos',
    precio: 1450,
    talla: 'L',
    descripcion: 'MUESTRA · Paño de lana color camel, doble botonadura y forro de satín.',
    imagen: null,
    disponible: true,
    destacada: true,
    llegada: '2026-11-25',
  },
  {
    id: 'saco-oversize-60',
    nombre: 'Saco oversize',
    categoria: 'Abrigos',
    precio: 1280,
    talla: 'M',
    descripcion: 'MUESTRA · Saco amplio de los años sesenta, hombros marcados y bolsillos de parche.',
    imagen: null,
    disponible: true,
    destacada: false,
    llegada: '2026-11-21',
  },
  {
    id: 'bolso-piel-broche',
    nombre: 'Bolso de piel',
    categoria: 'Accesorios',
    precio: 650,
    talla: 'Unitalla',
    descripcion: 'MUESTRA · Piel color tabaco con broche dorado y asa corta.',
    imagen: null,
    disponible: true,
    destacada: false,
    llegada: '2026-11-16',
  },
  {
    id: 'mascada-seda',
    nombre: 'Mascada de seda',
    categoria: 'Accesorios',
    precio: 320,
    talla: 'Unitalla',
    descripcion: 'MUESTRA · Seda estampada con motivos florales, orillas enrolladas a mano.',
    imagen: null,
    disponible: true,
    destacada: false,
    llegada: '2026-11-08',
  },
];

/* ───────── Testimonios (sección con avatares) ─────────
   La cita de Allison es real (entrevista de los videos). Las demás son de EJEMPLO: reemplazar todo lo marcado [editar].
   foto: ruta de una foto cuadrada (assets/testimonios/…) o null → se muestran las iniciales en un óvalo. */
window.SIERVA.TESTIMONIOS = [
  {
    nombre: 'Allison',
    detalle: 'Sierva María',
    cita: 'Un lugar que te invita y te acoge.',
    foto: 'assets/testimonios/allison.jpg',
  },
  {
    nombre: '[editar] Clienta 1',
    detalle: '[editar] Celaya',
    cita: '[editar] Lo que dijo esta clienta sobre su pieza, con sus propias palabras.',
    foto: null,
  },
  {
    nombre: '[editar] Clienta 2',
    detalle: '[editar] Querétaro',
    cita: '[editar] Una segunda opinión real: cómo le llegó la pieza y qué le hizo sentir.',
    foto: null,
  },
  {
    nombre: '[editar] Clienta 3',
    detalle: '[editar] Guadalajara',
    cita: '[editar] Una tercera opinión real sobre la tienda, el trato o el envío.',
    foto: null,
  },
];
