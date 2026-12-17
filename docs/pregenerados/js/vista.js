/* Pregenerados de «Esperanza en las cenizas» en castellano (#/pregenerados). Página pública (sin destripes): se puede pasar
   el enlace a quien juegue un pregenerado. PG.montar(el, resto) pinta el índice (#/pregenerados), una ficha
   (#/pregenerados/<slug>) o las seis seguidas para imprimir (#/pregenerados/todos).
   Cada ficha son 2 o 3 páginas A4: la hoja (atributos, defensas, habilidades, pericias, armas y talentos), el personaje
   (cómo jugarlo, propósito, metas, equipo e historia) y, si es brumoso, la hoja de artes metálicas. Datos en js/datos.js. */
(function () {
  'use strict';
  const RAIZ = 'pregenerados/';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const act = (v) => (window.UI && window.UI.act ? window.UI.act(v) : '');
  // Texto con **negrita**, *cursiva* y glifos de acción {1} {2} {3} {0} {r}
  const txt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>')
    .replace(/\{([0-3r])\}/g, (m, v) => `<span class="pg-gl" title="${v === '0' ? 'acción gratuita' : v === 'r' ? 'reacción' : v + (v === '1' ? ' acción' : ' acciones')}">${act(v)}</span>`);
  const actCab = (a) => (!a ? '' : /^\{[0-3r]\}$/.test(a) ? txt(a) : `<span class="pg-act-txt">(${esc(a)})</span>`);

  const ATR = { fue: 'Fuerza', vel: 'Velocidad', int: 'Intelecto', vol: 'Voluntad', dis: 'Discernimiento', pre: 'Presencia' };
  const CORTO = { fue: 'Fue', vel: 'Vel', int: 'Int', vol: 'Vol', dis: 'Dis', pre: 'Pre' };
  // Las 18 habilidades en el orden de la hoja, por columna
  const HAB = [
    ['Agilidad', 'vel'], ['Atletismo', 'fue'], ['Armamento pesado', 'fue'], ['Armamento ligero', 'vel'], ['Sigilo', 'vel'], ['Hurto', 'vel'],
    ['Manufactura', 'int'], ['Deducción', 'int'], ['Disciplina', 'vol'], ['Intimidación', 'vol'], ['Saber', 'int'], ['Medicina', 'int'],
    ['Engaño', 'pre'], ['Perspicacia', 'dis'], ['Liderazgo', 'pre'], ['Percepción', 'dis'], ['Persuasión', 'pre'], ['Supervivencia', 'dis'],
  ];
  const COLS = [
    { t: 'Física', a: ['fue', 'vel'], r: 'salud', h: [0, 6] },
    { t: 'Cognitiva', a: ['int', 'vol'], r: 'conc', h: [6, 12] },
    { t: 'Espiritual', a: ['dis', 'pre'], r: 'inv', h: [12, 18] },
  ];
  const REC = { salud: 'Salud', conc: 'Concentración', inv: 'Investidura' };

  let raiz = null, cargado = null;
  function cargar() {
    if (window.PG_DATOS) return Promise.resolve();
    if (!cargado) cargado = new Promise((ok, ko) => { const s = document.createElement('script'); s.src = RAIZ + 'js/datos.js'; s.onload = ok; s.onerror = () => { cargado = null; ko(); }; document.head.appendChild(s); });
    return cargado;
  }

  const puntos = (n, max) => `<span class="pg-pt" aria-label="${n} de ${max}">${Array.from({ length: max }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('')}</span>`;
  const firma = (n) => (n >= 0 ? '+' + n : String(n).replace('-', '−'));

  function habFila(P, i) {
    const [nom, at] = HAB[i];
    const v = P.hab[i], extra = String(v).endsWith('*'), mod = parseInt(v, 10);
    const grados = mod - P.atr[at] - (extra ? 1 : 0);
    return `<li><span class="pg-hn">${esc(nom)} <small>(${CORTO[at]})</small></span>${puntos(grados, 5)}<b class="pg-hm">${firma(mod)}${extra ? '<sup>*</sup>' : ''}</b></li>`;
  }

  function columna(P, c) {
    const [a1, a2] = c.a, d = P.def[COLS.indexOf(c)];
    const max = P[c.r];
    const rec = `<div class="pg-rec"><span class="pg-rec-n">${REC[c.r]}</span><span class="pg-rec-v"><small>máx.</small><b>${max || '—'}</b></span><span class="pg-rec-a"><small>actual</small><i></i></span>
      ${c.r === 'salud' ? `<span class="pg-rec-v pg-desv"><small>desvío</small><b>${P.desvio}</b></span>` : ''}</div>`;
    let h = `<div class="pg-col"><h3>${c.t}</h3>
      <div class="pg-atrs"><div class="pg-atr"><small>${ATR[a1]}</small><b>${P.atr[a1]}</b></div>
        <div class="pg-def"><small>Defensa</small><b>${d}</b></div>
        <div class="pg-atr"><small>${ATR[a2]}</small><b>${P.atr[a2]}</b></div></div>${rec}
      <ul class="pg-habs">${Array.from({ length: 6 }, (_, k) => habFila(P, c.h[0] + k)).join('')}
      ${c.r === 'conc' && P.alomancia ? `<li class="pg-inv"><span class="pg-hn">Alomancia <small>(Vol)</small></span>${puntos(P.alomancia - P.atr.vol, 5)}<b class="pg-hm">${firma(P.alomancia)}</b></li>` : ''}</ul></div>`;
    return h;
  }

  function cabecera(P, sub) {
    return `<header class="pg-cab" style="--pj:${P.color}">
      <div class="pg-cab-txt"><p class="pg-sup">Esperanza en las cenizas · Personaje pregenerado${sub ? ' · ' + esc(sub) : ''}</p>
        <h1>${esc(P.nombre)}</h1><p class="pg-titulo">${esc(P.titulo)}</p>
        <div class="pg-chips"><span><small>Caminos</small>${esc(P.camino)}</span><span><small>Ascendencia</small>${esc(P.ascendencia)}</span><span><small>Nivel</small>${P.nivel}</span></div></div>
      <img class="pg-ret" src="${RAIZ}img/${P.slug}.webp" alt="Retrato de ${esc(P.nombre)}" loading="lazy"></header>`;
  }

  const rasgos = (r) => (r && r.length ? `<ul class="pg-rasgos">${r.map(([n, d]) => `<li><b>${txt(n)}</b>${d ? ': ' + txt(d) : ''}</li>`).join('')}</ul>` : '');
  const tal = (t) => `<div class="pg-tal"><h4>${esc(t.n)}${t.sub ? ` <small>(${esc(t.sub)})</small>` : ''} ${actCab(t.act)}</h4><p>${txt(t.txt)}</p>
    ${t.lista ? `<ul>${t.lista.map((x) => `<li>${txt(x)}</li>`).join('')}</ul>` : ''}${t.fin ? `<p class="pg-fin">${txt(t.fin)}</p>` : ''}</div>`;

  function hoja(P) {
    return `<section class="pg-pg pg-hoja" style="--pj:${P.color}">${cabecera(P, 'Hoja')}
      <div class="pg-cols">${COLS.map((c) => columna(P, c)).join('')}</div>
      <div class="pg-deriv"><div><small>Capacidad de levantamiento</small><b>${esc(P.deriv.carga)}</b></div><div><small>Movimiento</small><b>${esc(P.deriv.mov)}</b></div>
        <div><small>Dado de recuperación</small><b>${esc(P.deriv.rec)}</b></div><div><small>Alcance de los sentidos</small><b>${esc(P.deriv.sentidos)}</b></div></div>
      <div class="pg-dos">
        <div><h2>Armas</h2>${P.armas.map((a) => `<div class="pg-arma">${a.nota ? `<p class="pg-nota">${esc(a.nota)}</p>` : ''}
          <h4>${esc(a.n)} <small>· ${esc(a.t)}</small></h4><p class="pg-at">${esc(a.at)}</p>${rasgos(a.r)}</div>`).join('')}
          <h2>Estados y lesiones</h2><div class="pg-lineas"><i></i><i></i></div></div>
        <div><h2>Pericias</h2><ul class="pg-peri">${P.pericias.map(([t, n, d]) => `<li><b><span class="pg-tipo">${esc(t)}</span> ${esc(n)}</b>${d ? ': ' + esc(d) : ''}</li>`).join('')}</ul>
          ${P.notaPericias ? `<p class="pg-nota">${esc(P.notaPericias)}</p>` : ''}
          <h2>Talentos y capacidades</h2>${P.talentos.map(tal).join('')}</div>
      </div></section>`;
  }

  function lista(a) {
    return `<ul class="pg-eq">${a.map((x) => (Array.isArray(x) ? `<ul>${x.map((y) => `<li>${txt(y)}</li>`).join('')}</ul>` : `<li>${txt(x)}</li>`)).join('')}</ul>`;
  }

  function personaje(P) {
    return `<section class="pg-pg pg-perso" style="--pj:${P.color}">
      <header class="pg-cab pg-cab2"><div class="pg-cab-txt"><p class="pg-sup">Esperanza en las cenizas · Personaje pregenerado · Historia</p><h1>${esc(P.nombre)}</h1><p class="pg-titulo">${esc(P.lema)}</p></div></header>
      <div class="pg-jugar"><h2>Cómo jugar con ${esc(P.nombre)}</h2>${P.jugar.map((p) => `<p>${txt(p)}</p>`).join('')}</div>
      <div class="pg-dos">
        <div>
          <div class="pg-caja"><h3>Propósito</h3><p>${esc(P.proposito)}</p><h3>Obstáculo</h3><p>${esc(P.obstaculo)}</p>
            <h3>Metas</h3><ul class="pg-metas">${P.metas.map(([m, n]) => `<li><span>${esc(m)}</span>${n != null ? puntos(n, 3) : ''}</li>`).join('')}<li class="pg-vacia"></li><li class="pg-vacia"></li></ul></div>
          <h2>Historia</h2>${P.historia.map((p) => `<p>${esc(p)}</p>`).join('')}
        </div>
        <div>
          <h2>Armadura y equipo</h2>${lista(P.equipo)}
          <div class="pg-arq"><small>Arquillas</small><b>${P.arquillas}</b></div>
          <h2>Conexiones</h2>${P.conexiones.length ? P.conexiones.map(([n, d]) => `<p><b>${esc(n)}.</b> ${esc(d)}</p>`).join('') : ''}<div class="pg-lineas"><i></i><i></i><i></i></div>
        </div>
      </div></section>`;
  }

  const REGLA_CASA = 'Regla de la casa (Ars Arcanum): en nuestra mesa, un poder naciente funciona como el poder completo a 0 grados (límite 1, dado 1 sin tirada, alcance 3 m, duración mínima), con un solo objetivo y sin poder mantenerlo. Úsalo si tu DJ lo indica; si no, el texto de arriba es el del libro.';

  function artes(P) {
    const A = P.arte;
    if (!A) return '';
    return `<section class="pg-pg pg-artes" style="--pj:${P.color};--metal:${A.color}">${cabecera(P, 'Artes metálicas')}
      <div class="pg-ah"><div class="pg-metal"><span class="pg-disco" aria-hidden="true"></span><div><small>Metal</small><b>${esc(A.metal)}</b></div></div>
        <div class="pg-abox"><small>Alomancia</small><b>${esc(A.mod)}</b></div><div class="pg-abox"><small>Grados / límite</small><b>${A.grados}</b></div>
        <div class="pg-abox"><small>Alcance</small><b>${esc(A.alcance)}</b></div><div class="pg-abox"><small>Dado</small><b>${esc(A.dado)}</b></div>
        <div class="pg-meta-ok${A.entrenado ? ' on' : ''}"><span></span>Meta «Entrenar tu poder» ${A.entrenado ? 'completada' : 'pendiente'}</div></div>
      <div class="pg-poder"><h2>Poder</h2><p>${esc(A.poder)}</p><p class="pg-nota">${esc(A.intro)}</p></div>
      <h2>Talentos y capacidades</h2>
      <div class="pg-dos">
        <div>${A.previo ? `<p class="pg-nota">${esc(A.previo)}</p>` : ''}
          ${A.naciente ? `<div class="pg-nac"><p class="pg-nac-et">Efecto naciente</p>${tal(A.naciente)}<p class="pg-casa">${esc(REGLA_CASA)}</p></div>` : ''}
          ${A.talentos.map(tal).join('')}
        </div>
        <div>${A.completo ? `<div class="pg-cand"><p class="pg-nota">Cuando completes tu meta «Entrenar tu poder», desbloquearás la versión completa de tu alomancia de ${esc(A.metal.toLowerCase())}:</p>${A.completo.map(tal).join('')}</div>` : ''}
          <img class="pg-ret2${A.completo ? ' bajo' : ''}" src="${RAIZ}img/${P.slug}.webp" alt="" loading="lazy"></div>
      </div></section>`;
  }

  const ficha = (P) => hoja(P) + personaje(P) + artes(P);

  function barra(titulo, imprimir) {
    return `<p class="crumbs"><a href="#/pregenerados">Pregenerados</a>${titulo ? ' › ' + esc(titulo) : ''}</p>
      <div class="toolbar pg-barra">${imprimir ? '<button type="button" class="btn" data-imprimir>Imprimir</button>' : ''}</div>`;
  }

  function indice() {
    document.title = 'Pregenerados · Esperanza en las cenizas';
    raiz.innerHTML = barra('', false) + `<section class="pg"><div class="pg-pg pg-indice">
      <p class="pg-sup">Esperanza en las cenizas (Hope in Ashes)</p><h1 class="pg-h1">Personajes pregenerados</h1>
      <p class="muted">Las seis fichas de la aventura, en castellano y con los nombres del manual en español (talentos, pericias, rasgos y acciones), en metros y kilos.
      Cada una se imprime en A4: la hoja, el personaje y, si es brumoso, su hoja de artes metálicas.</p>
      <div class="pg-tarjetas">${window.PG_DATOS.map((P) => `<a class="pg-tarj" href="#/pregenerados/${P.slug}" style="--pj:${P.color}">
        <img src="${RAIZ}img/${P.slug}.webp" alt="" loading="lazy"><div><b>${esc(P.nombre)}</b><span>${esc(P.camino)}</span><small>${esc(P.lema)}</small></div></a>`).join('')}</div>
      <p><a class="btn" href="#/pregenerados/todos">Ver e imprimir los seis</a></p></div></section>`;
  }

  function pintar(slug) {
    const D = window.PG_DATOS;
    if (slug === 'todos') {
      document.title = 'Pregenerados (los seis) · Esperanza en las cenizas';
      raiz.innerHTML = barra('Los seis', true) + `<section class="pg">${D.map(ficha).join('')}</section>`;
      return;
    }
    const P = D.find((x) => x.slug === slug);
    if (!P) { indice(); return; }
    document.title = P.nombre + ' · Pregenerado · Esperanza en las cenizas';
    raiz.innerHTML = barra(P.nombre, true) + `<section class="pg">${ficha(P)}</section>`;
  }

  function clic(e) {
    const b = e.target.closest('button');
    if (b && raiz && raiz.contains(b) && b.dataset.imprimir !== undefined) window.print();
  }

  const PG = window.PG = {};
  PG.montar = function (el, resto) {
    raiz = el;
    if (!el.dataset.pg) { el.addEventListener('click', clic); el.dataset.pg = '1'; }
    const slug = String(resto || '').replace(/^\//, '').toLowerCase();
    el.innerHTML = '<p class="muted">Cargando…</p>';
    cargar().then(() => { if (raiz === el) (slug ? pintar(slug) : indice()); })
      .catch(() => { el.innerHTML = '<p class="empty">No se han podido cargar los pregenerados.</p>'; });
  };
})();
