# Catálogo Sierva María

Catálogo en línea de **Sierva María**, bazar boutique vintage en Celaya, Gto. Muestra cada pieza con su precio fijo, su talla y su historia, y el pedido se hace por WhatsApp con el mensaje ya escrito.

Es **solo el frontend**: HTML, CSS y JavaScript puros, sin instalaciones, sin compilar y sin servidor. Este repositorio es para el equipo que lo mantiene y para quien quiera sumar código a la página.

## Cómo clonarlo

```bash
git clone https://github.com/TU-USUARIO/catalogo-sierva-maria.git
cd catalogo-sierva-maria
```

> Cambia `TU-USUARIO` por la cuenta de GitHub donde vive el repositorio.

## Cómo abrirlo

Doble clic en `index.html`. Listo: no necesita servidor ni instalaciones.

- Las tipografías (Pirata One y Cinzel) se cargan de Google Fonts: sin internet se ven las de respaldo.
- La pantalla de entrada sale **una vez por pestaña**. Para volver a verla, cierra la pestaña y abre la página de nuevo.
- Todo funciona con `file://` porque no hay módulos ES ni `fetch` de archivos locales. **No los agregues** (ver [CONTRIBUTING.md](CONTRIBUTING.md)).

## Mapa de carpetas

```
catalogo-web/
├─ index.html        Estructura de todas las secciones, sin estilos ni scripts en línea.
├─ css/              Estilos, un archivo por tema (se cargan en este orden).
├─ js/               Comportamiento, un archivo por tarea (scripts clásicos, en orden).
├─ assets/           Imágenes, separadas por tipo.
├─ README.md · CONTRIBUTING.md · LICENSE · .gitignore
```

### `index.html`
- La estructura de la página: encabezado, hero, desfile, destacadas, catálogo, cómo funciona, curaduría, nosotros, testimonios, pie y el diálogo de detalle.
- Al final carga los scripts en el orden correcto; cada bloque tiene un comentario que dice qué archivo lo controla.

### `css/`
| Archivo | Qué hace |
|---|---|
| `variables.css` | Las dos paletas (claro y oscuro), tipografías, radios, sombras, curvas de movimiento.<br>Todo valor que se repite vive aquí: se cambia en un solo lugar. |
| `base.css` | Reinicio del navegador, textos, títulos, precio y botones en píldora.<br>Lo que comparten todas las secciones. |
| `layout.css` | Encabezado, hero, cajas de sección de vidrio, pasos, nosotros y pie.<br>Incluye el menú plegable del celular. |
| `decoracion.css` | Trazos dorados que se dibujan línea por línea, carteles de curaduría y adornos de las orillas.<br>Regla: la decoración nunca tapa contenido. |
| `filtros.css` | Panel de filtros: casillas que se tachan, búsqueda, precio y el control de orden de cristal.<br>En celular se pliega detrás del botón "Filtros". |
| `tarjetas.css` | Cuadrícula y tarjetas en arco, etiquetas "Única"/"Vendida" y el botón Guardar.<br>También el marco dorado de las piezas sin foto. |
| `dialogo.css` | Detalle de la pieza que crece desde la tarjeta ("Morph Dialog").<br>En celular se apila: foto arriba, datos abajo. |
| `destacadas.css` | Mini tarjetas, desfile, túnel 3D (escritorio) y prisma (celular).<br>El corte entre túnel y prisma es 760 px. |
| `testimonios.css` | Cita que cambia, riel de avatares y anillo de tiempo.<br>El avatar activo se ensancha con el nombre. |
| `efectos.css` | Apariciones al hacer scroll, títulos que se escriben con tinta, ornamentos y brillo del logo.<br>Con "Reducir movimiento" todo queda visible y quieto. |
| `entrada.css` | Pantalla de entrada: monograma y "Sierva María" escrito en dorado.<br>Solo una vez por visita. |
| `tema.css` | Fondo con degradados en movimiento, interruptor claro/oscuro y ajustes del modo oscuro.<br>Va al final para que el modo oscuro gane. |

