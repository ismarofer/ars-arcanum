/* Trasfondos de la campaña «El legado de los nacidos de la bruma» (Era 1): una hoja por PJ, para leer en pantalla o imprimir en A4.
   ?pj=<slug> abre la hoja de un PJ. Los datos del jugador (sin destripes) están en js/pj/<slug>.js.
   Las notas del DJ (js/dj/<slug>.js) solo se descargan en Modo DJ: ?dj=1 lo activa en este navegador (igual que en el resto de
   Ars Arcanum) y ?dj=0 lo quita. En Modo DJ se puede alternar entre la vista del jugador y la del DJ (?vista=jugador|dj). */
(function () {
  'use strict';
  const PJS = [
    { slug: 'yakza', nombre: 'Yakza', legado: 'Pilluela, ojo de estaño' },
    { slug: 'seliera', nombre: 'Seliera', legado: 'Funcionaria, brumosa de oro' },
    { slug: 'cerwyl', nombre: 'Cerwyl', legado: 'Cronista, guardadora' },
    { slug: 'handal', nombre: 'Handal', legado: 'Convicto, guardador' },
  ];
  const APP = '../';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  // Texto con énfasis mínimo: *cursiva* y **negrita**
  const txt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  const lista = (a, cls) => a && a.length ? `<ul${cls ? ` class="${cls}"` : ''}>${a.map((x) => `<li>${txt(x)}</li>`).join('')}</ul>` : '';

  // ---------------------------------------------------------------- Modo DJ (misma clave que Ars Arcanum)
  const sp = new URLSearchParams(location.search);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* sin almacenamiento */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* sin almacenamiento */ } },
  };
  if (sp.has('dj')) {
    if (sp.get('dj') === '1') store.set('cosmere_dj', '1'); else store.del('cosmere_dj');
    sp.delete('dj');
    const qs = sp.toString();
    try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '')); } catch (e) { /* file:// */ }
  }
  const DJ = store.get('cosmere_dj') === '1';
  const slug = (sp.get('pj') || '').toLowerCase();
  let vista = DJ && sp.get('vista') !== 'jugador' ? 'dj' : 'jugador';

  function cargar(src) {
    return new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); });
  }

  // ---------------------------------------------------------------- Piezas
  const TIPOS = {
    familia: 'Familia', aliado: 'Aliado', banda: 'Banda', contacto: 'Contacto', deuda: 'Deuda',
    rival: 'Rival', peligro: 'Peligro', perdido: 'Perdido', pasado: 'Pasado',
  };
  const iniciales = (n) => n.replace(/^(lord|lady|sargento|prelan|la|el|los|las)\s+/i, '').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
  const dj = (titulo, cuerpo) => `<aside class="dj"><div class="dj-et">Solo DJ${titulo ? ' · ' + esc(titulo) : ''}</div>${cuerpo}</aside>`;

  function portada(P, D) {
    return `<section class="pg portada">
      <header class="cab" style="--metal:${P.color}">
        <div class="cab-txt">
          <p class="sup">El legado de los nacidos de la bruma · Era 1 · ${esc(P.legado)}</p>
          <h1>${esc(P.nombre)}</h1>
          <p class="apodo">${esc(P.apodo)}</p>
          <div class="chips">${P.etiquetas.map((e) => `<span class="chip">${esc(e)}</span>`).join('')}</div>
        </div>
        <div class="sello" aria-hidden="true"><span>${esc(P.nombre[0])}</span></div>
      </header>
      ${P.cita ? `<blockquote class="cita">${txt(P.cita)}</blockquote>` : ''}
      <div class="dos">
        <div>
          <h2>En treinta segundos</h2>
          ${lista(P.resumen, 'resumen')}
          <h3>Cómo eres</h3>
          <div class="rasgos">${P.rasgos.map((r) => `<span>${esc(r)}</span>`).join('')}</div>
        </div>
        <div>
          <h2>Tus poderes</h2>
          ${P.poderes.map((p) => `<div class="poder" style="--metal:${p.color || P.color}">
            <div class="poder-cab"><span class="metal" aria-hidden="true"></span><b>${esc(p.metal)}</b><small>${esc(p.arte)}</small></div>
            <p>${txt(p.que)}</p>${p.ojo ? `<p class="ojo">${txt(p.ojo)}</p>` : ''}</div>`).join('')}
          ${P.notaPoderes ? `<p class="nota">${txt(P.notaPoderes)}</p>` : ''}
          <h3>Lo que llevas</h3>
          <ul class="objetos">${P.objetos.map((o) => `<li><b>${esc(o[0])}</b> ${txt(o[1])}</li>`).join('')}</ul>
        </div>
      </div>
      ${D ? dj('La verdad que no sabe', lista(D.verdades, 'verdades')) : ''}
    </section>`;
  }

  function historia(P, D) {
    return `<section class="pg">
      <h2 class="sec">Tu historia</h2>
      <ol class="linea">${P.historia.map((h, i) => `<li>
        <div class="cuando">${esc(h[0])}</div>
        <div class="paso"><h3>${esc(h[1])}</h3><p>${txt(h[2])}</p>
        ${D && D.historia && D.historia[i] ? `<p class="dj-linea"><span>DJ</span>${txt(D.historia[i])}</p>` : ''}</div></li>`).join('')}</ol>
      ${P.bloques ? P.bloques.map((b) => `<div class="bloque"><h3>${esc(b.titulo)}</h3>${b.intro ? `<p>${txt(b.intro)}</p>` : ''}
        <ol class="papeles">${b.items.map((x, i) => `<li><span class="n">${i + 1}</span><div><b>${esc(x[0])}</b> ${txt(x[1])}
        ${D && D.bloques && D.bloques[i] ? `<p class="dj-linea"><span>DJ</span>${txt(D.bloques[i])}</p>` : ''}</div></li>`).join('')}</ol></div>`).join('') : ''}
    </section>`;
  }

  function persona(c, D) {
    const nota = D && D.gente && D.gente[c.id];
    return `<article class="per t-${c.tipo}">
      <div class="per-cab"><span class="av" aria-hidden="true">${esc(c.ini || iniciales(c.nombre))}</span>
        <div><h3>${esc(c.nombre)}</h3><p>${esc(c.quien)}</p></div><span class="tipo">${esc(TIPOS[c.tipo] || c.tipo)}</span></div>
      <p>${txt(c.para)}</p>
      ${c.sabe ? `<p class="sabe"><span>Sabe de ti</span>${txt(c.sabe)}</p>` : ''}
      ${c.ahora ? `<p class="ahora"><span>Ahora</span>${txt(c.ahora)}</p>` : ''}
      ${nota ? `<p class="dj-linea"><span>DJ</span>${txt(nota)}</p>` : ''}
    </article>`;
  }

  function gente(P, D) {
    const extra = D && D.genteOculta ? D.genteOculta.map((c) => persona(Object.assign({ tipo: 'peligro' }, c), null)).join('') : '';
    return `<section class="pg">
      <h2 class="sec">Tu gente</h2>
      <p class="intro">Las personas que importan en tu historia, qué son para ti y qué saben de ti.</p>
      <div class="red">${P.gente.map((c) => persona(c, D)).join('')}</div>
      ${extra ? dj('Gente que no conoce o no sabe que importa', `<div class="red">${extra}</div>`) : ''}
    </section>`;
  }

  const secretos = (P) => `<h2 class="sec2">Quién sabe tus secretos</h2>
      <div class="secretos">${P.secretos.map((s) => `<div class="secreto">
        <p class="s-q">${txt(s[0])}</p>
        <div class="s-si">${s[1].map((x) => `<span>${esc(x)}</span>`).join('') || '<em>nadie</em>'}</div>
        ${s[2] ? `<p class="s-no">${txt(s[2])}</p>` : ''}</div>`).join('')}</div>`;

  function empezar(P) {
    const F = P.ficha;
    const metas = F.metas && F.metas.length ? lista(F.metas) : `<p class="vacio">${txt(F.metasVacio || 'Por decidir con el DJ.')}</p>`;
    return `<section class="pg">
      <h2 class="sec">Para empezar</h2>
      <div class="tres">
        <div class="caja"><h3>Propósito</h3><p>${txt(F.proposito || 'Por decidir con el DJ.')}</p></div>
        <div class="caja"><h3>Obstáculo</h3><p>${txt(F.obstaculo || 'Por decidir con el DJ.')}</p></div>
        <div class="caja"><h3>Metas</h3>${metas}</div>
      </div>
      ${F.propuestas ? `<p class="nota">${txt(F.propuestas)}</p>` : ''}
      <div class="dos">
        <div>
          <h3>Para la ficha</h3>
          <dl class="datos">${F.datos.map((d) => `<dt>${esc(d[0])}</dt><dd>${txt(d[1])}</dd>`).join('')}</dl>
          <h3>Tu vínculo con Enge</h3>
          <div class="enge"><span class="num">${esc(F.enge[0])}</span><div><p class="q">${txt(F.enge[1])}</p><p>${txt(F.enge[2])}</p></div></div>
        </div>
        <div>
          <h3>Lo que queda por decidir</h3>
          <ul class="check">${P.pendiente.map((x) => `<li>${txt(x)}</li>`).join('')}</ul>
          <h3>Crea tu ficha</h3>
          <ol class="pasos">
            <li>Abre el asistente de Ars Arcanum: <a href="${APP}#/personajes/nuevo">Personajes, nuevo personaje</a>.</li>
            <li>Copia de esta hoja el propósito, el obstáculo, las metas y lo que hay en «Para la ficha».</li>
            <li>Lo que siga en blanco (talento, pericias, equipo) lo cerramos juntos antes de la primera sesión.</li>
          </ol>
        </div>
      </div>
      ${secretos(P)}
    </section>`;
  }

  function soloDJ(D) {
    return `<section class="pg dj-pg">
      <h2 class="sec">Notas del DJ</h2>
      <div class="dj-et grande">Solo DJ · contiene destripes</div>
      <h3>Momentos de legado y ganchos por capítulo</h3>
      <table class="caps"><thead><tr><th>Cuándo</th><th>Escena</th><th>Qué pasa</th><th>Qué tener preparado</th></tr></thead>
      <tbody>${D.momentos.map((m) => `<tr><td>${esc(m[0])}</td><td>${txt(m[1])}</td><td>${txt(m[2])}</td><td>${txt(m[3] || '')}</td></tr>`).join('')}</tbody></table>
      <div class="dos">
        <div><h3>Cruces con otros PJs</h3><ul class="cruces">${D.cruces.map((c) => `<li><b>${esc(c[0])}:</b> ${txt(c[1])}</li>`).join('')}</ul></div>
        <div><h3>No revelar</h3>${lista(D.noRevelar)}
          ${D.abierto ? `<h3>Sin cerrar</h3>${lista(D.abierto)}` : ''}
          ${D.anotar ? `<h3>Anotar para la Era 2</h3>${lista(D.anotar)}` : ''}</div>
      </div>
    </section>`;
  }

  // ---------------------------------------------------------------- Barra y páginas
  function barra(P) {
    const url = location.origin + location.pathname + '?pj=' + slug;
    let h = `<a class="b-inicio" href="${DJ ? '?' : APP}">${DJ ? 'Trasfondos' : 'Ars Arcanum'}</a>`;
    if (P) h += `<span class="b-pj">${esc(P.nombre)}</span>`;
    h += '<span class="b-esp"></span>';
    if (P && DJ) {
      h += `<div class="seg" role="group" aria-label="Vista">
        <button type="button" data-v="jugador" aria-pressed="${vista === 'jugador'}">Vista del jugador</button>
        <button type="button" data-v="dj" aria-pressed="${vista === 'dj'}">Vista del DJ</button></div>
        <button type="button" class="b-btn" data-copiar="${esc(url)}">Copiar enlace del jugador</button>`;
    }
    if (P) h += '<button type="button" class="b-btn prim" data-imprimir>Imprimir</button>';
    $('barra').innerHTML = h;
  }

  function indice() {
    document.title = 'Trasfondos · Legado, Era 1';
    barra(null);
    if (!DJ) {
      $('hoja').innerHTML = '<section class="pg vacio-pg"><h1>Trasfondos</h1><p>Abre el enlace que te ha pasado tu DJ para ver la hoja de tu personaje.</p></section>';
      return;
    }
    $('hoja').innerHTML = `<section class="pg indice"><p class="sup">El legado de los nacidos de la bruma · Era 1</p><h1>Trasfondos de los PJs</h1>
      <p class="intro">Una hoja por PJ. El enlace del jugador muestra solo su historia; tú, en este navegador, ves además las notas del DJ.
      Faltan el Noble y el Veterano, que aún no tienen backstory cerrado.</p>
      <div class="idx">${PJS.map((p) => `<a class="idx-pj" href="?pj=${p.slug}"><b>${esc(p.nombre)}</b><span>${esc(p.legado)}</span></a>`).join('')}</div>
      <p class="nota">Para compartir: abre una hoja y pulsa «Copiar enlace del jugador». Para revisar lo que ve el jugador, usa «Vista del jugador».</p></section>`;
  }

  function pintar() {
    const P = window.TF_PJ, D = vista === 'dj' ? window.TF_DJ : null;
    document.title = P.nombre + ' · Trasfondo · Legado, Era 1';
    document.body.classList.toggle('modo-dj', !!D);
    barra(P);
    $('hoja').innerHTML = portada(P, D) + historia(P, D) + gente(P, D) + empezar(P) + (D ? soloDJ(D) : '');
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.v) {
      vista = b.dataset.v;
      const q = new URLSearchParams(location.search); if (vista === 'jugador') q.set('vista', 'jugador'); else q.delete('vista');
      try { history.replaceState(null, '', location.pathname + '?' + q.toString()); } catch (er) { /* file:// */ }
      pintar();
    } else if (b.dataset.imprimir !== undefined) window.print();
    else if (b.dataset.copiar) {
      const u = b.dataset.copiar, ok = () => { b.textContent = 'Enlace copiado'; setTimeout(() => { b.textContent = 'Copiar enlace del jugador'; }, 1800); };
      if (navigator.clipboard) navigator.clipboard.writeText(u).then(ok, () => prompt('Enlace del jugador', u)); else prompt('Enlace del jugador', u);
    }
  });

  if (!slug || !PJS.some((p) => p.slug === slug)) { indice(); return; }
  cargar('js/pj/' + slug + '.js')
    .then(() => (DJ ? cargar('js/dj/' + slug + '.js').catch(() => { vista = 'jugador'; }) : null))
    .then(() => { if (!window.TF_DJ) vista = 'jugador'; pintar(); })
    .catch(() => { $('hoja').innerHTML = '<p class="cargando">No se ha podido cargar la hoja.</p>'; });
})();
