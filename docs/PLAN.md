# Plan técnico: landing page de Ronald Servicios

Sitio estático de una sola página. Los productos, servicios y datos de contacto viven en un módulo JS de datos; unos módulos puros generan el HTML de las secciones (se pueden probar con `node --test`) y un script de navegador los monta en la página. Un servidor mínimo (solo biblioteca estándar) sirve los archivos para verlo en la fábrica. No se guarda nada: no hay base de datos ni formularios que envíen datos.

## Restricciones
Node.js 22, solo biblioteca estándar (sin dependencias), pruebas con `npm test` (`node --test`), package.json con `"type": "module"` y scripts `test` y `start` (`node server.js`).

## Archivos
| Ruta | Propósito |
|---|---|
| package.json | Scripts `start` y `test`, `"type": "module"`, sin dependencias |
| .env.vista | Variables de prueba para arrancar: `PORT=3000` |
| server.js | Servidor estático mínimo (node:http) que sirve `public/` |
| public/index.html | Estructura de la página: cabecera, portada y contenedores vacíos de cada sección |
| public/css/estilos.css | Variables de color, tipografía, diseño móvil primero, modo oscuro |
| public/js/datos.js | Datos de ejemplo: empresa, contacto, categorías, productos, servicios, ventajas |
| public/js/formato.js | Funciones puras: precio, enlace de WhatsApp, enlace de teléfono, identificadores |
| public/js/plantillas.js | Funciones puras que devuelven el HTML de cada sección a partir de los datos |
| public/js/iconos.js | Dibujos SVG en línea (móvil, portátil, auriculares, herramienta, escudo…) como cadenas |
| public/js/app.js | Solo navegador: pinta las secciones, menú móvil, desplazamiento suave, año del pie |
| test/formato.test.js | Pruebas de formato.js |
| test/plantillas.test.js | Pruebas de plantillas.js |
| test/datos.test.js | Pruebas de coherencia de los datos |
| test/server.test.js | Pruebas del servidor (arranca en puerto 0) |

## Piezas principales

**server.js**
- `crearServidor(raiz = 'public')` → `http.Server`: GET/HEAD de archivos estáticos con su tipo MIME (html, css, js, svg, ico); `/` sirve `index.html`; 404 con página de texto amable; rechaza rutas con `..` o fuera de la raíz (403/404); otros métodos → 405. Se exporta para las pruebas; solo escucha si se ejecuta directamente, en `process.env.PORT || 3000`.

**public/js/datos.js** (exporta objetos constantes; es el único sitio que Marcelo edita para cambiar textos)
- `empresa`: `{ nombre: 'Ronald Servicios', lema, descripcion }`.
- `contacto`: `{ whatsapp: '34600000000', telefono: '+34 600 000 000', email: 'hola@ronaldservicios.example', direccion, horario: [ 'Lun–Vie 9:00–19:00', … ], redes: [{ nombre, url }] }` (datos de ejemplo).
- `categorias`: `[{ id: 'moviles', nombre, icono }]` — móviles, ordenadores, accesorios, audio.
- `productos`: `[{ id, categoria, nombre, frase, precio (número, euros), icono, destacado (bool) }]`; uno con `destacado: true` aparece en la portada.
- `servicios`: `[{ titulo, texto, icono }]` — reparación, soporte técnico, instalación.
- `ventajas`: `[{ titulo, texto, icono }]` — garantía, atención personalizada, envíos, etc.
- Supuesto: moneda en euros con formato `es-ES`; si Marcelo usa otra moneda se cambia una constante `MONEDA` en datos.js.

**public/js/formato.js**
- `formatearPrecio(numero, moneda = 'EUR')` → `'Desde 899 €'`; sin decimales si son ,00; número inválido o ausente → `'Consultar precio'`.
- `enlaceWhatsApp(numero, mensaje)` → `https://wa.me/<solo dígitos>?text=<mensaje codificado>`; número vacío o sin dígitos → `null`.
- `enlaceTelefono(texto)` → `tel:+34600000000` (quita espacios y guiones).
- `escaparHtml(texto)` → escapa `& < > " '` (todo texto de datos pasa por aquí).
- `mensajeProducto(producto)` → `'Hola, me interesa el <nombre>. ¿Me dais más información?'`.