### `js/`
| Archivo | Qué hace |
|---|---|
| `utilidades.js` | Herramientas que usan todos: `$`, `crear`, precio, WhatsApp, almacenamiento seguro, observadores.<br>Se carga en el `<head>` y no toca la página. |
| `arranque.js` | Antes de pintar, aplica el tema guardado, "Reducir movimiento" y si sale la entrada.<br>Evita parpadeos. |
| **`datos.js`** | **Piezas, contacto y testimonios.**<br>**El único archivo que el equipo edita para cambiar el contenido.** |
| `catalogo.js` | Capa de datos: carga las piezas, guarda favoritos y registra pedidos.<br>Aquí están los 3 puntos `BACKEND:` para conectar una API. |
| `componentes.js` | Piezas de interfaz repetidas: foto o marco, botón de WhatsApp, botón Guardar, mini tarjeta.<br>Una pieza se ve igual en todas las secciones. |
| `filtros.js` | Arma las casillas a partir de las piezas, filtra y ordena.<br>Publica `SIERVA.filtros.resultado()`. |
| `tarjetas.js` | Pinta la cuadrícula y el contador cada vez que cambia un filtro.<br>Al tocar una tarjeta abre el detalle. |
| `dialogo.js` | Detalle de pieza con animación FLIP: la foto sale de la tarjeta.<br>Se cierra con ×, clic afuera o Escape. |
| `desfile.js` | Banda continua de destacadas bajo el hero.<br>Calcula la duración para que la velocidad sea igual en cualquier pantalla. |
| `destacadas.js` | Túnel 3D (escritorio) y prisma (celular), cuadro por cuadro.<br>Se pausa con el cursor, el dedo, el detalle abierto o fuera de pantalla. |
| `testimonios.js` | Cambia de testimonio solo o al tocar un avatar.<br>El anillo marca el tiempo y se pausa con el cursor encima. |
| `logo.js` | Arma el monograma con brillo del encabezado y del hero.<br>Una sola definición con dos variantes. |
| `efectos.js` | Apariciones, tinta de los títulos, ornamentos vivos e imágenes opcionales.<br>Todo se dispara una sola vez al entrar en pantalla. |
| `trazos.js` | Dibuja los marcos y adornos dorados en SVG, línea por línea.<br>Las flores van solo en el pie. |
| `entrada.js` | Pantalla de entrada: espera las fuentes, anima y se va.<br>Un clic o una tecla la saltan. |
| `navegacion.js` | Menú hamburguesa y sombra del encabezado al bajar. |
| `contacto.js` | Llena WhatsApp, Instagram, dirección y envíos desde `datos.js`.<br>También el año del ©. |
| `preferencias.js` | Botones "Modo oscuro" y "Reducir movimiento".<br>Guarda la elección en el navegador. |

### `assets/`
| Carpeta | Qué hay |
|---|---|
| `marca/` | `sm-monograma.png`: logo oficial sin fondo.<br>`orca-nexo.svg`: original de la orca de NEXO; la página usa una copia en `index.html`. |
| `deco/` | `trazo-voluta.svg`: adorno de las piezas sin foto.<br>`gato.png` y `luna-gato.png`: adornos de "Nosotros". |
| `testimonios/` | Fotos cuadradas de quienes dan testimonio (`allison.jpg`). |
| `piezas/` | Aquí van las fotos reales de las piezas (ver `assets/piezas/LEEME.md`). |

## Cómo agregar o cambiar una pieza

Solo se edita **`js/datos.js`**. Las casillas de categoría y talla, el rango de precio, el desfile y las destacadas se actualizan solos.

1. Guarda la foto en `assets/piezas/` (vertical 4:5, ~1200 px de alto).
2. Agrega un objeto al arreglo `PIEZAS` (o cambia uno existente):

```js
{
  id: 'chamarra-cuadros-90',        // único, sin espacios
  nombre: 'Chamarra de cuadros',
  categoria: 'Abrigos',             // si es nueva, su casilla aparece sola
  precio: 980,                      // número en MXN, sin $ ni comas
  talla: 'M',                       // XS · S · M · L · XL · Unitalla
  descripcion: 'Lana a cuadros, años noventa, forro completo.',
  imagen: 'assets/piezas/chamarra-cuadros-90.jpg', // o null si aún no hay foto
  disponible: true,                 // false = "Vendida", ya no se puede pedir
  destacada: false,                 // true = sale en el desfile y en "Destacadas"
  llegada: '2026-12-06',            // opcional: ordena "Más recientes"
},
```

3. Abre `index.html` y revisa que la pieza salga bien en escritorio y en celular.

Para marcar una pieza como vendida basta con cambiar `disponible: true` por `disponible: false`.

## Cómo contribuir

1. Crea una rama por cambio: `git checkout -b rama/nombre-del-cambio`.
2. Haz tu cambio y pruébalo en escritorio y en celular (doble clic en `index.html`).
3. Sube tu rama: `git push -u origin rama/nombre-del-cambio`.
4. Abre un **pull request** en GitHub y describe **qué cambió y por qué**.
5. **Nunca hagas push directo a `main`.**

Las reglas completas están en [CONTRIBUTING.md](CONTRIBUTING.md).

## Conectar un backend

Busca `BACKEND:` en `js/catalogo.js`. Hay tres puntos y en cada uno hay un ejemplo de código:

1. **`obtenerPiezas()`**: hoy devuelve el arreglo de `datos.js`; con API sería un `fetch('/api/piezas')` que regrese **los mismos campos**.
2. **`registrarPedido(pieza)`**: se llama justo antes de abrir WhatsApp; sirve para estadísticas o apartar la pieza, sin bloquear el pedido.
3. **`sincronizarFavoritos()`**: hoy guarda los favoritos en el navegador; con cuentas de clienta, aquí se envían al servidor.

## Licencia

El **código** está bajo licencia [MIT](LICENSE).

La **marca Sierva María** y las **imágenes** (monograma, fotos, adornos) **no** están cubiertas por la licencia MIT. Pertenecen a sus dueños y no se reutilizan fuera de este proyecto.
