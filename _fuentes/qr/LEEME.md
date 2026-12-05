# QR de recepción: clase de prueba

- Destino del QR: `https://bonatifightclub.com.ar/prueba/` (página `prueba/index.html`, con noindex). Redirige a `https://socios.bonatifightclub.com.ar/prueba` con `utm_source=qr&utm_medium=recepcion&utm_campaign=bfcid` y manda el evento GA4 `qr_recepcion`.
- Si BFC ID cambia de ruta, se corrige `prueba/index.html`: el QR impreso no cambia.
- Archivos:
  - `qr-prueba-recepcion.svg`: QR en vector, negro sobre blanco, margen de 4 módulos, corrección de errores Q.
  - `qr-prueba-recepcion.png`: el mismo en 1968 px.
  - `cartel-qr-prueba-a5.pdf` / `.png`: cartel A5 para imprimir.
  - `cartel-qr-prueba-a5.html`: fuente del cartel (se exporta a PDF con Chromium, tamaño 148 × 210 mm).
- Generado el 2026-12-05 con segno. Lectura comprobada por software en PNG y PDF; falta probarlo impreso con un iPhone y un Android.
