/* =====================================================
   BFC — Aviso de días cerrados
   Muestra un cartel arriba de la página y otro junto a los horarios desde
   DIAS_ANTES días antes de cada cierre, y lo quita solo cuando pasa el día.
   Para sumar un cierre: agregar una línea en CIERRES y, en index.html, la misma
   fecha en specialOpeningHoursSpecification. Cargarla también en el Perfil de Google.
   Va justo después del <header> para que el cartel no mueva la página al cargar.
   ===================================================== */
(function () {
  'use strict';

  var DIAS_ANTES = 7;

  /* Cierres confirmados por Joaquín (2026-12-07), iguales a los del Perfil de Google. */
  var CIERRES = [
    { fecha: '2026-12-25', es: 'Navidad',   en: 'Christmas',     pt: 'Natal' },
    { fecha: '2027-01-01', es: 'Año Nuevo', en: "New Year's Day", pt: 'Ano-Novo' },
    { fecha: '2027-01-06', es: 'Reyes',     en: 'Epiphany',      pt: 'Dia de Reis' }
  ];

  var TEXTOS = {
    es: { loc: 'es-AR', antes: 'El {d} no hay clases: cerramos por {m}.',       hoy: 'Hoy, {d}, no hay clases: cerramos por {m}.' },
    en: { loc: 'en-US', antes: 'No classes on {d}: we are closed for {m}.',     hoy: 'No classes today, {d}: we are closed for {m}.' },
    pt: { loc: 'pt-BR', antes: 'Não há aulas na {d}: fechamos por {m}.',        hoy: 'Hoje, {d}, não há aulas: fechamos por {m}.' }
  };

  /* Mendoza es UTC-3 todo el año: la fecha no depende del reloj del visitante. */
  function hoyMendoza() {
    return new Date(Date.now() - 3 * 3600000).toISOString().slice(0, 10);
  }

  function dia(fecha) { return Date.parse(fecha + 'T00:00:00Z') / 86400000; }

  function frase(c, hoy, l) {
    var t = TEXTOS[l];
    var d = new Date(c.fecha + 'T12:00:00Z').toLocaleDateString(t.loc, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
    if (l === 'es') d = d.replace(',', '');
    return (c.fecha === hoy ? t.hoy : t.antes).replace('{d}', d).replace('{m}', c[l]);
  }

  function dibujar() {
    var hoy = hoyMendoza();
    var l = document.documentElement.dataset.lang || 'es';
    if (!TEXTOS[l]) l = 'es';
    var texto = CIERRES.filter(function (c) {
      var faltan = dia(c.fecha) - dia(hoy);
      return faltan >= 0 && faltan <= DIAS_ANTES;
    }).map(function (c) { return frase(c, hoy, l); }).join(' ');

    poner(document.getElementById('nav'), 'afterend', 'cierre-barra', texto);
    Array.prototype.forEach.call(document.querySelectorAll('[data-horarios]'), function (h) {
      poner(h, 'beforebegin', 'cierre-nota', texto);
    });
  }

  function poner(ref, lugar, clase, texto) {
    if (!ref) return;
    var p = lugar === 'afterend' ? ref.nextElementSibling : ref.previousElementSibling;
    if (!p || !p.classList.contains(clase)) p = null;
    if (!texto) { if (p) p.remove(); return; }
    if (!p) {
      p = document.createElement('p');
      p.className = clase;
      ref.insertAdjacentElement(lugar, p);
    }
    if (p.textContent !== texto) p.textContent = texto;
  }

  dibujar();
  document.addEventListener('DOMContentLoaded', dibujar);
  document.addEventListener('bfc:lang', dibujar);
  /* Pestaña que quedó abierta de un día para el otro */
  document.addEventListener('visibilitychange', function () { if (!document.hidden) dibujar(); });
})();
