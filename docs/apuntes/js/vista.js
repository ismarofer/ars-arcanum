/* Apuntes de campaña: Legado, Era 1 (#/apuntes, solo Modo DJ). AP.montar(el) pinta en `el` una línea temporal, un organigrama (SVG)
   y una ficha lateral. Al elegir un momento, el grafo resalta quién está activo; al tocar a alguien, la ficha cuenta su historia.
   Los datos (con destripes) están en apuntes/js/legado-era1.js y solo se descargan en Modo DJ. */
(function (g) {
  'use strict';
  const AP = g.AP = g.AP || {};
  const DATOS = 'apuntes/js/legado-era1.js';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const tg = s => s.split('/').map(x => `<span class="ap-tag ${x}">${x}</span>`).join('');
  const PJS = ['nob', 'con', 'vet', 'cer', 'yak', 'sel'];
  const GR = { '': 'Todos los grupos', elite: 'Élite Dorada y aliados', prologo: 'Prólogo', banda: 'Banda y PJs', aliados: 'Aliados de Luthadel', otros: 'Nobleza y Straff' };
  const GN = {
    elite: ['vad', 'shan', 'del', 'duv', 'murn', 'neb', 'anas', 'sil', 'gui', 'hab', 'idr', 'yes', 'cem', 'trs'],
    prologo: ['duv', 'del', 'hab', 'cem', 'tri', 'pst', 'jan', 'atm', 'cad', 'eng'],
    banda: ['eng', 'cad', 'kiz', ...PJS],
    aliados: ['cyn', 'kan', 'bez', 'fad', 'yan', 'dem', 'pre', 'rog', 'tus', 'rob', 'jan'],
    otros: ['gui', 'anas', 'kli', 'cet', 'zan', 'ama', 'jed', 'hil', 'sap', 'hosk', 'pyn', 'abu', 'kil', 'ren'],
  };
  const W = 176, H = 48;
  let carga = null;
  const estado = { mom: '', sel: null, q: '', grupo: '' };

  function cargar() {
    if (g.AP_LEGADO) return Promise.resolve();
    if (!carga) carga = new Promise((ok, mal) => {
      const s = document.createElement('script');
      s.src = DATOS; s.onload = ok; s.onerror = () => { carga = null; mal(new Error('No se pudieron cargar los apuntes.')); };
      document.head.appendChild(s);
    });
    return carga;
  }

  function grafo(D, NI) {
    let s = '';
    D.E.forEach(e => {
      const a = NI[e[0]], b = NI[e[1]]; if (!a || !b) return;
      const k = e[4] || 0, mx = (a[3] + b[3]) / 2, my = (a[4] + b[4]) / 2, dx = b[3] - a[3], dy = b[4] - a[4], Ln = Math.hypot(dx, dy) || 1;
      const cx = mx - dy / Ln * k, cy = my + dx / Ln * k, t = e[6] || 0.5, u = 1 - t;
      const lx = u * u * a[3] + 2 * t * u * cx + t * t * b[3], ly = u * u * a[4] + 2 * t * u * cy + t * t * b[4];
      s += `<g class="e k-${e[3]}" data-a="${e[0]}" data-b="${e[1]}"><path d="M${a[3]} ${a[4]}Q${cx} ${cy} ${b[3]} ${b[4]}"${e[5] ? ' stroke-dasharray="8 6"' : ''}/><text x="${lx}" y="${ly + 4}" text-anchor="middle">${esc(e[2])}</text></g>`;
    });
    D.N.forEach(n => {
      s += `<g class="n k-${n[5]}" data-id="${n[0]}" tabindex="0" role="button" aria-label="${esc(n[1])}"><rect x="${n[3] - W / 2}" y="${n[4] - H / 2}" width="${W}" height="${H}" rx="10"/><text class="t" x="${n[3]}" y="${n[4] - 3}" text-anchor="middle">${esc(n[1])}</text><text class="s" x="${n[3]}" y="${n[4] + 15}" text-anchor="middle">${esc(n[2])}</text></g>`;
    });
    return s;
  }

  function pintar(root) {
    const D = g.AP_LEGADO;
    const MI = {}, PI = {}, NI = {};
    D.M.forEach(m => { MI[m.id] = m; }); D.P.forEach(p => { PI[p[0]] = p; }); D.N.forEach(n => { NI[n[0]] = n; });
    const mlabel = id => MI[id].t.replace(/:.*/, '');
    const nomPJ = k => D.PJH[k][0].replace(/ \(.*/, '');
    const TL = [{ id: '', t: 'Toda la historia', d: 'resumen' }, ...D.M];
    root.innerHTML = `<section class="ap">
      <header class="ap-cab"><h2>Legado, Era 1: quién, cuándo y dónde</h2>
        <p class="muted">Elige un momento en la línea temporal: el grafo resalta quién está activo y el panel cuenta qué pasa. Toca a alguien para ver su ficha en ese momento.</p>
        <div class="ap-leyenda"><span><i class="k-libro"></i>libro de Legado</span><span><i class="k-hia"></i>Hope in Ashes</span><span><i class="k-nos"></i>nuestro: trasfondos, notas y prólogo</span><span><i class="k-pj"></i>PJ y vínculo con Enge</span><span>Discontinuas: muertes que causó Vadilek</span></div></header>
      <div class="ap-banda"><div class="ap-track" role="group" aria-label="Momentos de la historia">${TL.map(m => `<button type="button" class="${!m.id ? 'all' : m.id === 'pro' ? 'pro' : /^c\d|e2/.test(m.id) ? 'cap' : 'pre'}" data-m="${m.id}"><b>${esc(m.t)}</b><small>${esc(m.d)}</small></button>`).join('')}</div></div>
      <div class="ap-tools"><input class="ap-q" type="search" placeholder="Buscar persona, lugar o hecho" aria-label="Buscar" value="${esc(estado.q)}">
        <select class="ap-fg" aria-label="Grupo">${Object.entries(GR).map(([k, v]) => `<option value="${k}"${k === estado.grupo ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select>
        ${PJS.map(k => `<button type="button" class="ap-pjb" data-pj="${k}">${esc(nomPJ(k))}</button>`).join('')}</div>
      <div class="ap-wrap"><div class="ap-stage"><svg viewBox="0 0 1600 1170" role="img" aria-label="Organigrama de personajes de la Era 1, resaltado según el momento elegido">${grafo(D, NI)}</svg></div><aside class="ap-side" aria-live="polite"></aside></div></section>`;
    const svg = root.querySelector('svg'), side = root.querySelector('.ap-side'), q = root.querySelector('.ap-q'), fg = root.querySelector('.ap-fg');

    function activos() {
      if (!estado.mom) return null;
      const on = new Set([...PJS, ...MI[estado.mom].n]);
      D.P.forEach(p => { if (p[7].some(e => e[0] === estado.mom)) on.add(p[0]); });
      Object.entries(D.EX).forEach(([k, v]) => { if (v[2].includes(estado.mom)) on.add(k); });
      return on;
    }
    const evs = list => list.map(e => `<div class="ap-ev${estado.mom && e[0] !== estado.mom ? ' dim' : ''}"><span>${esc(mlabel(e[0]))}</span><div>${esc(e[1])}${tg(e[2])}</div></div>`).join('');
    const volver = '<button class="ap-back" data-back>← Volver</button>';

    function ficha() {
      const { mom, sel } = estado;
      let h = '';
      if (!sel) {
        if (!mom) {
          h = `<h3>Toda la historia</h3><p class="ap-meta">Elige un momento arriba o toca a alguien en el grafo.</p><div class="ap-lbl">Momentos</div><div class="ap-chips">${D.M.map(m => `<button class="ap-chip" data-mm="${m.id}">${esc(m.t)}</button>`).join('')}</div>
            <div class="ap-lbl">Cuatro nudos lo atan todo</div><ul><li><b>Vadilek:</b> mentor de los villanos, tío de Enge, asesino de las familias de Yakza y Cerwyl.${tg('N')}</li><li><b>Habren:</b> padre secreto de Yakza y Seliera, jefe de Cemira.${tg('N')}</li><li><b>Hathsin:</b> Handal, Cadme, Preece, Roben y Hosk coincidieron en los Pozos; Roben y Hosk reaparecen en el cap. 1.${tg('N')}</li><li><b>Los Buvidas:</b> los mellizos vendieron al abuelo de Greux a Vadilek, que lo mató con un clavo; su cinc lo lleva hoy Duvall.${tg('N')}</li></ul>
            <div class="ap-lbl">El villano de cada PJ (todos de la Élite)</div><ul><li><b>Yakza:</b> Habren.</li><li><b>Seliera:</b> Cemira.</li><li><b>Greux:</b> Silia y Caridus.</li><li><b>Handal:</b> Triss Urbain.</li><li><b>Varek:</b> Yestal Haught.</li><li><b>Cerwyl:</b> Duvall Haught.</li></ul>`;
        } else {
          const m = MI[mom], act = [...activos()].filter(id => NI[id] && !PJS.includes(id));
          h = `<h3>${esc(m.t)}</h3><p class="ap-meta">${esc(m.d)} · ${esc(m.p)}</p><ul>${m.s.map(x => `<li>${esc(x[0])}${tg(x[1])}</li>`).join('')}</ul><div class="ap-lbl">Quién importa aquí</div><div class="ap-chips">${act.map(id => `<button class="ap-chip" data-p="${id}">${esc(NI[id][1])}</button>`).join('')}</div>`;
        }
      } else if (D.PJH[sel]) {
        const d = D.PJH[sel], rel = D.P.filter(p => p[8][sel]);
        const orden = d[1].slice().sort((a, b) => D.M.findIndex(m => m.id === a[0]) - D.M.findIndex(m => m.id === b[0]));
        h = `${volver}<h3>${esc(d[0])}</h3><p class="ap-meta">${esc(d[2])}</p>${evs(orden)}<div class="ap-lbl">PNJs ligados</div><div class="ap-pjs">${rel.map(p => `<i><b>${esc(p[1])}:</b> ${esc(p[8][sel])}</i>`).join('')}</div>`;
      } else if (PI[sel]) {
        const p = PI[sel];
        h = `${volver}<h3>${esc(p[1])}${tg(p[5])}</h3><p class="ap-meta">${esc(p[2])} · ${esc(p[3])}${p[4].length ? ' · ' + p[4].map(x => esc(D.L[x])).join(', ') : ''}</p>${p[6] ? `<p class="ap-how">${esc(p[6])}</p>` : ''}${mom && !p[7].some(e => e[0] === mom) ? `<p class="ap-meta">No sale en «${esc(MI[mom].t)}».</p>` : ''}${evs(p[7])}${Object.keys(p[8]).length ? `<div class="ap-lbl">Con los PJs</div><div class="ap-pjs">${Object.entries(p[8]).map(([k, v]) => `<i><b>${esc(nomPJ(k))}:</b> ${esc(v)}</i>`).join('')}</div>` : ''}`;
      } else if (D.EX[sel]) {
        const x = D.EX[sel];
        h = `${volver}<h3>${esc(x[0])}${tg(x[3])}</h3><p>${esc(x[1])}</p>`;
      } else {
        const n = NI[sel];
        h = `${volver}<h3>${esc(n[1])}</h3><p class="ap-meta">${esc(n[2])}</p>`;
      }
      side.innerHTML = h;
    }

    function dibujar() {
      const act = activos(), grp = estado.grupo ? new Set(GN[estado.grupo]) : null, texto = estado.q.trim().toLowerCase(), sel = estado.sel;
      const vis = n => (!act || act.has(n)) && (!grp || grp.has(n));
      let vec = null;
      if (sel) { vec = new Set([sel]); D.E.forEach(e => { if (e[0] === sel) vec.add(e[1]); if (e[1] === sel) vec.add(e[0]); }); }
      svg.querySelectorAll('.n').forEach(x => {
        const id = x.dataset.id, p = PI[id];
        x.classList.toggle('off', !(vec ? vec.has(id) : vis(id)));
        x.classList.toggle('sel', id === sel);
        const txt = texto && (NI[id][1] + ' ' + NI[id][2] + ' ' + (p ? p[2] + ' ' + p[6] + ' ' + p[7].map(e => e[1]).join(' ') + ' ' + p[4].map(l => D.L[l]).join(' ') : '')).toLowerCase();
        x.classList.toggle('match', !!(texto && txt.includes(texto)));
      });
      svg.querySelectorAll('.e').forEach(x => {
        const a = x.dataset.a, b = x.dataset.b, on = sel ? (a === sel || b === sel) : (vis(a) && vis(b));
        x.classList.toggle('off', !on); x.classList.toggle('on', !!sel && on);
      });
      root.querySelectorAll('.ap-track button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === estado.mom));
      root.querySelectorAll('.ap-pjb').forEach(b => b.setAttribute('aria-pressed', b.dataset.pj === sel));
      ficha();
    }
    const elegir = id => {
      estado.sel = estado.sel === id ? null : id; dibujar();
      if (estado.sel && matchMedia('(max-width: 1000px)').matches) side.scrollIntoView({ block: 'start' });
    };

    svg.addEventListener('click', e => { const n = e.target.closest('.n'); if (n) elegir(n.dataset.id); else { estado.sel = null; dibujar(); } });
    svg.addEventListener('keydown', e => { const n = e.target.closest('.n'); if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); elegir(n.dataset.id); } });
    root.querySelector('.ap-track').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { estado.mom = b.dataset.m; dibujar(); } });
    root.querySelector('.ap-tools').addEventListener('click', e => { const b = e.target.closest('[data-pj]'); if (b) elegir(b.dataset.pj); });
    side.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.back !== undefined) estado.sel = null;
      else if (b.dataset.p) estado.sel = b.dataset.p;
      else if (b.dataset.mm) estado.mom = b.dataset.mm;
      dibujar();
    });
    q.addEventListener('input', () => { estado.q = q.value; dibujar(); });
    q.addEventListener('keydown', e => { if (e.key === 'Enter') { const m = svg.querySelector('.n.match'); if (m) elegir(m.dataset.id); } });
    fg.addEventListener('input', () => { estado.grupo = fg.value; dibujar(); });
    dibujar();
  }

  AP.montar = function (el) {
    const app = g.CosmereApp || {};
    if (!app.DJ) { el.innerHTML = '<section class="ap"><p class="empty">Estos apuntes son solo para la DJ. Activa el Modo DJ abriendo la página con <code>?dj=1</code>.</p></section>'; return; }
    el.innerHTML = '<section class="ap"><p class="muted">Cargando apuntes…</p></section>';
    cargar().then(() => { if (el.isConnected) pintar(el); }, err => { el.innerHTML = `<section class="ap"><p class="empty">${esc(err.message)}</p></section>`; });
  };
})(window);
