# QR de recepción: clase de prueba

- Destino del QR: `https://bonatifightclub.com.ar/prueba/` (página `prueba/index.html`, con noindex). Redirige a `https://socios.bonatifightclub.com.ar/prueba` con `utm_source=qr&utm_medium=recepcion&utm_campaign=bfcid` y manda el evento GA4 `qr_recepcion`.
- Si BFC ID cambia de ruta, se corrige `prueba/index.html`: el QR impreso no cambia.
- Archivos:
  - `qr-prueba-recepcion.svg`: QR en vector, negro sobre blanco, margen de 4 módulos, corrección de errores Q.
  - `qr-prueba-recepcion.png`: el mismo en 1968 px.
  - `cartel-qr-prueba-a5.pdf` / `.png`: cartel A5 para imprimir.
  - `cartel-qr-prueba-a5.html`: fuente del cartel (se exporta a PDF con Chromium, tamaño 148 × 210 mm).
- Generado el 2026-12-05 con segno. Lectura comprobada por software en PNG y PDF; falta probarlo impreso con un iPhone y un Android.

## Versión A4 (cartel de la recepción)

- `cartel-qr-prueba-a4.html`: fuente del cartel A4 (210 × 297 mm). Mismos textos, colores y jerarquía que el A5. El QR es el mismo SVG del A5 (no se regeneró): mide 125 mm de lado, con el margen de 4 módulos incluido.
- `cartel-qr-prueba-a4.pdf`: exportado con Chromium (Playwright), tamaño A4, una página. Es el archivo para imprimir.
- `cartel-qr-prueba-a4.png`: captura con deviceScaleFactor 2 (1588 × 2246 px). Sirve para ver el diseño; para imprimir, usar el PDF.
- Lectura comprobada con OpenCV: el PNG y el PDF rasterizado a 300 dpi leen `https://bonatifightclub.com.ar/prueba/` exacto, también reducidos al 25 %.
- Exportar de nuevo: abrir el HTML en Chromium con tamaño de página A4 y márgenes en 0 (o con `prefer_css_page_size`).
- Márgenes: los textos quedan a 18 mm de los bordes laterales. La franja roja de arriba va hasta el borde: si la impresora no imprime hasta el borde, se ve una línea blanca arriba.
- Falta probarlo impreso con un iPhone y un Android, a distancia de mostrador.

## Variantes A4 con escudo (sin sangrado)

Tres PDF en A4 sin sangrado, con el escudo de BFC (`bfc-escudo-hd-transparente.png`). Mismos textos y mismo QR que la versión A4 de arriba. El escudo tiene tamaños distintos entre sí y distintos al cartel de reseñas (que lleva el escudo a unos 65 mm de alto en A4).

| Archivo | Colores | Escudo |
|---|---|---|
| `cartel-qr-prueba-a4-v1-escudo-chico.pdf` | Hueso, dorado, rojo y negro | Chico, 22 mm de alto, arriba del título |
| `cartel-qr-prueba-a4-v2-escudo-rojo.pdf` | Fondo rojo, texto hueso, banda negra con dorado | Mediano, 34 mm de alto, arriba del título |
| `cartel-qr-prueba-a4-v3-escudo-fondo.pdf` | Fondo dorado, negro y rojo | Gigante de fondo, 232 mm de alto, al 13 % de opacidad |

- Fuentes: `cartel-qr-prueba-a4-v1-escudo-chico.html`, `…-v2-escudo-rojo.html`, `…-v3-escudo-fondo.html`.
- QR de 120 mm en las tres, con el mismo SVG del A5. Lectura comprobada en PDF rasterizado a 300 dpi, y también al 25 %: `https://bonatifightclub.com.ar/prueba/`.
- Medidas comprobadas en el navegador: el pie queda dentro de la hoja en las tres.
