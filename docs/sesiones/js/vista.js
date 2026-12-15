/* Sesiones de la campaña (#/sesiones, solo Modo DJ). SES.montar(el, sub) pinta la lista de sesiones con sus guiones y chuletas,
   o la chuleta de una sesión (#/sesiones/<chuleta>). Los datos de cada chuleta (con destripes) están en sesiones/js/<chuleta>.js
   y solo se descargan en Modo DJ. */
(function (g) {
  'use strict';
  const SES = g.SES = g.SES || {};
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const COL = { yak: 'var(--se-yak)', sel: 'var(--se-sel)', cer: 'var(--se-cer)', han: 'var(--se-han)', nob: 'var(--se-nob)', vet: 'var(--se-vet)' };
  const NOM = { yak: 'Yakza', sel: 'Seliera', cer: 'Cerwyl', han: 'Handal', nob: 'Greux', vet: 'Varek' };

  // Orden de juego. `chuleta`: id del archivo de datos; `docs`: guiones y textos para leer (Claude, privados de Isma).
  const SESIONES = [
    { n: 'Sesión 1', t: 'Prólogo I: el golpe a los Haught', d: 'Hope in Ashes adaptado a unos meses antes del cap. 1. Empeño de infiltración narrativo y combate en el despacho.', chuleta: 'prologo',
      docs: [['Textos de la sesión 1', 'https://claude.ai/artifact/Y1MkRpz56oZ2FBUd5Yh7ce'], ['Guion del prólogo', 'https://claude.ai/artifact/JpMhuMCMCME4n5L4bxSboW']] },
    { n: 'Sesión 2', t: 'Prólogo II: el puesto de las Grietas', d: 'Huida, casa de Janna, el puesto de aplacadores, los tejados con Cemira y la barcaza.', chuleta: 'prologo',
      docs: [['Textos de la sesión 2', 'https://claude.ai/artifact/X5epRiC13zkkD7KXe2yam6'], ['Guion del prólogo', 'https://claude.ai/artifact/JpMhuMCMCME4n5L4bxSboW']] },
    { n: 'Sesión 3', t: 'Cap. 1: Pillar y correr', d: 'Velada en la barcaza, carta de Vadilek, sastrería y combate C4. Corte en el pasillo C5.', chuleta: null,
      docs: [['Guion del cap. 1', 'https://claude.ai/artifact/HMmd2gRuGeeEkyiEivgL6p']] },
  ];
  const TITULOS = { prologo: 'Prólogo (sesiones 1 y 2)' };
  const carga = {};

  function cargar(id) {
    if ((g.SES_DATOS || {})[id]) return Promise.resolve();
    if (!carga[id]) carga[id] = new Promise((ok, mal) => {
      const s = document.createElement('script');
      s.src = 'sesiones/js/' + id + '.js'; s.onload = ok; s.onerror = () => { carga[id] = null; mal(new Error('No se pudo cargar la chuleta.')); };
      document.head.appendChild(s);
    });
    return carga[id];
  }

  function lista(el) {
    el.innerHTML = `<section class="se">
      <header class="se-cab"><h2>Sesiones de la Era 1</h2><p class="muted">En orden de juego. Cada sesión enlaza a sus textos y a su chuleta de trasfondos: quién brilla en cada escena, qué callar y dónde asoma el villano de cada PJ.</p></header>
      <ol class="se-lista">${SESIONES.map(s => `<li class="se-ses"><div class="se-n">${esc(s.n)}</div><div class="se-cuerpo"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p>
        <div class="se-acc">${s.chuleta ? `<a class="se-btn" href="#/sesiones/${s.chuleta}">Chuleta: ${esc(TITULOS[s.chuleta])}</a>` : '<span class="se-btn off">Chuleta pendiente</span>'}
        ${s.docs.map(([t, u]) => `<a class="se-doc" href="${u}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join('')}</div></div></li>`).join('')}</ol>
    </section>`;
  }

  function celda([t, x]) { return `<td class="${t === 'b' ? 'big' : t === 'h' ? 'hot' : ''}">${x}</td>`; }

  function chuleta(el, D) {
    const n = D.escenas.reduce((a, e) => a + e[1].length, 0);
    el.innerHTML = `<section class="se se-ch">
      <a class="se-volver" href="#/sesiones">← Sesiones</a>
      <header class="se-cab"><h2>${esc(D.titulo)}</h2><p class="se-lead">${D.lead}</p>
        <div class="se-keys">${D.keys.map(([r, a, b]) => `<div class="se-key${r ? ' r' : ''}"><strong>${a}</strong>${b}</div>`).join('')}</div></header>
      <nav class="se-nav" aria-label="Secciones"><a href="#se-mapa">Escena a escena</a>${D.pjs.map(p => `<a href="#se-${p.id}">${esc(p.n)}</a>`).join('')}<a href="#se-pnjs">PNJs</a><a href="#se-ojo">Ojo con esto</a><a href="#se-enge">Lo que Enge sabe</a><a href="#se-pend">Por decidir</a></nav>
      <h3 class="se-h" id="se-mapa">Quién brilla en cada escena</h3>
      <p>Lo que el trasfondo de cada PJ pone sobre la mesa en cada escena. Rojo: su gran momento. Gris: un detalle que puedes dejar caer.</p>
      <div class="se-scroll"><table class="se-mx" style="--n:${n}"><thead>
        <tr><th></th>${D.escenas.map(([t, l]) => `<th colspan="${l.length}">${esc(t)}</th>`).join('')}</tr>
        <tr><th></th>${D.escenas.map(e => e[1].map(x => `<th>${esc(x)}</th>`).join('')).join('')}</tr></thead>
        <tbody>${D.rows.map(([k, nm, c]) => `<tr><th class="pj" style="--c:${COL[k]}"><span class="se-dot"></span>${esc(nm)}</th>${c.map(celda).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="se-ley"><span><i class="big"></i>Gran momento</span><span><i class="hot"></i>Detalle opcional</span></div>
      <div class="se-pjs">${D.pjs.map(p => `<article class="se-pjc" id="se-${p.id}" style="--c:${COL[p.k]}"><div class="se-pjh"><h3>${esc(p.n)}</h3><span>${esc(p.t)}</span></div><div class="se-pjb">
        <div class="se-box"><h4>En 30 segundos</h4><p>${p.hoy}</p><h4>PNJs suyos que salen</h4><p>${p.pnj}</p></div>
        <div class="se-box"><h4>Su momento en el prólogo</h4><dl class="se-mom">${p.mom.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><h4>Se cobra en</h4><p>${p.cobra}</p>${p.vil ? `<h4>Su villano</h4><p>${p.vil}</p>` : ''}</div>
        <div class="se-box sec"><h4>Secretos y quién los sabe</h4><ul>${p.sec.map(([s, w]) => `<li>${s}: ${w.map(x => `<span class="se-who">${x}</span>`).join('')}</li>`).join('')}</ul></div>
        <div class="se-box no"><h4>No revelar todavía</h4><ul>${p.no.map(x => `<li>${x}</li>`).join('')}</ul></div>
      </div></article>`).join('')}</div>
      <h3 class="se-h" id="se-pnjs">PNJs que aparecen y a quién tocan</h3>
      <p>Solo los que conectan con algún trasfondo. Lo que pone «para» es por qué le importa a ese PJ.</p>
      <div class="se-npcs">${D.npcs.map(([nm, q, l, w]) => `<div class="se-npc"><h4>${nm}</h4><div class="muted">${q}</div>${l.map(([k, x]) => `<p><b style="color:${COL[k]}">Para ${NOM[k]}:</b> ${x}</p>`).join('')}<p class="muted">${w}</p></div>`).join('')}</div>
      <h3 class="se-h" id="se-ojo">Ojo con esto: choques entre guion y trasfondos</h3>
      <div class="se-risk">${D.risk.map(([t, a, b]) => `<div class="se-rk"><div><h4>${t}</h4>${a}</div><div><div class="muted">Propuesta</div>${b}</div></div>`).join('')}</div>
      <h3 class="se-h" id="se-enge">Lo que Enge sabe al empezar</h3>
      <p>Lo que añadan en el prólogo va a la hoja; si fue a solas, NeBaal no lo sabrá en el cap. 1.</p>
      <div class="se-scroll"><table class="se-enge"><thead><tr><th>PJ</th><th>Sabe</th><th>No sabe</th><th>Vínculo</th></tr></thead>
        <tbody>${D.enge.map(r => `<tr>${r.map((x, i) => i ? `<td>${x}</td>` : `<th>${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>
      <h3 class="se-h" id="se-pend">Por decidir antes de sentarte</h3>
      <p>En rojo, lo que puede salir en estas sesiones. En gris, lo que puede esperar.</p>
      <div class="se-dec">${D.dec.map(([u, t, a, b]) => `<div class="se-dc${u ? '' : ' soft'}"><h4>${t}</h4><p>${a}</p><p class="se-rec">${b}</p></div>`).join('')}</div>
      <p class="muted se-pie">Fuentes: ${esc(D.fuentes)}</p>
    </section>`;
    el.querySelector('.se-nav').addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a) return;
      e.preventDefault(); const t = el.querySelector(a.getAttribute('href')); if (t) t.scrollIntoView({ block: 'start' });
    });
  }

  SES.montar = function (el, sub) {
    const app = g.CosmereApp || {};
    if (!app.DJ) { el.innerHTML = '<section class="se"><p class="empty">Las sesiones son solo para la DJ. Activa el Modo DJ abriendo la página con <code>?dj=1</code>.</p></section>'; return; }
    const id = (sub || '').replace(/^\//, '');
    if (!id) { lista(el); return; }
    if (!TITULOS[id]) { el.innerHTML = '<section class="se"><p class="empty">Esa chuleta no existe. <a href="#/sesiones">Ver las sesiones</a></p></section>'; return; }
    el.innerHTML = '<section class="se"><p class="muted">Cargando chuleta…</p></section>';
    cargar(id).then(() => { if (el.isConnected) chuleta(el, g.SES_DATOS[id]); }, err => { el.innerHTML = `<section class="se"><p class="empty">${esc(err.message)}</p></section>`; });
  };
})(window);
