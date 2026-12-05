/* Reglas del Manual de Mistborn necesarias para la hoja de personaje (escritas a mano; los textos del libro mandan).
   Funciona en navegador (window.PJ) y en Node (vm con ctx.window = ctx). */
(function (g) {
  'use strict';
  const PJ = g.PJ = g.PJ || {};

  PJ.ATRIBUTOS = [
    { k: 'fuerza', n: 'Fuerza', a: 'FUE' },
    { k: 'velocidad', n: 'Velocidad', a: 'VEL' },
    { k: 'intelecto', n: 'Intelecto', a: 'INT' },
    { k: 'voluntad', n: 'Voluntad', a: 'VOL' },
    { k: 'discernimiento', n: 'Discernimiento', a: 'DIS' },
    { k: 'presencia', n: 'Presencia', a: 'PRE' },
  ];
  PJ.ATR = Object.fromEntries(PJ.ATRIBUTOS.map(a => [a.k, a]));

  PJ.HABILIDADES = {
    Atletismo: 'fuerza', 'Armamento pesado': 'fuerza',
    Agilidad: 'velocidad', 'Armamento ligero': 'velocidad', Hurto: 'velocidad', Sigilo: 'velocidad',
    Deducción: 'intelecto', Feruquimia: 'intelecto', Manufactura: 'intelecto', Medicina: 'intelecto', Saber: 'intelecto',
    Alomancia: 'voluntad', Disciplina: 'voluntad', Intimidación: 'voluntad',
    Percepción: 'discernimiento', Perspicacia: 'discernimiento', Supervivencia: 'discernimiento',
    Engaño: 'presencia', Liderazgo: 'presencia', Persuasión: 'presencia',
  };
  PJ.HAB_ARTES = ['Alomancia', 'Feruquimia'];

  PJ.DEFENSAS = [
    { k: 'fisica', n: 'Defensa física', a: ['fuerza', 'velocidad'] },
    { k: 'cognitiva', n: 'Defensa cognitiva', a: ['intelecto', 'voluntad'] },
    { k: 'espiritual', n: 'Defensa espiritual', a: ['discernimiento', 'presencia'] },
  ];

  PJ.ASCENDENCIAS = {
    humana: { n: 'Humana', arbol: null, auto: [], extraNivel1: true },
    kandra: { n: 'Kandra', arbol: 'ascendencia-kandra', auto: ['talento-forma-natural-principal-de-kandra', 'talento-disfraz-kandra'], puntos: 6, sinNacidosDelMetal: true },
    koloss: { n: 'Sangre koloss', arbol: 'ascendencia-de-sangre-koloss', auto: ['talento-resistencia-koloss-principal-de-sangre-koloss'], maxCreacion: { fuerza: 4 }, maxAtributo: { fuerza: 1 } },
  };

  // Ascendencias por ámbito. `extraNivel1`: talento adicional ya en el nivel 1 (humana: de un camino heroico;
  // cantora: uno de los talentos de formas iniciales, junto a Cambiar de forma, que es automático).
  PJ.ASCENDENCIAS_STORMLIGHT = {
    humana: { n: 'Humana', arbol: null, auto: [], extraNivel1: true, origen: 'origen-stormlight-ascendencia-humana' },
    cantora: { n: 'Cantora', arbol: 'ascendencia-cantora', auto: ['talento-cambiar-de-forma-principal-de-cantor'], extraNivel1: true, restrN1: 'formas',origen: 'origen-stormlight-ascendencia-cantora' },
  };
  PJ.ASCENDENCIAS_AMB = { Mistborn: PJ.ASCENDENCIAS, Stormlight: PJ.ASCENDENCIAS_STORMLIGHT };
  PJ.AMBITOS = {
    Mistborn: { n: 'Mistborn', divisa: 'arquillas', Divisa: 'Arquillas' },
    Stormlight: { n: 'Stormlight', divisa: 'marcos', Divisa: 'Marcos' },
  };
  PJ.ambito = c => (PJ.AMBITOS[c && c.ambito] ? c.ambito : 'Mistborn');
  PJ.ascDe = c => { const T = PJ.ASCENDENCIAS_AMB[PJ.ambito(c)]; return T[c && c.ascendencia] || T.humana; };

  // Potencias de Roshar (habilidades que da el Primer Ideal de una orden radiante) y su atributo.
  PJ.POTENCIAS = {
    abrasion: { n: 'Abrasión', a: 'velocidad' }, adhesion: { n: 'Adhesión', a: 'presencia' }, cohesion: { n: 'Cohesión', a: 'voluntad' },
    division: { n: 'División', a: 'intelecto' }, gravitacion: { n: 'Gravitación', a: 'discernimiento' }, iluminacion: { n: 'Iluminación', a: 'presencia' },
    progresion: { n: 'Progresión', a: 'discernimiento' }, tension: { n: 'Tensión', a: 'fuerza' }, transformacion: { n: 'Transformación', a: 'voluntad' },
    transportacion: { n: 'Transportación', a: 'intelecto' },
  };
  PJ.POTENCIA_POR_NOMBRE = Object.fromEntries(Object.entries(PJ.POTENCIAS).map(([k, v]) => [v.n, k]));
  // Escalado de potencias (capítulo 6): grados -> dado y tamaño máximo.
  PJ.escaladoPotencia = grados => {
    const t = [['—', '—'], ['d4', 'Pequeño (0,75 m)'], ['d6', 'Mediano (1,5 m)'], ['d8', 'Grande (3 m)'], ['d10', 'Enorme (4,5 m)'], ['d12', 'Gargantuesco (6 m)']];
    const [dado, tamano] = t[Math.max(0, Math.min(5, grados))];
    return { dado, tamano };
  };
  PJ.IDEALES = ['Primer', 'Segundo', 'Tercer', 'Cuarto'];

  PJ.BENDICIONES = {
    consciencia: { n: 'Bendición de la Consciencia', atr: { discernimiento: 2 }, max: { discernimiento: 2 } },
    potencia: { n: 'Bendición de la Potencia', atr: { fuerza: 1, velocidad: 1 }, max: { fuerza: 1, velocidad: 1 } },
    presencia: { n: 'Bendición de la Presencia', atr: { intelecto: 1, presencia: 1 }, max: { intelecto: 1, presencia: 1 } },
    estabilidad: { n: 'Bendición de la Estabilidad', atr: { voluntad: 2 }, max: { voluntad: 2 } },
    fortaleza: { n: 'Bendición de la Fortaleza', desvio: 1 },
  };

  // Habilidad gratuita por camino inicial (la de los caminos con efecto en los datos se completa en el motor).
  PJ.HAB_INICIAL = {
    agente: 'Perspicacia', cazador: 'Percepción', enviado: 'Disciplina', erudito: 'Saber', guerrero: 'Atletismo', lider: 'Liderazgo',
    brumoso: 'Alomancia', 'nacido-de-la-bruma': 'Alomancia', feruquimista: 'Feruquimia', ferrin: 'Feruquimia', nacidoble: 'Disciplina',
  };
  // Habilidades de arte que añade el talento principal de cada camino de nacido del metal (1 grado gratuito).
  PJ.HAB_PRINCIPAL = {
    brumoso: ['Alomancia'], 'nacido-de-la-bruma': ['Alomancia'], feruquimista: ['Feruquimia'], ferrin: ['Feruquimia'], nacidoble: ['Alomancia', 'Feruquimia'],
  };
  PJ.CAMINOS_HEROICOS = ['agente', 'cazador', 'enviado', 'erudito', 'guerrero', 'lider'];
  PJ.CAMINOS_METAL = ['brumoso', 'nacido-de-la-bruma', 'feruquimista', 'ferrin', 'nacidoble'];
  // Cuántos poderes elige el jugador al empezar con cada camino de nacido del metal.
  PJ.PODERES_INICIALES = {
    brumoso: { alomancia: 1, feruquimia: 0 },
    'nacido-de-la-bruma': { alomancia: 'todos', feruquimia: 0 },
    feruquimista: { alomancia: 0, feruquimia: 'todos' },
    ferrin: { alomancia: 0, feruquimia: 1 },
    nacidoble: { alomancia: 1, feruquimia: 1 },
  };
  PJ.PAREJAS_METALES = [['acero', 'hierro'], ['peltre', 'estano'], ['laton', 'cinc'], ['bronce', 'cobre'], ['cadmio', 'bendaleo'], ['oro', 'electro'], ['cromo', 'nicrosil'], ['duraluminio', 'aluminio']];

  // Culturas (pericias culturales) por era: 0 = ambas.
  PJ.CULTURAS_ERA = {
    Skaa: 1, Luthadel: 1, 'Dominios Interiores': 1, 'Dominio de Terris': 1,
    Elendel: 2, 'Dominios Exteriores': 2, 'Sangre koloss': 2, Malwish: 2, 'Ciudades exteriores': 2, Áridos: 2, 'Enclaves terrisanos': 2,
  };

  // --- Progreso ---
  PJ.rango = n => (n <= 5 ? 1 : n <= 10 ? 2 : n <= 15 ? 3 : n <= 20 ? 4 : 5);
  PJ.gradoMaximo = rango => [0, 2, 3, 4, 5, 5][rango];
  PJ.subidasAtributo = nivel => Math.floor(Math.min(nivel, 18) / 3);
  PJ.gradosTotales = (nivel, elecciones21) => 4 + 2 * (Math.min(nivel, 20) - 1) + (elecciones21 || []).filter(x => x === 'grado').length;
  PJ.saludBase = (nivel, fue) => {
    const cl = (x, a, b) => Math.max(a, Math.min(b, x));
    const gana = 10 + 5 * (Math.min(nivel, 5) - 1) + 4 * cl(nivel - 5, 0, 5) + 3 * cl(nivel - 10, 0, 5) + 2 * cl(nivel - 15, 0, 5) + Math.max(nivel - 20, 0);
    const veces = (nivel >= 1) + (nivel >= 6) + (nivel >= 11) + (nivel >= 16);
    return gana + fue * veces;
  };
  PJ.talentosAscendenciaExtra = (nivel, asc) => {
    const base = (asc && typeof asc === 'object' ? asc.extraNivel1 : asc === 'humana') ? 1 : 0;
    return base + [6, 11, 16, 21].filter(n => nivel >= n).length;
  };
  // Formas de cantor entre las que se elige el talento adicional de nivel 1 de la ascendencia cantora.
  PJ.FORMAS_INICIALES_CANTOR = ['talento-formas-de-delicadeza', 'talento-formas-de-determinacion', 'talento-formas-de-sabiduria'];
  // Huecos de talento de la ascendencia, uno por talento extra (mismo número que talentosAscendenciaExtra).
  // Cada hueco es { texto, arboles | talentos } (manual, «Talentos adicionales de ascendencia»).
  PJ.huecosAscendencia = (nivel, asc) => {
    const out = [];
    if (asc && asc.extraNivel1) {
      out.push(asc.restrN1 === 'formas'
        ? { texto: 'un talento de formas iniciales (delicadeza, determinación o sabiduría)', talentos: PJ.FORMAS_INICIALES_CANTOR }
        : { texto: 'un talento de un camino heroico', arboles: PJ.CAMINOS_HEROICOS });
    }
    for (const n of [6, 11, 16, 21]) {
      if (nivel < n) continue;
      // en todos los rangos: del árbol propio de la ascendencia (si lo tiene) o de un camino heroico
      out.push(asc && asc.arbol
        ? { texto: `un talento del árbol de ${asc.n.toLowerCase()} o de un camino heroico`, arboles: [asc.arbol, ...PJ.CAMINOS_HEROICOS] }
        : { texto: 'un talento de un camino heroico', arboles: PJ.CAMINOS_HEROICOS });
    }
    return out;
  };
  PJ.talentosLibres = (nivel, elecciones21) => (Math.min(nivel, 20) - 1) + (elecciones21 || []).filter(x => x === 'talento').length;

  const tabla = (filas, v) => { for (const [min, val] of filas) if (v >= min) var r = val; return r; };
  PJ.movimiento = vel => tabla([[0, 6], [1, 7.5], [3, 9], [5, 12], [7, 18], [9, 24]], vel);
  PJ.sentidos = dis => tabla([[0, '1,5 m'], [1, '3 m'], [3, '6 m'], [5, '15 m'], [7, '30 m'], [9, 'Sin límite']], dis);
  PJ.dadoRecuperacion = vol => tabla([[0, 'd4'], [1, 'd6'], [3, 'd8'], [5, 'd10'], [7, 'd12'], [9, 'd20']], vol);
  PJ.levantamiento = fue => tabla([[0, 50], [1, 100], [3, 250], [5, 500], [7, 2500], [9, 5000]], fue);
  PJ.carga = fue => PJ.levantamiento(fue) / 2;
  PJ.conexiones = pre => tabla([[0, '1 año'], [1, '50 días'], [3, '5 días'], [5, '1 día'], [7, '1 hora'], [9, 'Tu reputación te precede']], pre);

  // Artes metálicas: grados en la habilidad -> límite / dado / alcance.
  PJ.arteMetalica = grados => {
    const t = [['1 sin tirada', 3], ['d4', 6], ['d6', 12], ['d8', 24], ['d10', 48], ['d12', 96]];
    const g = Math.max(0, grados);
    const [dado, alcance] = g >= 6 ? ['d20', 192] : t[g];
    const limite = g >= 6 ? g : Math.max(1, g);
    return { limite, dado, alcance };
  };
  PJ.cargasFeruquimia = grados => 2 + Math.max(0, grados);

  // Recompensas al empezar en niveles superiores (capítulo 13): { arquillas por era, rangos de recompensa }.
  PJ.recompensasInicio = (nivelInicial, era, ambito) => {
    if (nivelInicial <= 1) return null;
    const r = PJ.rango(nivelInicial);
    const tabla = {
      1: { ar: [100, 200], rec: { 1: 1 } },
      2: { ar: [500, 1000], rec: { 1: 2, 2: 1 } },
      3: { ar: [1000, 2000], rec: { 1: 2, 2: 1, 3: 1 } },
      4: { ar: [2500, 5000], rec: { 1: 2, 2: 1, 3: 1, 4: 1 } },
      5: { ar: [2500, 5000], rec: { 1: 2, 2: 1, 3: 1, 4: 1 } },
    }[r];
    // Stormlight usa la misma escala que la Era 2 de Mistborn (200 / 1.000 / 2.000 / 5.000 marcos)
    return { arquillas: tabla.ar[era === 2 || ambito === 'Stormlight' ? 1 : 0], recompensas: tabla.rec };
  };
  // ---------------- Poderes nacientes (Manual de Mistborn, «Poderes nacientes»)
  // Hasta completar la meta de nacido del metal de un poder solo se tiene su versión naciente: efectos pequeños y narrativos, a discreción de la DJ.
  // `e` efecto; `c` idea de Complicación (activación accidental); `r` se usa como reacción; `of` true = ejemplo de la tabla del libro,
  // false = propuesta de esta herramienta (el libro no la da y conviene validarla con la DJ).
  PJ.NACIENTES_REGLA = {
    alomancia: 'Necesitas al menos 1 punto de Investidura y no estar Desprovisto de ese poder. A discreción de la DJ, usarlo puede costar 1 punto de Investidura.',
    feruquimia: 'Debes tocar un objeto con una concentración significativa del metal (no hace falta una mente de metal). No permite almacenar ni decantar cargas.',
    comun: 'Se activa como Elección consciente (acción Usar una habilidad con Alomancia o Feruquimia), como Esfuerzo instintivo (gastando Oportunidad) o como Activación accidental (una Complicación).',
  };
  const N = (e, c, of, r) => ({ e, c, of, r: !!r });
  PJ.NACIENTES = {
    alomancia: {
      acero: N('Empujas un objeto metálico suelto, de tamaño Pequeño o menor y a 3 metros o menos, para apartarlo de ti o lanzarlo en línea recta.', 'El metal sale con demasiada fuerza y rebota hacia ti o hacia un aliado.', false),
      aluminio: N('Anulas un efecto Investido menor que actúe sobre ti (a discreción de la DJ) y pierdes 1 punto de Investidura.', 'Quedas Desprovisto de tus otros poderes durante 1 ronda.', false),
      atium: N('Ves un instante del futuro inmediato de un personaje situado a 3 metros o menos: obtienes una ventaja en tu próxima prueba contra él antes del final de tu siguiente turno.', 'Ves demasiado: una imagen confusa te distrae y pierdes 1 punto de concentración.', false),
      bendaleo: N('Te aceleras por un instante y obtienes una acción adicional en combate, o contribuyes más en otra escena.', 'Aceleras demasiado y pierdes el equilibrio: quedas Desorientado hasta el final de tu siguiente turno.', true),
      bronce: N('Notas durante 1 ronda si alguien gasta Investidura o quema metales en un radio de 9 metros, sin saber quién.', 'Los pulsos te confunden: desventaja en tu siguiente prueba de Percepción.', false),
      cadmio: N('Ralentizas el tiempo en torno a un objeto o proyectil pequeño situado a 3 metros o menos durante 1 ronda: avanza o cae a la mitad de velocidad.', 'La burbuja te atrapa a ti también: tu valor de movimiento se reduce a la mitad hasta el final de tu turno.', false),
      cinc: N('Inflamas las emociones de un personaje situado a 3 metros o menos durante 1 ronda.', 'La emoción se desboca y también afecta a un aliado cercano.', true),
      cobre: N('No puedes verte afectado por la alomancia emocional durante 1 ronda.', 'La nube te hace destacar: quien te busque con alomancia o con Percepción obtiene una ventaja.', true),
      cromo: N('Tocas a un personaje y haces que pierda 1 punto de Investidura.', 'El drenaje rebota y pierdes tú 1 punto de Investidura.', true),
      duraluminio: N('Al usar otro poder naciente, haces que su efecto sea el máximo posible. Después quedas Desprovisto de ese poder hasta el final de tu siguiente turno.', 'El estallido se descontrola y te cuesta 1 punto de Investidura.', false),
      electro: N('Sientes una sombra del futuro inmediato: una vez durante 1 ronda, haces que un enemigo repita la tirada de una prueba que te haga.', 'La sombra falla: un enemigo te obliga a repetir una de tus pruebas.', false),
      estano: N('Uno de tus sentidos se vuelve sobrenatural durante 1 ronda.', 'El sentido se satura: quedas Desorientado hasta el final de tu turno.', true),
      hierro: N('Tiras de un objeto metálico situado a 3 metros o menos para que llegue a tu mano.', 'El objeto llega demasiado rápido y te hace un rasguño o cae al suelo.', true),
      laton: N('Aplacas una emoción menor (nervios, impulsividad) de un personaje situado a 3 metros o menos durante 1 ronda; puede resistirse gastando 1 punto de concentración.', 'También se aplaca tu ánimo: desventaja en tu siguiente prueba de Intimidación o Liderazgo.', false),
      nicrosil: N('Tocas a un personaje que esté usando un poder alomántico y lo agotas de golpe: queda Desprovisto de ese poder hasta el final de su siguiente turno (prueba de Alomancia contra su Defensa física).', 'El estallido te salpica y pierdes 1 punto de Investidura.', false, true),
      oro: N('Atisbas una versión alternativa de ti mismo: la DJ te da un dato útil sobre tu pasado o sobre una decisión que podrías haber tomado.', 'La visión te desconcierta: quedas Desorientado hasta el final de tu turno.', false),
      peltre: N('Durante 1 ronda ignoras la penalización de Agotado y reduces en 1 el daño por impacto que sufras.', 'Te tiemblan los músculos: desventaja en tu siguiente prueba de Agilidad.', false),
    },
    feruquimia: {
      acero: N('Durante 1 ronda, tu valor de movimiento aumenta en 3 metros.', 'Te pasas de velocidad y tropiezas: pierdes 1,5 metros de movimiento hasta el final de tu turno.', false),
      aluminio: N('Durante 1 ronda, tu Defensa espiritual aumenta en 2 frente a efectos de influencia.', 'Dudas de ti mismo: desventaja en tu siguiente prueba para resistirte a la influencia.', false),
      atium: N('Aparentas por un instante más o menos edad de la que tienes: obtienes una ventaja en una prueba de Engaño para pasar por alguien de otra edad.', 'Tu aspecto se desajusta y un testigo lo nota.', false),
      bendaleo: N('De pronto te sientes saciado. Si estás Agotado, reduces en 1 la penalización de ese estado.', 'El hambre vuelve de golpe: pierdes 1 punto de concentración.', true),
      bronce: N('Tu cuerpo espanta el sueño un instante: recuperas 1 punto de concentración.', 'El sueño acumulado se te echa encima y pierdes 1 punto de concentración.', false),
      cadmio: N('No necesitas respirar durante 1 minuto.', 'Boqueas por la falta de aire: pierdes 1 punto de concentración.', false),
      cinc: N('Tu mente se agiliza un instante: obtienes una ventaja en la siguiente prueba de Intelecto que hagas durante 1 ronda.', 'Se te agolpan los pensamientos: desventaja en tu siguiente prueba de Voluntad.', false),
      cobre: N('Recuerdas vívidamente un dato relevante para la escena actual.', 'Un recuerdo ajeno o doloroso te nubla: desventaja en tu siguiente prueba cognitiva.', true),
      cromo: N('Cuando saques una cara en blanco en el dado de trama, puedes volver a tirarlo.', 'La suerte se vuelve en tu contra: la DJ puede hacerte repetir una tirada con el dado de trama.', true),
      duraluminio: N('Conectas con un personaje al que puedes tocar o mirar a los ojos: obtienes una ventaja en una prueba de Persuasión o Liderazgo contra él.', 'La conexión es mutua: ese personaje también obtiene una ventaja contra ti.', false),
      electro: N('Durante 1 ronda, te cuesta 1 punto de concentración menos resistirte a la influencia.', 'Te obcecas y no puedes cambiar de objetivo hasta el final de tu turno.', false),
      estano: N('Agudizas un sentido durante 1 ronda: obtienes una ventaja en una prueba de Percepción que dependa de él.', 'El sentido se satura: quedas Desorientado hasta el final de tu turno.', false),
      hierro: N('Te vuelves más pesado momentáneamente, ignorando el intento de un enemigo de usar Empujar contra ti.', 'Te hundes bajo tu propio peso: quedas Ralentizado hasta el final de tu turno.', true, true),
      laton: N('Almacenas calor por instinto. Durante 1 ronda, reduces en 1 cualquier daño por energía que sufras.', 'El calor se descontrola y te quema: sufres 1d4 de daño por energía.', true, true),
      oro: N('Tras sufrir un impacto aparentemente grave, te recuperas y recobras 1d6 de salud.', 'La herida se cierra mal: sufres 1d4 de daño vital más adelante.', true),
      peltre: N('Tus músculos se hinchan. Durante 1 ronda, obtienes una ventaja en las pruebas que no sean de ataque y que usen el atributo Fuerza.', 'Te tiemblan los músculos: desventaja en tu siguiente prueba de Agilidad.', true),
    },
  };
  // Objeto de panel (como los de metales y bendiciones) con la versión naciente de un poder.
  PJ.panelNaciente = (arte, slug, nombre) => {
    const n = (PJ.NACIENTES[arte] || {})[slug];
    if (!n) return null;
    const A = arte === 'alomancia' ? 'Alomancia' : 'Feruquimia';
    return {
      etiqueta: 'Poder naciente', title: `${A} de ${nombre} (naciente)`, path: [A, 'Poderes nacientes'],
      facts: [['Arte', A], ['Metal', nombre], ['Uso', n.r ? 'Reacción' : 'Acción'], ['Origen', n.of ? 'Ejemplo del Manual' : 'Propuesta (no figura en el Manual)'], ['Requisito', PJ.NACIENTES_REGLA[arte]]],
      body: ['## Efecto', n.e, '## Si surge una Complicación (idea)', n.c, '## Cómo se activa', PJ.NACIENTES_REGLA.comun,
        'Los efectos nacientes son siempre menores que los del poder completo y quedan a discreción de la DJ. Al completar la meta de nacido del metal del poder, se sustituyen por sus reglas completas.'].join('\n'),
      href: 'index.html#/e/regla-poderes-nacientes',
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
