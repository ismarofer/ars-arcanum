/* Sesiones de la campaña (#/sesiones, solo Modo DJ). SES.montar(el, sub) pinta la lista de sesiones, una chuleta de trasfondos
   (#/sesiones/prologo) o una sesión completa (#/sesiones/s1: chuleta arriba y todas las escenas, textos, combates, proyección,
   música y props debajo). Los datos (con destripes) están en sesiones/js/<id>.js y solo se descargan en Modo DJ; los props
   imprimibles, en sesiones/props/. Para una sesión nueva: sesiones/js/sN.js con tipo 'sesion' y el id en TITULOS y SESIONES. */
(function (g) {
  'use strict';
  const SES = g.SES = g.SES || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const COL = { yak: 'var(--se-yak)', sel: 'var(--se-sel)', cer: 'var(--se-cer)', han: 'var(--se-han)', nob: 'var(--se-nob)', vet: 'var(--se-vet)' };
  const NOM = { yak: 'Yakza', sel: 'Seliera', cer: 'Cerwyl', han: 'Handal', nob: 'Greux', vet: 'Varek' };

  // Orden de juego. `chuleta`: id del archivo de datos; `docs`: guiones y textos para leer (Claude, privados de Isma).
  const SESIONES = [
    { n: 'Sesión 1', t: 'Prólogo I: el golpe a los Haught', d: 'Hope in Ashes adaptado a unos meses antes del cap. 1. Infiltración en la mansión Haught, despacho de Duvall, almacén de Enge, emboscada e incendio, huida entre la bruma y atar cabos en el refugio de Enge.',
      sesion: 's1', docs: [] },
    { n: 'Sesión 2', t: 'Prólogo II: el puesto de las Grietas', d: 'Quien llama a la puerta del refugio, el plan con Enge, el puesto de aplacadores, los tejados con Cemira y la barcaza.', chuleta: 'prologo',
      docs: [['Textos de la sesión 2', 'https://claude.ai/artifact/X5epRiC13zkkD7KXe2yam6'], ['Guion del prólogo', 'https://claude.ai/artifact/JpMhuMCMCME4n5L4bxSboW']] },
    { n: 'Sesión 3', t: 'Cap. 1: Pillar y correr', d: 'Velada en la barcaza, carta de Vadilek, sastrería y combate C4. Corte en el pasillo C5.', chuleta: null,
      docs: [['Guion del cap. 1', 'https://claude.ai/artifact/HMmd2gRuGeeEkyiEivgL6p']] },
  ];
  // Páginas: chuletas (solo trasfondos) y sesiones completas (chuleta arriba y todo el contenido debajo).
  const TITULOS = { prologo: 'Prólogo (sesiones 1 y 2)', s1: 'Sesión 1' };
  const carga = {};

  function cargar(id) {
    if ((g.SES_DATOS || {})[id]) return Promise.resolve();
    if (!carga[id]) carga[id] = new Promise((ok, mal) => {
      const s = document.createElement('script');
      s.src = 'sesiones/js/' + id + '.js'; s.onload = ok; s.onerror = () => { carga[id] = null; mal(new Error('No se pudo cargar la sesión.')); };
      document.head.appendChild(s);
    });
    return carga[id];
  }

  function lista(el) {
    el.innerHTML = `<section class="se">
      <header class="se-cab"><h2>Sesiones de la Era 1</h2><p class="muted">En orden de juego. Una sesión preparada se abre como página completa: la chuleta arriba y debajo todas las escenas, con textos para leer, combates, proyección, música y props para imprimir.</p></header>
      <ol class="se-lista">${SESIONES.map(s => `<li class="se-ses"><div class="se-n">${esc(s.n)}</div><div class="se-cuerpo"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>
        <div class="se-acc">${s.sesion ? `<a class="se-btn" href="#/sesiones/${s.sesion}">Abrir la sesión</a>` : s.chuleta ? `<a class="se-btn" href="#/sesiones/${s.chuleta}">Chuleta: ${esc(TITULOS[s.chuleta])}</a>` : '<span class="se-btn off">Chuleta pendiente</span>'}
        ${s.docs.map(([t, u]) => `<a class="se-doc" href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('')}</div></div></li>`).join('')}</ol>
    </section>`;
  }

  function celda([t, x]) { return `<td class="${t === 'b' ? 'big' : t === 'h' ? 'hot' : ''}">${x}</td>`; }

  // ---- piezas de la chuleta de trasfondos (las usan la chuleta y las páginas de sesión)
  // cols: [[índice de escena en D.rows, etiqueta]] para mostrar solo esas columnas (una sesión); sin cols, todas.
  function matriz(D, cols) {
    const cab = cols
      ? `<tr><th></th>${cols.map(c => `<th>${esc(c[1])}</th>`).join('')}</tr>`
      : `<tr><th></th>${D.escenas.map(([t, l]) => `<th colspan="${l.length}">${esc(t)}</th>`).join('')}</tr>
        <tr><th></th>${D.escenas.map(e => e[1].map(x => `<th>${esc(x)}</th>`).join('')).join('')}</tr>`;
    const n = cols ? cols.length : D.escenas.reduce((a, e) => a + e[1].length, 0);
    return `<div class="se-scroll"><table class="se-mx${cols && n < 10 ? ' corta' : ''}" style="--n:${n}"><thead>${cab}</thead>
        <tbody>${D.rows.map(([k, nm, c]) => `<tr><th class="pj" style="--c:${COL[k]}"><span class="se-dot"></span>${esc(nm)}</th>${(cols ? cols.map(x => c[x[0]]) : c).map(celda).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="se-ley"><span><i class="big"></i>Gran momento</span><span><i class="hot"></i>Detalle opcional</span></div>`;
  }
  const pjsHtml = D => `<div class="se-pjs">${D.pjs.map(p => `<article class="se-pjc" id="se-${p.id}" style="--c:${COL[p.k]}"><div class="se-pjh"><h3>${esc(p.n)}</h3><span>${esc(p.t)}</span></div><div class="se-pjb">
        <div class="se-box"><h4>En 30 segundos</h4><p>${p.hoy}</p><h4>PNJs suyos que salen</h4><p>${p.pnj}</p></div>
        <div class="se-box"><h4>Su momento en el prólogo</h4><dl class="se-mom">${p.mom.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><h4>Se cobra en</h4><p>${p.cobra}</p>${p.vil ? `<h4>Su villano</h4><p>${p.vil}</p>` : ''}</div>
        <div class="se-box sec"><h4>Secretos y quién los sabe</h4><ul>${p.sec.map(([s, w]) => `<li>${s}: ${w.map(x => `<span class="se-who">${x}</span>`).join('')}</li>`).join('')}</ul></div>
        <div class="se-box no"><h4>No revelar todavía</h4><ul>${p.no.map(x => `<li>${x}</li>`).join('')}</ul></div>
      </div></article>`).join('')}</div>`;
  const npcsHtml = D => `<div class="se-npcs">${D.npcs.map(([nm, q, l, w]) => `<div class="se-npc"><h4>${nm}</h4><div class="muted">${q}</div>${l.map(([k, x]) => `<p><b style="color:${COL[k]}">Para ${NOM[k]}:</b> ${x}</p>`).join('')}<p class="muted">${w}</p></div>`).join('')}</div>`;
  const riskHtml = D => `<div class="se-risk">${D.risk.map(([t, a, b]) => `<div class="se-rk"><div><h4>${t}</h4>${a}</div><div><div class="muted">Propuesta</div>${b}</div></div>`).join('')}</div>`;
  const engeHtml = D => `<div class="se-scroll"><table class="se-enge"><thead><tr><th>PJ</th><th>Sabe</th><th>No sabe</th><th>Vínculo</th></tr></thead>
        <tbody>${D.enge.map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const decHtml = D => `<div class="se-dec">${D.dec.map(([u, t, a, b]) => `<div class="se-dc${u ? '' : ' soft'}"><h4>${t}</h4><p>${a}</p><p class="se-rec">${b}</p></div>`).join('')}</div>`;
  const keysHtml = keys => `<div class="se-keys">${keys.map(([r, a, b]) => `<div class="se-key${r ? ' r' : ''}"><strong>${a}</strong>${b}</div>`).join('')}</div>`;

  // Los enlaces internos (#se-…) desplazan sin tocar el hash, que es la ruta de la app.
  function indice(el) {
    el.firstElementChild.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#se-"]'); if (!a) return;
      e.preventDefault(); const t = el.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ block: 'start' });
    });
  }

  function chuleta(el, D) {
    el.innerHTML = `<section class="se se-ch">
      <a class="se-volver" href="#/sesiones">← Sesiones</a>
      <header class="se-cab"><h2>${esc(D.titulo)}</h2><p class="se-lead">${D.lead}</p>${keysHtml(D.keys)}</header>
      <nav class="se-nav" aria-label="Secciones"><a href="#se-mapa">Escena a escena</a>${D.pjs.map(p => `<a href="#se-${p.id}">${esc(p.n)}</a>`).join('')}<a href="#se-pnjs">PNJs</a><a href="#se-ojo">Ojo con esto</a><a href="#se-enge">Lo que Enge sabe</a><a href="#se-pend">Por decidir</a></nav>
      <h3 class="se-h" id="se-mapa">Quién brilla en cada escena</h3>
      <p>Lo que el trasfondo de cada PJ pone sobre la mesa en cada escena. Rojo: su gran momento. Gris: un detalle que puedes dejar caer.</p>
      ${matriz(D)}
      ${pjsHtml(D)}
      <h3 class="se-h" id="se-pnjs">PNJs que aparecen y a quién tocan</h3>
      <p>Solo los que conectan con algún trasfondo. Lo que pone «para» es por qué le importa a ese PJ.</p>
      ${npcsHtml(D)}
      <h3 class="se-h" id="se-ojo">Ojo con esto: choques entre guion y trasfondos</h3>
      ${riskHtml(D)}
      <h3 class="se-h" id="se-enge">Lo que Enge sabe al empezar</h3>
      <p>Lo que añadan en el prólogo va a la hoja; si fue a solas, NeBaal no lo sabrá en el cap. 1.</p>
      ${engeHtml(D)}
      <h3 class="se-h" id="se-pend">Por decidir antes de sentarte</h3>
      <p>En rojo, lo que puede salir en estas sesiones. En gris, lo que puede esperar.</p>
      ${decHtml(D)}
      <p class="muted se-pie">Fuentes: ${esc(D.fuentes)}</p>
    </section>`;
    indice(el);
  }

  // ---- sesión completa: chuleta arriba y, debajo, cada escena con todo lo que hace falta en la mesa
  const PROPS = 'sesiones/props/';
  function propHtml(p, corto) {
    return `<a class="se-prop${p.a === 'dj' ? ' dj' : ''}${corto ? ' corto' : ''}" href="${PROPS}${p.f}" target="_blank" rel="noopener">
      <span class="se-prop-ic" aria-hidden="true">${p.a === 'dj' ? 'DJ' : 'PDF'}</span>
      <span><b>${esc(p.t)}</b>${corto ? `<small>${esc(p.cuando)}</small>` : `<small>${esc(p.cuando)}. ${esc(p.d)}</small>`}</span></a>`;
  }
  function bloque(S, [tipo, a, b]) {
    switch (tipo) {
      case 'lee': return `<blockquote class="se-lee"><span class="se-lee-et">Lee en voz alta</span>${a}</blockquote>`;
      case 'dj': return `<div class="se-dj">${a}</div>`;
      case 'corte': return `<div class="se-corte">${a}</div>`;
      case 'tabla': return `<div class="se-scroll"><table class="se-tb"><thead><tr>${a.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead>
        <tbody>${b.map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      case 'combate': return `<a class="se-cmb" href="#/combates?abrir=${encodeURIComponent(a)}">⚔ ${esc(b)} <small>abrir en Combates</small></a>`;
      case 'prop': return S.props[a] ? propHtml(S.props[a], true) : '';
      default: return '';
    }
  }
  function escena(S, e) {
    const meta = [['Proyector', e.proy], ['Música', e.musica], ['Minis', e.minis]].filter(x => x[1]);
    const cmb = e.b.filter(x => x[0] === 'combate');
    return `<article class="se-esc${e.n ? '' : ' pausa'}" id="se-${e.id}">
      <header class="se-esc-h"><span class="se-esc-n">${e.n || '·'}</span><h3>${esc(e.t)}</h3><span class="se-esc-t">${esc(e.hora)} · ${esc(e.dur)}</span></header>
      <dl class="se-esc-meta">${meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      ${cmb.length ? `<div class="se-cmbs">${cmb.map(x => bloque(S, x)).join('')}</div>` : ''}
      <div class="se-esc-b">${e.b.filter(x => x[0] !== 'combate').map(x => bloque(S, x)).join('')}</div>
    </article>`;
  }
  function sesion(el, S, D) {
    const props = Object.values(S.props);
    el.innerHTML = `<section class="se se-ch se-sesion">
      <a class="se-volver" href="#/sesiones">← Sesiones</a>
      <header class="se-cab"><h2>${esc(S.titulo)}</h2><p class="se-lead">${S.lead}</p>${keysHtml(S.claves)}</header>
      <nav class="se-nav" aria-label="Secciones"><a href="#se-guion">Guion</a><a href="#se-antes">Antes de empezar</a><a href="#se-mapa">Trasfondos</a>${S.escenas.filter(e => e.n).map((e, i) => `<a href="#se-${e.id}">${esc(S.columnas[i] ? S.columnas[i][1] : e.n + '. ' + e.t)}</a>`).join('')}<a href="#se-props">Props</a><a href="#se-anotar">Al acabar</a></nav>

      <h3 class="se-h" id="se-guion">Guion con tiempos</h3>
      <div class="se-scroll"><table class="se-tb se-guion"><thead><tr><th>Hora</th><th>Escena</th><th>Duración</th><th>Minis</th></tr></thead>
        <tbody>${S.guion.map(([h, id, t, d, m]) => `<tr><th>${h}</th><td><a href="#se-${id}">${esc(t)}</a></td><td>${d}</td><td>${m}</td></tr>`).join('')}</tbody></table></div>

      <h3 class="se-h" id="se-antes">Antes de empezar</h3>
      <ul class="se-antes">${S.antes.map(x => `<li>${x}</li>`).join('')}</ul>

      <h3 class="se-h" id="se-mapa">Quién brilla en cada escena</h3>
      <p>Lo que el trasfondo de cada PJ pone sobre la mesa en cada escena de hoy. Rojo: su gran momento. Gris: un detalle que puedes dejar caer.</p>
      ${D ? matriz(D, S.columnas) : '<p class="muted">No se pudo cargar la chuleta de trasfondos.</p>'}
      ${D ? `<details class="se-mas"><summary>Fichas de PJ: secretos, qué no revelar y su villano</summary>${pjsHtml(D)}</details>
      <details class="se-mas"><summary>PNJs que aparecen y a quién tocan</summary>${npcsHtml(D)}</details>
      <details class="se-mas"><summary>Ojo con esto: choques entre guion y trasfondos</summary>${riskHtml(D)}</details>
      <details class="se-mas"><summary>Lo que Enge sabe al empezar</summary>${engeHtml(D)}</details>
      <details class="se-mas"><summary>Por decidir antes de sentarte</summary>${decHtml(D)}</details>` : ''}

      <h3 class="se-h se-h-esc">La sesión, escena a escena</h3>
      <p class="muted">Los recuadros con borde dorado son para leer en voz alta. Lo demás es para ti.</p>
      ${S.escenas.map(e => escena(S, e)).join('')}

      <h3 class="se-h" id="se-props">Props para la mesa</h3>
      <p>PDF en A4, listos para imprimir. Los marcados «DJ» no salen de detrás de la pantalla.</p>
      <div class="se-props">${props.map(p => propHtml(p)).join('')}</div>

      <h3 class="se-h" id="se-anotar">Qué anotar al acabar</h3>
      <ul class="se-antes">${S.anotar.map(x => `<li>${x}</li>`).join('')}</ul>
      <p class="muted se-pie">Fuentes: guion del prólogo, textos de la sesión 1 y chuleta de trasfondos; <i>Hope in Ashes</i>, págs. 6 a 20.</p>
    </section>`;
    indice(el);
  }

  SES.montar = function (el, sub) {
    const app = g.CosmereApp || {};
    if (!app.DJ) { el.innerHTML = '<section class="se"><p class="empty">Las sesiones son solo para la DJ. Activa el Modo DJ abriendo la página con <code>?dj=1</code>.</p></section>'; return; }
    const id = (sub || '').replace(/^\//, '');
    if (!id) { lista(el); return; }
    if (!TITULOS[id]) { el.innerHTML = '<section class="se"><p class="empty">Esa página no existe. <a href="#/sesiones">Ver las sesiones</a></p></section>'; return; }
    el.innerHTML = '<section class="se"><p class="muted">Cargando…</p></section>';
    const fallo = err => { el.innerHTML = `<section class="se"><p class="empty">${esc(err.message)}</p></section>`; };
    cargar(id).then(() => {
      const D = g.SES_DATOS[id];
      if (D.tipo !== 'sesion') { if (el.isConnected) chuleta(el, D); return; }
      return cargar(D.chuleta).then(() => g.SES_DATOS[D.chuleta], () => null)
        .then(C => { if (el.isConnected) sesion(el, D, C); });
    }, fallo);
  };
})(window);
