# Página del gimnasio (armada, oculta)

Está en `/gimnasio/`: no tiene enlaces, no figura en el sitemap y lleva `noindex`. Quien tenga la dirección la puede abrir.
Se termina en la semana del 2026-12-28, con las fotos (Joaquín, 2026-12-25). La web no muestra precios.

## Falta

- Días y horarios de uso `[CONFIRMAR]`
- Equipamiento `[CONFIRMAR]`
- Si hay un profe a cargo de la sala `[CONFIRMAR]`
- Si las 2 clases de prueba gratis valen para el gimnasio `[CONFIRMAR]`

## Fotos

Horizontales, con la sala ordenada y las luces prendidas. Con el OK de quien aparezca; sin menores.

1. Vista general de la sala, desde una esquina (también sirve para la portada de la página).
2. Equipamiento en detalle.
3. Una persona entrenando.

## Para publicarla

1. Cargar las fotos en `assets/images/` (avif y webp, versión de 640 px) y completar los `[CONFIRMAR]`.
2. Quitar el `noindex` y el comentario del `<head>`; sumar el JSON-LD (Service, WebPage, BreadcrumbList y FAQPage), como en `/muay-thai-mendoza/`.
3. Sumarla a `sitemap.xml`, al menú y al pie de todas las páginas, y como tarjeta en Disciplinas de la portada.
4. En `assets/js/tracking.js`, sumar la línea «Gimnasio» a `linea()`.
5. Pedir la indexación en Search Console y Bing.
