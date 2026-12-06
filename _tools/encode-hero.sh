#!/usr/bin/env bash
# Regenera los videos del hero a partir del original (_fuentes/video-Hero-original.mp4).
# Loop de 565 cuadros (18,83 s): termina justo en un corte de escena, así que el salto
# al reiniciar no se nota. Sin audio, H.264 8-bit (decodificación por hardware en
# prácticamente cualquier equipo), faststart para que arranque sin bajar todo el archivo.
#   video-Hero.mp4       720x1280  CRF 22  (~1,4 MB)  → por defecto
#   video-Hero-lite.mp4  480x854   CRF 28  (~0,5 MB)  → 3G, poca RAM o conexión lenta
# Además, AV1 (.av1.mp4, ~0,7 / 0,3 MB) y VP9 (.webm, ~1,1 / 0,4 MB) de cada uno. El script
# del hero en index.html elige AV1 si el equipo lo decodifica, si no VP9 y si no H.264.
# Requiere ffmpeg con libx264, libsvtav1 y libvpx-vp9. Si cambiás los archivos, subí el ?v= en index.html.
set -euo pipefail
cd "$(dirname "$0")/.."

SRC="_fuentes/video-Hero-original.mp4"
OUT="assets/videos"
FRAMES=565

ENC=(-an -c:v libx264 -profile:v high -level 3.1 -preset veryslow -g 90 -keyint_min 30
     -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709
     -movflags +faststart)

ffmpeg -y -i "$SRC" -frames:v "$FRAMES" "${ENC[@]}" -crf 22 "$OUT/video-Hero.mp4"
ffmpeg -y -i "$SRC" -frames:v "$FRAMES" -vf scale=480:854:flags=lanczos "${ENC[@]}" -crf 28 "$OUT/video-Hero-lite.mp4"

COL=(-an -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -g 90)
AV1=(-c:v libsvtav1 -preset 6 -movflags +faststart)
VP9=(-c:v libvpx-vp9 -b:v 0 -row-mt 1 -deadline good -cpu-used 2)
ffmpeg -y -i "$SRC" -frames:v "$FRAMES" "${COL[@]}" "${AV1[@]}" -crf 38 "$OUT/video-Hero.av1.mp4"
ffmpeg -y -i "$SRC" -frames:v "$FRAMES" -vf scale=480:854:flags=lanczos "${COL[@]}" "${AV1[@]}" -crf 44 "$OUT/video-Hero-lite.av1.mp4"
ffmpeg -y -i "$SRC" -frames:v "$FRAMES" "${COL[@]}" "${VP9[@]}" -crf 31 "$OUT/video-Hero.webm"
ffmpeg -y -i "$SRC" -frames:v "$FRAMES" -vf scale=480:854:flags=lanczos "${COL[@]}" "${VP9[@]}" -crf 37 "$OUT/video-Hero-lite.webm"

ls -lh "$OUT"/video-Hero*