**public/js/plantillas.js** (cada función recibe datos y devuelve una cadena HTML; sin acceso al DOM)
- `portada(producto, empresa)` → título grande, frase, precio, botones "Ver productos" (ancla `#productos`) y "Contactar" (WhatsApp).
- `tarjetasCategorias(categorias)` → enlaces-tarjeta a `#cat-<id>`.
- `tarjetasProductos(productos, categorias, contacto)` → secciones por categoría con `id="cat-<id>"`; cada tarjeta con dibujo, nombre, frase, precio y botón "Lo quiero" que abre WhatsApp con `mensajeProducto`; categoría sin productos → texto amable "Pronto tendremos novedades aquí".
- `bloquesServicios(servicios)`, `bloquesVentajas(ventajas)` → bloques con icono, título y texto.
- `seccionContacto(contacto)` → botón grande de WhatsApp, enlaces `tel:` y `mailto:`, dirección y horario; si falta un dato, ese elemento no se muestra.
- `pie(empresa, contacto, anio)` → nombre, año, redes (enlaces con `rel="noopener"`).

**public/js/app.js**
- `iniciar()`: rellena cada contenedor con su plantilla; botón de menú con `aria-expanded` y `aria-controls` que abre/cierra el menú en móvil, se cierra al elegir un enlace o pulsar Escape; `scroll-behavior: smooth` por CSS (respetando `prefers-reduced-motion`).
- Imágenes de producto: dibujos SVG en línea de `iconos.js` sobre fondo degradado suave (sin fotos externas), con `aria-hidden` y el nombre en texto.

## Móvil y diseño
- Móvil primero (360-430 px): meta viewport, una columna; cabecera fija de 56 px con nombre y botón de menú de 44x44 que despliega la lista a pantalla completa; portada con título de 40 px, botones a todo el ancho apilados; tarjetas de categorías en rejilla de 2 columnas; productos, servicios y ventajas apilados. Texto base 17 px, nunca menos de 16; botones y enlaces de mínimo 48 px de alto con 12 px de separación; `max-width: 100%` en todo, sin anchos fijos.
- Desde 768 px: menú en línea en la cabecera, productos en 2 columnas, servicios y ventajas en 3; desde 1024 px: categorías en 4 y productos en 3, títulos de portada de 64 px; contenido centrado con `max-width: 1120px` y textos en párrafos de máx. ~65 caracteres.
- Paleta (variables CSS en `:root`, una sola vez): principal `#0066CC` (botones/enlaces), acento `#FF7A1A` (etiqueta "Nuevo" y detalles), neutros `#FFFFFF` fondo, `#F5F5F7` secciones alternas, `#1D1D1F` texto, `#6E6E73` texto secundario, `#D2D2D7` bordes. Modo oscuro con `prefers-color-scheme: dark`: fondo `#000000`/`#1C1C1E`, texto `#F5F5F7`, principal `#2997FF`. Todos los textos con contraste ≥ 4,5:1.
- Estilo minimalista elegante: fuentes del sistema (`system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`), títulos 600-700 con letra ajustada, mucho aire (espaciado en múltiplos de 8: 16/24/48/96 px entre secciones), tarjetas con radio 18 px y sombra suave, botones tipo píldora (radio 980 px) con estados `:hover`, `:active` (ligera reducción), `:focus-visible` (anillo de 3 px) y `[disabled]`. Nada depende del ratón: todo es accesible tocando y con teclado.

## Pruebas
- formato: `formatearPrecio(899)` → "Desde 899 €"; `formatearPrecio(19.5)` con decimales; `undefined`, `NaN`, negativo → "Consultar precio".
- formato: `enlaceWhatsApp('+34 600-000-000', 'Hola ¿qué tal?')` limpia el número y codifica el texto; número vacío → `null`. `enlaceTelefono` quita espacios y guiones.
- formato: `escaparHtml('<script>"&\'')` sale escapado.
- plantillas: `tarjetasProductos` crea un `id="cat-<id>"` por categoría y un enlace wa.me por producto; categoría sin productos muestra el mensaje amable; un nombre con `<b>` aparece escapado.
- plantillas: `seccionContacto` sin email no genera `mailto:`; `portada` incluye el nombre del producto y el enlace `#productos`.
- datos: ids de productos únicos, toda `categoria` de producto existe en `categorias`, hay exactamente un producto destacado, precios numéricos positivos.
- servidor: `/` devuelve 200 con `text/html`; `/css/estilos.css` con `text/css`; archivo inexistente → 404; `/../package.json` → 403 o 404; POST → 405.

## Terminado cuando
- `npm test` pasa todas las pruebas y `npm start` (con `.env.vista`) sirve la página en `http://localhost:3000`.
- La página muestra todas las secciones de la propuesta con datos de ejemplo, sin errores en la consola ni recursos de internet.
- A 360 px no hay desplazamiento horizontal, el menú móvil funciona con toque y teclado, y los botones "Lo quiero"/"Contactar" abren WhatsApp con el mensaje correcto.
- En escritorio el contenido queda centrado en columnas, y el modo oscuro se ve correcto y legible.
