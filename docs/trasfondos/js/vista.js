/* Trasfondos de la campaña «El legado de los nacidos de la bruma» (Era 1), dentro de Ars Arcanum: #/trasfondos/<slug>.
   Una hoja por PJ para leer en pantalla o imprimir en A4. TF.montar(el, resto) pinta la hoja en `el`.
   Los datos del jugador (sin destripes) están en trasfondos/js/pj/<slug>.js. Las notas del DJ (trasfondos/js/dj/<slug>.js)
   solo se descargan en Modo DJ (?dj=1, como en el resto de la web). En Modo DJ se alterna entre la vista del jugador y la del DJ. */
(function () {
  'use strict';
  const PJS = [
    { slug: 'yakza', nombre: 'Yakza', legado: 'Pilluela, ojo de estaño' },
    { slug: 'seliera', nombre: 'Seliera', legado: 'Funcionaria, brumosa de oro' },
    { slug: 'cerwyl', nombre: 'Cerwyl', legado: 'Cronista, guardadora' },
    { slug: 'handal', nombre: 'Handal', legado: 'Convicto, guardador' },
    { slug: 'greux', nombre: 'Greux', legado: 'Noble, aplacador' },
    { slug: 'varek', nombre: 'Varek', legado: 'Veterano, nacido de la bruma' },
  ];
  const RAIZ = 'trasfondos/js/';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  // Texto con énfasis mínimo: *cursiva* y **negrita**
  const txt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const lista = (a, cls) => a && a.length ? `<ul${cls ? ` class="tf-${cls}"` : ''}>${a.map((x) => `<li>${txt(x)}</li>`).join('')}</ul>` : '';
  const esDJ = () => !!(window.CosmereApp && window.CosmereApp.DJ);
  const cargados = {}, textos = {};
  function texto(ruta) {
    if (textos[ruta] !== undefined) return Promise.resolve();
    return fetch('trasfondos/md/' + ruta + '.md').then((r) => (r.ok ? r.text() : '')).catch(() => '').then((t) => { textos[ruta] = t; });
  }
  let raiz = null, slug = '', vista = 'dj';

  function cargar(src) {
    if (!cargados[src]) cargados[src] = new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete cargados[src]; ko(); }; document.head.appendChild(s); });
    return cargados[src];
  }

  // ---------------------------------------------------------------- Piezas
  const TIPOS = {
    familia: 'Familia', aliado: 'Aliado', banda: 'Banda', contacto: 'Contacto', deuda: 'Deuda',
    rival: 'Rival', peligro: 'Peligro', perdido: 'Perdido', pasado: 'Pasado',
  };
  const iniciales = (n) => n.replace(/^(lord|lady|sargento|prelan|la|el|los|las)\s+/i, '').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const dj = (titulo, cuerpo) => `<aside class="tf-dj"><div class="tf-dj-et">Solo DJ${titulo ? ' · ' + esc(titulo) : ''}</div>${cuerpo}</aside>`;

  // Enlaces del resumen al texto completo
  const slugT = (t) => String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const ir = (id, texto) => `<button type="button" class="tf-ir" data-ir="${esc(id)}">${esc(texto || 'Leer completo')} ›</button>`;
  const irC = (titulo, texto) => (titulo ? ir('c-' + slugT(titulo), texto) : '');

  // Markdown mínimo para los textos completos: encabezados, párrafos, listas, tablas, citas, separadores y énfasis
  function linea(t) {
    return esc(t).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, '$1<i>$2</i>');
  }
  function md(texto, pref, saltar) {
    const L = texto.replace(/\r/g, '').split('\n');
    let h = '', i = 0, omitir = false;
    const toc = [];
    // Fuera el título y la nota sobre el propio documento (todo lo anterior al primer ## )
    while (i < L.length && !/^##\s/.test(L[i])) i++;
    while (i < L.length) {
      const l = L[i];
      let m;
      if ((m = l.match(/^(#{2,4})\s+(.*)$/))) {
        const n = m[1].length, t = m[2].trim();
        if (n === 2) omitir = !!(saltar && saltar.test(t));
        if (!omitir) {
          const id = pref + slugT(t);
          if (n === 2) toc.push([id, t]);
          h += `<h${n + 1} id="${id}" class="tf-mdh">${linea(t)}</h${n + 1}>`;
        }
        i++; continue;
      }
      if (omitir) { i++; continue; }
      if (/^\s*$/.test(l)) { i++; continue; }
      if (/^---+\s*$/.test(l)) { h += '<hr>'; i++; continue; }
      if (/^\|/.test(l)) {
        const filas = [];
        while (i < L.length && /^\|/.test(L[i])) { filas.push(L[i]); i++; }
        const celdas = (f) => f.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim());
        const cab = celdas(filas[0]), cuerpo = filas.slice(2).map(celdas);
        h += `<div class="tf-tabla"><table><thead><tr>${cab.map((c) => `<th>${linea(c)}</th>`).join('')}</tr></thead><tbody>${cuerpo.map((r) => `<tr>${r.map((c) => `<td>${linea(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
        continue;
      }
      if (/^>\s?/.test(l)) {
        const q = [];
        while (i < L.length && /^>\s?/.test(L[i])) { q.push(L[i].replace(/^>\s?/, '')); i++; }
        h += `<blockquote>${linea(q.join(' '))}</blockquote>`;
        continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
        const ord = /^\s*\d+\./.test(l);
        const items = [];
        while (i < L.length && /^\s*([-*]|\d+\.)\s+/.test(L[i])) {
          const sub = /^\s{2,}/.test(L[i]), t = L[i].replace(/^\s*([-*]|\d+\.)\s+/, '');
          if (sub && items.length) items[items.length - 1].sub.push(t); else items.push({ t, sub: [] });
          i++;
          while (i < L.length && /^\s{2,}\S/.test(L[i]) && !/^\s*([-*]|\d+\.)\s+/.test(L[i])) { items[items.length - 1].t += ' ' + L[i].trim(); i++; }
        }
        const tag = ord ? 'ol' : 'ul';
        h += `<${tag}>${items.map((it) => `<li>${linea(it.t)}${it.sub.length ? `<ul>${it.sub.map((x) => `<li>${linea(x)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</${tag}>`;
        continue;
      }
      const p = [];
      while (i < L.length && !/^\s*$/.test(L[i]) && !/^(#{2,4}\s|\||>|---|\s*([-*]|\d+\.)\s)/.test(L[i])) { p.push(L[i].trim()); i++; }
      if (p.length) h += `<p>${linea(p.join(' '))}</p>`; else i++;
    }
    return { html: h, toc };
  }

  function portada(P, D) {
    return `<section class="tf-pg tf-portada">
      <header class="tf-cab" style="--metal:${P.color}">
        <div class="tf-cab-txt">
          <p class="tf-sup">El legado de los nacidos de la bruma · Era 1 · ${esc(P.legado)}</p>
          <h1>${esc(P.nombre)}</h1>
          <p class="tf-apodo">${esc(P.apodo)}</p>
          <div class="tf-chips">${P.etiquetas.map((e) => `<span class="tf-chip">${esc(e)}</span>`).join('')}</div>
        </div>
        <div class="tf-sello" aria-hidden="true"><span>${esc(P.nombre[0])}</span></div>
      </header>
      ${P.cita ? `<blockquote class="tf-cita">${txt(P.cita)}</blockquote>` : ''}
      <div class="tf-dos">
        <div>
          <h2>En treinta segundos ${ir('tf-completo', 'Historia completa')}</h2>
          ${lista(P.resumen, 'resumen')}
          <h3>Cómo eres ${P.enlaces && P.enlaces.rasgos ? irC(P.enlaces.rasgos) : ''}</h3>
          <div class="tf-rasgos">${P.rasgos.map((r) => `<span>${esc(r)}</span>`).join('')}</div>
        </div>
        <div>
          <h2>Tus poderes ${P.enlaces && P.enlaces.poderes ? irC(P.enlaces.poderes) : ''}</h2>
          ${P.poderes.map((p) => `<div class="tf-poder" style="--metal:${p.color || P.color}">
            <div class="tf-poder-cab"><span class="tf-metal" aria-hidden="true"></span><b>${esc(p.metal)}</b><small>${esc(p.arte)}</small></div>
            <p>${txt(p.que)}</p>${p.ojo ? `<p class="tf-ojo">${txt(p.ojo)}</p>` : ''}</div>`).join('')}
          ${P.notaPoderes ? `<p class="tf-nota">${txt(P.notaPoderes)}</p>` : ''}
          <h3>Lo que llevas</h3>
          <ul class="tf-objetos">${P.objetos.map((o) => `<li><b>${esc(o[0])}</b> ${txt(o[1])}</li>`).join('')}</ul>
        </div>
      </div>
      ${D ? dj('La verdad que no sabe', lista(D.verdades, 'verdades')) : ''}
    </section>`;
  }

  function historia(P, D) {
    return `<section class="tf-pg">
      <h2 class="tf-sec">Tu historia</h2>
      <ol class="tf-linea">${P.historia.map((h, i) => `<li>
        <div class="tf-cuando">${esc(h[0])}</div>
        <div class="tf-paso"><h3>${esc(h[1])} ${P.completo ? irC(P.completo[i]) : ''}</h3><p>${txt(h[2])}</p>
        ${D && D.historia && D.historia[i] ? `<p class="tf-dj-linea"><span>DJ</span>${txt(D.historia[i])}</p>` : ''}</div></li>`).join('')}</ol>
      ${P.bloques ? P.bloques.map((b) => `<div class="tf-bloque"><h3>${esc(b.titulo)} ${P.enlaces && P.enlaces.bloque ? irC(P.enlaces.bloque) : ''}</h3>${b.intro ? `<p>${txt(b.intro)}</p>` : ''}
        <ol class="tf-papeles">${b.items.map((x, i) => `<li><span class="tf-n">${i + 1}</span><div><b>${esc(x[0])}</b> ${txt(x[1])}
        ${D && D.bloques && D.bloques[i] ? `<p class="tf-dj-linea"><span>DJ</span>${txt(D.bloques[i])}</p>` : ''}</div></li>`).join('')}</ol></div>`).join('') : ''}
    </section>`;
  }

  function persona(c, D) {
    const nota = D && D.gente && D.gente[c.id];
    return `<article class="tf-per tf-t-${c.tipo}">
      <div class="tf-per-cab"><span class="tf-av" aria-hidden="true">${esc(c.ini || iniciales(c.nombre))}</span>
        <div><h3>${esc(c.nombre)}</h3><p>${esc(c.quien)}</p></div><span class="tf-tipo">${esc(TIPOS[c.tipo] || c.tipo)}</span></div>
      <p>${txt(c.para)}</p>
      ${c.sabe ? `<p class="tf-sabe"><span>Sabe de ti</span>${txt(c.sabe)}</p>` : ''}
      ${c.ahora ? `<p class="tf-ahora"><span>Ahora</span>${txt(c.ahora)}</p>` : ''}
      ${nota ? `<p class="tf-dj-linea"><span>DJ</span>${txt(nota)}</p>` : ''}
    </article>`;
  }

  function gente(P, D) {
    const extra = D && D.genteOculta ? D.genteOculta.map((c) => persona(Object.assign({ tipo: 'peligro' }, c), null)).join('') : '';
    return `<section class="tf-pg">
      <h2 class="tf-sec">Tu gente</h2>
      <p class="tf-intro">Las personas que importan en tu historia, qué son para ti y qué saben de ti.</p>
      <div class="tf-red">${P.gente.map((c) => persona(c, D)).join('')}</div>
      ${extra ? dj('Gente que no conoce o no sabe que importa', `<div class="tf-red">${extra}</div>`) : ''}
      ${secretos(P)}
    </section>`;
  }

  const secretos = (P) => `<h2 class="tf-sec2">Quién sabe tus secretos</h2>
      <div class="tf-secretos">${P.secretos.map((s) => `<div class="tf-secreto">
        <p class="tf-s-q">${txt(s[0])}</p>
        <div class="tf-s-si">${s[1].map((x) => `<span>${esc(x)}</span>`).join('') || '<em>nadie</em>'}</div>
        ${s[2] ? `<p class="tf-s-no">${txt(s[2])}</p>` : ''}</div>`).join('')}</div>`;

  function soloDJ(D) {
    return `<section class="tf-pg tf-dj-pg">
      <h2 class="tf-sec">Notas del DJ ${ir('tf-completo-dj', 'Notas completas')}</h2>
      <div class="tf-dj-et tf-grande">Solo DJ · contiene destripes</div>
      <h3>Momentos de legado y ganchos por capítulo</h3>
      <table class="tf-caps"><thead><tr><th>Cuándo</th><th>Escena</th><th>Qué pasa</th><th>Qué tener preparado</th></tr></thead>
      <tbody>${D.momentos.map((m) => `<tr><td>${esc(m[0])}</td><td>${txt(m[1])}</td><td>${txt(m[2])}</td><td>${txt(m[3] || '')}</td></tr>`).join('')}</tbody></table>
      <div class="tf-dos">
        <div><h3>Cruces con otros PJs</h3><ul class="tf-cruces">${D.cruces.map((c) => `<li><b>${esc(c[0])}:</b> ${txt(c[1])}</li>`).join('')}</ul></div>
        <div><h3>No revelar</h3>${lista(D.noRevelar)}
          ${D.abierto ? `<h3>Sin cerrar</h3>${lista(D.abierto)}` : ''}
          ${D.anotar ? `<h3>Anotar para la Era 2</h3>${lista(D.anotar)}` : ''}</div>
      </div>
    </section>`;
  }

  // ---------------------------------------------------------------- Barra y páginas
  function barra(P) {
    const url = location.origin + location.pathname + '#/trasfondos/' + slug;
    let h = `<p class="crumbs"><a href="#/trasfondos">Trasfondos</a>${P ? ' › ' + esc(P.nombre) : ''}</p><div class="toolbar tf-barra">`;
    if (P && esDJ()) {
      h += `<div class="seg" role="group" aria-label="Vista">
        <button type="button" data-v="jugador" class="${vista === 'jugador' ? 'on' : ''}" aria-pressed="${vista === 'jugador'}">Vista del jugador</button>
        <button type="button" data-v="dj" class="${vista === 'dj' ? 'on' : ''}" aria-pressed="${vista === 'dj'}">Vista del DJ</button></div>
        <button type="button" class="btn" data-copiar="${esc(url)}">Copiar enlace del jugador</button>`;
    }
    if (P) h += '<button type="button" class="btn" data-imprimir>Imprimir</button>';
    return h + '</div>';
  }

  function indice() {
    setTimeout(() => { document.title = 'Trasfondos · Legado, Era 1'; }, 0);
    if (!esDJ()) {
      raiz.innerHTML = '<section class="tf"><div class="tf-pg"><h1 class="tf-h1">Trasfondos</h1><p class="muted">Abre el enlace que te ha pasado tu DJ para ver la hoja de tu personaje.</p></div></section>';
      return;
    }
    raiz.innerHTML = `<section class="tf"><div class="tf-pg tf-indice"><p class="tf-sup">El legado de los nacidos de la bruma · Era 1</p><h1 class="tf-h1">Trasfondos de los PJs</h1>
      <p class="muted">Una hoja por PJ. El enlace del jugador muestra solo su historia; tú, en Modo DJ, ves además las notas del DJ.
      Falta el Veterano, que aún no tiene backstory cerrado.</p>
      <div class="grid">${PJS.map((p) => `<a class="card" href="#/trasfondos/${p.slug}"><b>${esc(p.nombre)}</b><span>${esc(p.legado)}</span></a>`).join('')}</div>
      <p class="hint">Para compartir: abre una hoja y pulsa «Copiar enlace del jugador». Para revisar lo que ve el jugador, usa «Vista del jugador».</p></div></section>`;
  }

  const SALTAR_DJ = /revisión de la hoja|de la versión anterior/i;
  function completo(P, D) {
    const mj = textos['pj/' + slug], mdj = D ? textos['dj/' + slug] : null;
    const J = mj ? md(mj, 'c-', null) : null, K = mdj ? md(mdj, 'cd-', SALTAR_DJ) : null;
    let h = '';
    if (J) h += `<section class="tf-pg tf-texto" id="tf-completo"><p class="tf-sup">Texto completo</p><h2 class="tf-sec">La historia de ${esc(P.nombre)}</h2>
      <nav class="tf-toc" aria-label="Apartados">${J.toc.map((t) => ir(t[0], t[1])).join('')}</nav>${J.html}</section>`;
    if (K) h += `<section class="tf-pg tf-texto tf-dj-pg" id="tf-completo-dj"><p class="tf-sup">Texto completo · solo DJ</p><h2 class="tf-sec">Notas del DJ de ${esc(P.nombre)}</h2>
      <nav class="tf-toc" aria-label="Apartados">${K.toc.map((t) => ir(t[0], t[1])).join('')}</nav>${K.html}</section>`;
    return { h, J, K };
  }

  function indiceHoja(P, D, C) {
    const r = [['tf-s-portada', 'Quién eres'], ['tf-s-historia', 'Tu historia'], ['tf-s-gente', 'Tu gente']];
    if (D) r.push(['tf-s-dj', 'Notas del DJ']);
    return `<nav class="tf-nav" aria-label="Índice de la hoja"><div><b>Vistazo rápido</b>${r.map((x) => ir(x[0], x[1]).replace(' ›', '')).join('')}</div>
      ${C.J ? `<div><b>Texto completo</b>${C.J.toc.map((t) => ir(t[0], t[1]).replace(' ›', '')).join('')}</div>` : ''}
      ${C.K ? `<div class="tf-nav-dj"><b>Notas completas del DJ</b>${ir('tf-completo-dj', 'Ir al principio').replace(' ›', '')}</div>` : ''}</nav>`;
  }

  function pintar() {
    const P = window.TF_PJS[slug], DJD = window.TF_DJS && window.TF_DJS[slug];
    const D = esDJ() && vista === 'dj' && DJD ? DJD : null;
    document.title = P.nombre + ' · Trasfondo · Legado, Era 1';
    const C = completo(P, D);
    const marca = (html, id) => html.replace('<section class="tf-pg', `<section id="${id}" class="tf-pg`);
    raiz.innerHTML = barra(P) + `<section class="tf${D ? ' tf-mododj' : ''}">` + indiceHoja(P, D, C)
      + marca(portada(P, D), 'tf-s-portada') + marca(historia(P, D), 'tf-s-historia') + marca(gente(P, D), 'tf-s-gente')
      + (D ? marca(soloDJ(D), 'tf-s-dj') : '') + C.h + '</section>';
  }

  function clic(e) {
    const b = e.target.closest('button');
    if (!b || !raiz || !raiz.contains(b)) return;
    if (b.dataset.ir) { const t = document.getElementById(b.dataset.ir); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else if (b.dataset.v) { vista = b.dataset.v; pintar(); }
    else if (b.dataset.imprimir !== undefined) window.print();
    else if (b.dataset.copiar) {
      const u = b.dataset.copiar, ok = () => { b.textContent = 'Enlace copiado'; setTimeout(() => { b.textContent = 'Copiar enlace del jugador'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(u).then(ok, () => prompt('Enlace del jugador', u)); else prompt('Enlace del jugador', u);
    }
  }

  const TF = window.TF = {};
  TF.montar = function (el, resto) {
    raiz = el;
    if (!el.dataset.tf) { el.addEventListener('click', clic); el.dataset.tf = '1'; }
    slug = String(resto || '').replace(/^\//, '').toLowerCase();
    vista = 'dj';
    if (!slug || !PJS.some((p) => p.slug === slug)) { indice(); return; }
    el.innerHTML = '<p class="muted">Cargando…</p>';
    const pedido = slug;
    cargar(RAIZ + 'pj/' + slug + '.js')
      .then(() => Promise.all([texto('pj/' + slug), esDJ() ? cargar(RAIZ + 'dj/' + slug + '.js').catch(() => {}) : null, esDJ() ? texto('dj/' + slug) : null]))
      .then(() => { if (raiz === el && slug === pedido) pintar(); })
      .catch(() => { el.innerHTML = '<p class="empty">No se ha podido cargar la hoja.</p>'; });
  };
})();
