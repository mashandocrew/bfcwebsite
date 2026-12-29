/* =====================================================
   BFC — Eventos de conversión para GA4
   Mide clics a WhatsApp, Instagram, Google Maps y BFC ID en todo el sitio.
   Delegado en document: también cubre links que agrega JS (formularios).
   ===================================================== */
(function () {
  'use strict';

  function send(name, params) {
    if (typeof window.gtag !== 'function') return;
    params.page_path = location.pathname;
    params.transport_type = 'beacon';
    window.gtag('event', name, params);
  }

  /* Línea de negocio (dimensión personalizada `linea`): K1 o MMA, según el texto prellenado; Gimnasio para la sala */
  function linea(text) {
    if (/gimnasio/i.test(text)) return 'Gimnasio';
    if (/MMA|Wrestling/i.test(text)) return 'MMA';
    if (/K1|Muay/i.test(text)) return 'K1';
    return 'sin_especificar';
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.href || '';
    var label = (a.textContent || a.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 80);

    if (/wa\.me\/|api\.whatsapp\.com/.test(href)) {
      var txt = '';
      try { txt = new URL(href).searchParams.get('text') || ''; } catch (err) {}
      send('whatsapp_click', { link_text: label, linea: linea(txt) });
    } else if (/instagram\.com/.test(href)) {
      send('instagram_click', { link_url: href, link_text: label });
    } else if (/maps\.google\.|google\.com\/maps/.test(href)) {
      send('maps_click', { link_text: label });
    } else if (/socios\.bonatifightclub\.com\.ar/.test(href)) {
      /* BFC ID: destino según la ruta (/prueba = clase de prueba; el resto = acceso de socios) */
      var u = null;
      try { u = new URL(href); } catch (err) {}
      var destino = u && /^\/prueba(\/|$)/.test(u.pathname) ? 'prueba' : 'socios';
      var idioma = (u && u.searchParams.get('lang')) || document.documentElement.lang || 'es';
      send('bfcid_click', { destino: destino, link_text: label, idioma: idioma.slice(0, 2) });
    }
  }, true);

  /* El formulario de contacto abre WhatsApp con window.open (no es un clic en <a>) */
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || f.id !== 'contactForm') return;
    var name = f.elements.name && f.elements.name.value.trim();
    var age  = f.elements.age && f.elements.age.value.trim();
    if (!name || !age) return; /* main.js no abre WhatsApp si faltan datos */
    var mod = f.elements.modality && f.elements.modality.value;
    send('whatsapp_click', { link_text: 'formulario de contacto', linea: linea(mod || '') });
  }, true);
})();
