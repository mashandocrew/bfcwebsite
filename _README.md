# Bonati Fight Club — Sitio Web

Sitio oficial de **Bonati Fight Club**, academia de K1, Muay Thai, MMA y Wrestling en Godoy Cruz, Mendoza, Argentina.

HTML/CSS/JS puro · Cero build · Multi-idioma ES/EN/PT. Sin tienda: se sacó en diciembre de 2026.

---

## Estructura

```
bfc-website/
├── index.html            Landing principal (ES default)
├── en/index.html         Redirect → setea idioma EN
├── pt/index.html         Redirect → setea idioma PT
├── tapa-team/index.html  Sección MMA & Wrestling
├── prueba/index.html     QR de recepción → clase de prueba en BFC ID (noindex)
└── assets/
    ├── css/  (main.css, animations.css, icons.css)
    ├── js/   (i18n.js, main.js, tracking.js, …)
    ├── images/
    │   ├── logo.svg      ← SVG del logo
    │   ├── gaston-hero.jpg, walter-gaston.jpg, …
    │   └── gallery/      ← Torneos y fotos extra
    └── videos/
        ├── video-Hero.mp4       ← Video del hero (loop de ~19 s, rotado 90°)
        ├── video-Hero-lite.mp4  ← Misma pieza en 480p para 3G / poca RAM
        └── video-Hero-poster.jpg
```

---

## Abrir en local

### Opción A — doble click
Abrí `index.html` directamente en el navegador. Lo que carga datos (galería, reseñas, horarios) anda mejor con la Opción B.

### Opción B — servidor local (recomendado)
```bash
cd bfc-website
# Node
npx http-server -p 8080
# Python
python -m http.server 8080
```
Abrí `http://localhost:8080`.

---

## Cargar contenido real

### 1. Logo definitivo
Reemplazá **`assets/images/logo.svg`** por el logo vectorizado oficial.
Para convertir el JPG a SVG:
- **Vectorizer.ai** (online, rápido, mejor calidad)
- **Inkscape** → File → Import JPG → Path → Trace Bitmap → Save as Plain SVG

### 2. Video del hero
Ya está cargado en `assets/videos/video-Hero.mp4`.
El video se **rota 90°** automáticamente via CSS (`transform: rotate(-90deg)`). Si se ve al revés, cambiá `-90deg` por `90deg` en [main.css#hero-video](assets/css/main.css).

Para regenerarlo desde el original (`_fuentes/video-Hero-original.mp4`):
```bash
./_tools/encode-hero.sh
```
Genera `video-Hero.mp4` (720×1280, ~1,4 MB) y `video-Hero-lite.mp4` (480×854, ~0,5 MB): H.264 8-bit sin audio, loop que termina en un corte de escena. Si los reemplazás, subí el `?v=` en `index.html`.
El script de `index.html` elige la variante: con ahorro de datos, 2G o movimiento reducido no descarga el video y deja solo el póster; con 3G, poca RAM o conexión lenta usa la variante lite.

### 3. Fotos
```bash
cp /ruta/foto.jpg assets/images/gaston-hero.jpg
cp /ruta/foto.jpg assets/images/walter-gaston.jpg
cp /ruta/foto.jpg assets/images/gaston-walter.jpg
cp /ruta/foto.jpg assets/images/tapa-team.jpg
# galería
cp /ruta/foto.jpg assets/images/gallery/torneo-1.jpg
```

---

## Editar traducciones

Abrí **`assets/js/i18n.js`**. Tres objetos (`es`, `en`, `pt`) con las mismas claves. Los nombres propios (Walter Bonati, Gastón Silva, títulos) **no se traducen** — van fijos en HTML/i18n.

---

## Despliegue

### Netlify (drag & drop)
1. Entrá a https://app.netlify.com/drop
2. Arrastrá la carpeta `bfc-website/` completa
3. Listo — tenés un URL tipo `https://random.netlify.app`

### GitHub Pages
```bash
cd bfc-website
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<USUARIO>/bfc-website.git
git push -u origin main
```
En GitHub → Settings → Pages → Branch: `main` / Folder: `/` → Save.

### Vercel
```bash
npx vercel
```

---

## Caché de Cloudflare (assets/)

Desde el 2026-12-06 hay una Cache Rule en Cloudflare: todo lo que está bajo `/assets/` se guarda **1 año** en Cloudflare y en el navegador. El HTML no entra (sigue con 10 minutos).

- Si cambiás un CSS o JS, subí el `?v=` donde se incluye (como hasta ahora).
- Si cambiás una imagen o un video, usá **un nombre de archivo nuevo** o agregá `?v=` en el HTML. Si reemplazás el archivo con el mismo nombre, la gente puede seguir viendo el viejo hasta un año: en ese caso hay que hacer *Purge* de esa URL en Cloudflare (Caching → Configuration → Custom Purge).

## Contactos operativos

- **WhatsApp** (Walter, único número de contacto): +54 9 261 571-0531
- **Instagram**: [@bonati_fightclub](https://instagram.com/bonati_fightclub)
- **Dirección**: Balcarce 230, Godoy Cruz, Mendoza, Argentina

---

## Checklist antes de publicar

- [ ] Reemplazar `logo.svg` por el logo oficial vectorizado
- [ ] Verificar rotación del video hero (si se ve invertido, cambiar `-90deg` → `90deg`)
- [ ] Verificar URLs de Instagram de Walter y Tonga
- [ ] Revisar dirección exacta en el mapa de Google (Balcarce 230)
- [ ] Probar desde mobile: navbar, idioma, video hero, WhatsApp links

#SiempreBFC
