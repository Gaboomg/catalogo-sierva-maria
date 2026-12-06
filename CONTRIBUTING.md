# Cómo contribuir al catálogo Sierva María

Gracias por sumar código. Estas reglas existen para que la página nunca se rompa y para que cualquiera pueda entender un cambio con solo leer el pull request.

## 1. Una rama por cambio

```bash
git checkout main
git pull
git checkout -b rama/nombre-del-cambio
```

- Usa un nombre corto que diga qué haces: `rama/filtro-por-color`, `rama/arreglo-menu-celular`.
- Una rama = un cambio. Si quieres hacer dos cosas distintas, abre dos ramas.

## 2. Nada directo a `main`

- **Nunca** hagas `git push` a `main`.
- Todo entra por **pull request** y alguien más lo revisa antes de unirlo.

## 3. Pull request con descripción

Al abrir el pull request explica:

- **Qué cambió** (qué archivos y qué se ve distinto).
- **Por qué** (qué problema resuelve o qué se pidió).
- **Cómo lo probaste** (escritorio, celular, modo oscuro, "Reducir movimiento").
- Si cambia algo visible, agrega una captura.

## 4. No romper el doble clic

La página se abre con doble clic en `index.html`, sin servidor. Para que siga así:

- **No** uses módulos ES (`import` / `export`, `<script type="module">`).
- **No** uses `fetch` para leer archivos locales.
- **No** agregues dependencias, `npm`, compiladores ni librerías externas.
- Usa scripts clásicos y agrégalos en `index.html` **en el orden correcto**: cada archivo usa lo que publicaron los anteriores en `window.SIERVA`.

## 5. `datos.js` es solo para contenido

- `js/datos.js` es el archivo que el equipo de la tienda edita para cambiar piezas, precios, contacto y testimonios.
- **No lo toques en un cambio de código.** Si tu cambio necesita un campo nuevo, explícalo en el pull request y agrégalo en un pull request aparte.
- Nunca pongas datos de piezas en otros archivos.

## 6. Reglas de código

- **Un archivo hace una cosa.** Si lo que agregas es otra cosa, va en un archivo nuevo (ver el mapa del [README](README.md)).
- **Nada repetido:** si algo se usa en dos lugares, va en `js/utilidades.js`, en `js/componentes.js` o en una variable de `css/variables.css`.
- **Colores, curvas y tamaños repetidos en variables CSS** (`css/variables.css`). Si un color nuevo debe cambiar en modo oscuro, decláralo también en el bloque `html[data-tema='oscuro']`.
- **Sin estilos ni scripts en línea** en el HTML (`style="…"`, `onclick="…"`, `<script>` sin `src`).
- **Sin `console.log`** olvidados.
- **Nombres en español, claros y consistentes.** Las clases siguen BEM: `bloque__elemento--variante`.
- **Comentarios cortos que expliquen el porqué**, no solo el qué.
- **Datos con `textContent`, nunca con `innerHTML`.**
- Los puntos marcados `BACKEND:` en `js/catalogo.js` se quedan donde están.

## 7. Probar antes de pedir revisión

Abre `index.html` con doble clic y revisa, en **escritorio y en celular** (en el navegador: F12 → modo dispositivo):

- [ ] Se pintan las 12 piezas y la vendida dice "Vendida".
- [ ] Los filtros, la búsqueda, el precio y el orden funcionan; "Limpiar" deja todo como al inicio.
- [ ] El detalle de la pieza abre y cierra (×, clic afuera y Escape).
- [ ] "Pedir por WhatsApp" abre el mensaje con nombre, talla y precio.
- [ ] La pantalla de entrada se ve (en una pestaña nueva).
- [ ] "Modo oscuro" y "Reducir movimiento" funcionan.
- [ ] No hay errores en la consola (F12 → Consola).
- [ ] En celular no hay desplazamiento hacia los lados.
