/* =====================================================
   BFC — Horarios desde BFC ID (fuente única)
   Lee https://socios.bonatifightclub.com.ar/api/horarios (formato v1) y redibuja
   los contenedores [data-horarios]. Si algo falla, queda el HTML estático.
   Contrato: mt-bonati-fight-club-app/docs/horarios-publicos.md
   ===================================================== */
(function () {
  'use strict';

  var URL_API = 'https://socios.bonatifightclub.com.ar/api/horarios';
  var CLAVE_SESION = 'bfc_horarios_v1';
  var ESPERA_MS = 4000;
  var RE_CODIGO = /^[a-z0-9_]{1,40}$/;
  var RE_HORA = /^([01]\d|2[0-3]):[0-5]\d$/;

  // Respaldo si i18n.js no trae las claves sch.dias / sch.disciplinas.
  var DIAS = {
    es: ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM'],
    en: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
    pt: ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM']
  };

  var datos = null;

  function valido(d) {
    if (!d || d.version !== 1 || !Array.isArray(d.turnos) || !Array.isArray(d.disciplinas) || !d.turnos.length) return false;
    for (var i = 0; i < d.turnos.length; i++) {
      var t = d.turnos[i];
      if (!t || typeof t.disciplina !== 'string' || !RE_CODIGO.test(t.disciplina)) return false;
      if (typeof t.dia !== 'number' || t.dia % 1 !== 0 || t.dia < 1 || t.dia > 7) return false;
      if (typeof t.inicio !== 'string' || !RE_HORA.test(t.inicio)) return false;
      if (typeof t.fin !== 'string' || !RE_HORA.test(t.fin) || t.fin <= t.inicio) return false;
      if (t.profe != null && (typeof t.profe !== 'string' || t.profe.length > 60)) return false;
    }
    return true;
  }

  function idioma() {
    var l = document.documentElement.dataset.lang || 'es';
    return DIAS[l] ? l : 'es';
  }

  function dicc(l) {
    var i = window.BFC && window.BFC.i18n && window.BFC.i18n.dict;
    return (i && i[l] && i[l].sch) || {};
  }

  function nombreDias(lista, l) {
    var d = dicc(l).dias || DIAS[l];
    return lista.map(function (n) { return d[n - 1]; }).join(' · ');
  }

  function nombreDisciplina(codigo, l) {
    var m = dicc(l).disciplinas || {};
    if (m[codigo]) return m[codigo];
    for (var i = 0; i < datos.disciplinas.length; i++) {
      if (datos.disciplinas[i].codigo === codigo && typeof datos.disciplinas[i].nombre === 'string') return datos.disciplinas[i].nombre;
    }
    return codigo;
  }

  function el(tag, clase, texto) {
    var e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto != null) e.textContent = texto;   // nunca innerHTML con datos de la API
    return e;
  }

  // Tarjetas por profe (ordenadas por su primer turno). Dentro, grupos por días: el de más días va en el encabezado.
  function armarTarjetas(turnos) {
    var profes = {}, orden = [];
    turnos.forEach(function (t) {
      var p = t.profe || '';
      if (!profes[p]) { profes[p] = { min: t.inicio, turnos: {} }; orden.push(p); }
      if (t.inicio < profes[p].min) profes[p].min = t.inicio;
      var k = t.disciplina + '|' + t.inicio + '|' + t.fin;
      if (!profes[p].turnos[k]) profes[p].turnos[k] = { t: t, dias: [] };
      if (profes[p].turnos[k].dias.indexOf(t.dia) < 0) profes[p].turnos[k].dias.push(t.dia);
    });
    orden.sort(function (a, b) { return profes[a].min < profes[b].min ? -1 : profes[a].min > profes[b].min ? 1 : 0; });
    return orden.map(function (p) {
      var grupos = {}, gOrden = [];
      Object.keys(profes[p].turnos).forEach(function (k) {
        var s = profes[p].turnos[k];
        s.dias.sort(function (a, b) { return a - b; });
        var g = s.dias.join(',');
        if (!grupos[g]) { grupos[g] = { dias: s.dias, turnos: [] }; gOrden.push(g); }
        grupos[g].turnos.push(s.t);
      });
      gOrden.sort(function (a, b) { return grupos[b].dias.length - grupos[a].dias.length || (a < b ? -1 : 1); });
      return {
        profe: p,
        grupos: gOrden.map(function (g) {
          grupos[g].turnos.sort(function (a, b) { return a.inicio < b.inicio ? -1 : 1; });
          return grupos[g];
        })
      };
    });
  }

  function llenarTarjeta(card, tarjeta, l) {
    var head = el('header', 'fight-card-head');
    var izq = el('div');
    izq.appendChild(el('div', 'fc-coach', tarjeta.profe));
    head.appendChild(izq);
    head.appendChild(el('div', 'fc-days', nombreDias(tarjeta.grupos[0].dias, l)));
    var nodos = [head];
    tarjeta.grupos.forEach(function (g, i) {
      if (i > 0) {
        var sep = el('div', 'fc-slot-sep');
        sep.appendChild(el('span', null, nombreDias(g.dias, l)));
        nodos.push(sep);
      }
      g.turnos.forEach(function (t) {
        var fila = el('div', 'fc-slot');
        var hora = el('span', 'fc-time', t.inicio);
        hora.appendChild(el('small', 'fc-fin', ' – ' + t.fin));
        fila.appendChild(hora);
        fila.appendChild(el('span', 'fc-dash'));
        fila.appendChild(el('span', 'fc-disc', nombreDisciplina(t.disciplina, l)));
        nodos.push(fila);
      });
    });
    var nueva = el('div');
    nodos.forEach(function (n) { nueva.appendChild(n); });
    if (card.textContent.replace(/\s+/g, ' ').trim() === nueva.textContent.replace(/\s+/g, ' ').trim()) return; // sin cambios: no tocar
    while (card.firstChild) card.removeChild(card.firstChild);
    nodos.forEach(function (n) { card.appendChild(n); });
  }

  function dibujar() {
    if (!datos) return;
    var l = idioma();
    var conts = document.querySelectorAll('[data-horarios]');
    Array.prototype.forEach.call(conts, function (cont) {
      var filtro = (cont.getAttribute('data-horarios-disciplinas') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      var turnos = datos.turnos.filter(function (t) { return !filtro.length || filtro.indexOf(t.disciplina) >= 0; });
      if (!turnos.length) return;
      var tarjetas = armarTarjetas(turnos);
      // Se reusan los <article> existentes: conservan el hover y el estado de la animación de entrada.
      var cards = cont.querySelectorAll('.fight-card');
      tarjetas.forEach(function (tj, i) {
        var card = cards[i];
        if (!card) { card = el('article', 'fight-card'); cont.appendChild(card); }
        llenarTarjeta(card, tj, l);
      });
      for (var j = tarjetas.length; j < cards.length; j++) cards[j].parentNode.removeChild(cards[j]);
    });
  }

  function usar(d) {
    if (!valido(d)) return false;
    datos = d;
    dibujar();
    return true;
  }

  function cargar() {
    if (!document.querySelector('[data-horarios]') || !window.fetch) return;
    try { var s = sessionStorage.getItem(CLAVE_SESION); if (s) usar(JSON.parse(s)); } catch (e) {}
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, ESPERA_MS) : null;
    fetch(URL_API, { credentials: 'omit', mode: 'cors', signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (usar(d)) { try { sessionStorage.setItem(CLAVE_SESION, JSON.stringify(d)); } catch (e) {} }
      })
      .catch(function () { /* queda el HTML estático */ })
      .then(function () { if (timer) clearTimeout(timer); });
  }

  document.addEventListener('bfc:lang', dibujar);
  // Después de i18n.js (que fija el idioma en DOMContentLoaded): por eso se carga después y con defer.
  if (document.readyState === 'complete') cargar();
  else document.addEventListener('DOMContentLoaded', cargar);
})();
