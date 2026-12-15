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
  ];
  const RAIZ = 'trasfondos/js/';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  // Texto con énfasis mínimo: *cursiva* y **negrita**
  const txt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const lista = (a, cls) => a && a.length ? `<ul${cls ? ` class="tf-${cls}"` : ''}>${a.map((x) => `<li>${txt(x)}</li>`).join('')}</ul>` : '';
  const esDJ = () => !!(window.CosmereApp && window.CosmereApp.DJ);
  const cargados = {};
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
          <h2>En treinta segundos</h2>
          ${lista(P.resumen, 'resumen')}
          <h3>Cómo eres</h3>
          <div class="tf-rasgos">${P.rasgos.map((r) => `<span>${esc(r)}</span>`).join('')}</div>
        </div>
        <div>
          <h2>Tus poderes</h2>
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
        <div class="tf-paso"><h3>${esc(h[1])}</h3><p>${txt(h[2])}</p>
        ${D && D.historia && D.historia[i] ? `<p class="tf-dj-linea"><span>DJ</span>${txt(D.historia[i])}</p>` : ''}</div></li>`).join('')}</ol>
      ${P.bloques ? P.bloques.map((b) => `<div class="tf-bloque"><h3>${esc(b.titulo)}</h3>${b.intro ? `<p>${txt(b.intro)}</p>` : ''}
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
    </section>`;
  }

  const secretos = (P) => `<h2 class="tf-sec2">Quién sabe tus secretos</h2>
      <div class="tf-secretos">${P.secretos.map((s) => `<div class="tf-secreto">
        <p class="tf-s-q">${txt(s[0])}</p>
        <div class="tf-s-si">${s[1].map((x) => `<span>${esc(x)}</span>`).join('') || '<em>nadie</em>'}</div>
        ${s[2] ? `<p class="tf-s-no">${txt(s[2])}</p>` : ''}</div>`).join('')}</div>`;

  function empezar(P) {
    const F = P.ficha;
    const metas = F.metas && F.metas.length ? lista(F.metas) : `<p class="tf-vacio">${txt(F.metasVacio || 'Por decidir con el DJ.')}</p>`;
    return `<section class="tf-pg">
      <h2 class="tf-sec">Para empezar</h2>
      <div class="tf-tres">
        <div class="tf-caja"><h3>Propósito</h3><p>${txt(F.proposito || 'Por decidir con el DJ.')}</p></div>
        <div class="tf-caja"><h3>Obstáculo</h3><p>${txt(F.obstaculo || 'Por decidir con el DJ.')}</p></div>
        <div class="tf-caja"><h3>Metas</h3>${metas}</div>
      </div>
      ${F.propuestas ? `<p class="tf-nota">${txt(F.propuestas)}</p>` : ''}
      <div class="tf-dos">
        <div>
          <h3>Para la ficha</h3>
          <dl class="tf-datos">${F.datos.map((d) => `<dt>${esc(d[0])}</dt><dd>${txt(d[1])}</dd>`).join('')}</dl>
          <h3>Tu vínculo con Enge</h3>
          <div class="tf-enge"><span class="tf-num">${esc(F.enge[0])}</span><div><p class="tf-q">${txt(F.enge[1])}</p><p>${txt(F.enge[2])}</p></div></div>
        </div>
        <div>
          <h3>Lo que queda por decidir</h3>
          <ul class="tf-check">${P.pendiente.map((x) => `<li>${txt(x)}</li>`).join('')}</ul>
          <h3>Crea tu ficha</h3>
          <ol class="tf-pasos">
            <li>Abre el asistente de Ars Arcanum: <a href="#/personajes/nuevo">Personajes, nuevo personaje</a>.</li>
            <li>Copia de esta hoja el propósito, el obstáculo, las metas y lo que hay en «Para la ficha».</li>
            <li>Lo que siga en blanco (talento, pericias, equipo) lo cerramos juntos antes de la primera sesión.</li>
          </ol>
        </div>
      </div>
      ${secretos(P)}
    </section>`;
  }

  function soloDJ(D) {
    return `<section class="tf-pg tf-dj-pg">
      <h2 class="tf-sec">Notas del DJ</h2>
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
      Faltan el Noble y el Veterano, que aún no tienen backstory cerrado.</p>
      <div class="grid">${PJS.map((p) => `<a class="card" href="#/trasfondos/${p.slug}"><b>${esc(p.nombre)}</b><span>${esc(p.legado)}</span></a>`).join('')}</div>
      <p class="hint">Para compartir: abre una hoja y pulsa «Copiar enlace del jugador». Para revisar lo que ve el jugador, usa «Vista del jugador».</p></div></section>`;
  }

  function pintar() {
    const P = window.TF_PJS[slug], DJD = window.TF_DJS && window.TF_DJS[slug];
    const D = esDJ() && vista === 'dj' && DJD ? DJD : null;
    document.title = P.nombre + ' · Trasfondo · Legado, Era 1';
    raiz.innerHTML = barra(P) + `<section class="tf${D ? ' tf-mododj' : ''}">` + portada(P, D) + historia(P, D) + gente(P, D) + empezar(P) + (D ? soloDJ(D) : '') + '</section>';
  }

  function clic(e) {
    const b = e.target.closest('button');
    if (!b || !raiz || !raiz.contains(b)) return;
    if (b.dataset.v) { vista = b.dataset.v; pintar(); }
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
      .then(() => (esDJ() ? cargar(RAIZ + 'dj/' + slug + '.js').catch(() => {}) : null))
      .then(() => { if (raiz === el && slug === pedido) pintar(); })
      .catch(() => { el.innerHTML = '<p class="empty">No se ha podido cargar la hoja.</p>'; });
  };
})();
