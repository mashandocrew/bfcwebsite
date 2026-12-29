# Página del gimnasio (armada, oculta)

Está en `/gimnasio/`: no tiene enlaces, no figura en el sitemap y lleva `noindex`. Quien tenga la dirección la puede abrir.
Se termina en la semana del 2026-12-28, con las fotos (Joaquín, 2026-12-25). La web no muestra precios.

## Datos confirmados (Joaquín, 2026-12-29)

- Horario: 8:30 hasta el cierre. Lunes, martes y jueves, 23:00; miércoles y viernes, 22:00.
- Uso libre: los días que se quiera, una vez por día, solo o combinado con disciplinas.
- Las 2 clases de prueba gratis valen también para el gimnasio. Edad mínima: 12 años.
- Equipamiento: rack de pesas, press de banca, mancuernas, polea, máquina de cuádriceps, máquina de remo, pelotas medicinales, patio para pasadas (no sale en las fotos) y las máquinas que se vean en el material.

## Falta

- Fotos y videos: elegir el video de la portada (gigante, bien comprimido) y las fotos de la sala.

## Fotos

Horizontales, con la sala ordenada y las luces prendidas. Con el OK de quien aparezca; sin menores.

1. Vista general de la sala, desde una esquina (también sirve para la portada de la página).
2. Equipamiento en detalle.
3. Una persona entrenando.

## Para publicarla

1. Cargar las fotos en `assets/images/` (avif y webp, versión de 640 px).
2. Quitar el `noindex` y el comentario del `<head>`. El JSON-LD ya está; sumar VideoObject si el video es contenido y no solo fondo.
3. Sumarla a `sitemap.xml`, al menú y al pie de todas las páginas, y como tarjeta en Disciplinas de la portada.
4. Pedir la indexación en Search Console y Bing.
