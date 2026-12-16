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
  // ---------------- Poderes nacientes (regla de la casa, acordada con Isma el 2026-12-16)
  // Hasta completar la meta de nacido del metal de un poder solo se tiene su versión naciente. El Manual solo habla de
  // efectos narrativos; aquí el naciente es el poder completo a 0 grados (fila 0 de «Progresión de las artes metálicas»),
  // con un solo objetivo, sin mantenerlo y sin talentos. Encaja con los ejemplos de Hope in Ashes (Lark, Joss, Korril).
  // `a` activación como en los poderes ('1', '2', 'r', '0' = sin acción); `e` efecto; `c` idea de Complicación;
  // `x` qué recorta frente al poder completo o a qué prestar atención.
  PJ.NACIENTES_REGLA = {
    alomancia: 'Usas el poder completo a 0 grados: límite 1 (cada uso gasta exactamente 1 punto de Investidura; lo que es gratis sigue siéndolo), dado de artes metálicas 1 sin tirada, alcance 3 m y duración mínima (hasta el final de tu siguiente turno). Necesitas al menos 1 punto de Investidura y no estar Desprovisto de ese poder.',
    feruquimia: 'Sin mente de metal ni cargas: tocar un objeto con bastante cantidad del metal cuenta como Decantar 1 carga a 0 grados (dura hasta el final de tu siguiente turno, dado 1), una vez por escena y metal. No puedes almacenar.',
    comun: 'Mismas acciones y pruebas que el poder completo, pero con un solo objetivo (los poderes de zona afectan a un personaje o solo a ti), sin poder mantenerlo y sin talentos hasta completar la meta de nacido del metal.',
  };
  PJ.NACIENTES_REQ = { alomancia: '1 Investidura por uso (lo gratis, gratis); no estar Desprovisto de ese poder', feruquimia: 'Tocar un objeto con bastante cantidad del metal; una vez por escena y metal' };
  PJ.NACIENTES_ACT = { 1: '1 acción', 2: '2 acciones', r: 'Reacción', 0: 'Sin acción' };
  const N = (a, e, c, x) => ({ a, e, c, x: x || '', r: a === 'r' });
  PJ.NACIENTES = {
    alomancia: {
      acero: N('1', 'Gratis: percibes las fuentes de metal a 3 m o menos hasta el final de tu siguiente turno. Empujón de acero con 1 Investidura: propulsas el objeto, o a ti, hasta 6 m. Lanzar una moneda: ataque de Alomancia contra la Defensa física que hace 1 de daño.', 'El metal sale con demasiada fuerza y rebota hacia ti o hacia un aliado.', 'Ver solo a 3 m y sin mantenerlo; 6 m de empujón; daño fijo de 1 en vez de 1d4.'),
      aluminio: N('1', 'Como el poder completo: tu Investidura cae a 0, acabas con los efectos Investidos que te afectan y quedas Desprovisto de tus otros poderes hasta el final de tu siguiente turno.', 'Quedas Desprovisto de tus otros poderes 1 ronda más.', 'Nada: el poder completo ya cuesta 1. Solo no se puede mantener.'),
      atium: N('1', 'No tiene versión naciente: se usa completo desde el principio (márcalo como desbloqueado). A 0 grados dura 1 ronda y alcanza 3 m.', 'Ves demasiado: una imagen confusa te distrae y pierdes 1 punto de concentración.', 'Nada: el atium no necesita la meta «Entrenar tu poder».'),
      bendaleo: N('2', 'Una burbuja de tiempo solo para ti: al final de la ronda tienes un turno extra con 2 acciones.', 'Aceleras demasiado y pierdes el equilibrio: quedas Desorientado hasta el final de tu siguiente turno.', 'Solo tú, no una burbuja de 4,5 m.'),
      bronce: N('1', 'Durante 1 ronda detectas cada gasto de Investidura y cada efecto Investido activo a 3 m o menos, y sabes de quién viene. Para saber qué metal quema, prueba de Alomancia CD 15 (1 acción).', 'Los pulsos te confunden: desventaja en tu siguiente prueba de Percepción.', '1 ronda y 3 m.'),
      cadmio: N('2', 'Una burbuja de tiempo sobre un solo personaje a 3 m o menos: recibe 2 puntos de demora.', 'La burbuja te atrapa a ti también: recibes 1 punto de demora.', 'Un personaje, no una burbuja de 4,5 m.'),
      cinc: N('2', 'Enciendes una emoción en un personaje a 3 m o menos hasta el final de tu siguiente turno. Si no quieres que lo note, prueba de Alomancia contra su Defensa espiritual. Si lo nota, puede resistirse gastando 1 punto de concentración.', 'La emoción se desboca y también afecta a un aliado cercano.', 'Un objetivo en vez de una zona Grande.'),
      cobre: N('1', 'Una nube de cobre solo sobre ti hasta el final de tu siguiente turno: ni el bronce ni otros sentidos Investidos te detectan a ti ni a tu alomancia.', 'La nube te hace destacar: quien te busque con alomancia o con Percepción obtiene una ventaja.', 'Solo te cubre a ti; 1 ronda.'),
      cromo: N('1', 'Tocas a un personaje u objeto Investido y pierde 1 punto de Investidura. Si se resiste, prueba de Alomancia contra su Defensa física.', 'El drenaje rebota y pierdes tú 1 punto de Investidura.', '1 en vez de 1d4.'),
      duraluminio: N('0', 'Antes de usar otro poder naciente, gastas toda tu Investidura en él: eliges el máximo de tamaño, alcance y objetivos, y tiras el dado de trama como indica el poder.', 'Pierdes el control del poder estallado (la DJ decide las consecuencias).', 'Es la única forma de que un poder naciente afecte a una zona.'),
      electro: N('1', 'Tiras 1 d20 y lo anotas como sombra de electro. Hasta el final de tu siguiente turno puedes usarla para sustituir el d20 de una prueba de un enemigo contra ti.', 'La sombra falla: un enemigo te obliga a repetir una de tus pruebas.', 'Una sola sombra y sin mantenerla.'),
      estano: N('1', 'Hasta el final de tu siguiente turno, Mejorado [Discernimiento +1] y todos tus sentidos sobrenaturales, con su vulnerabilidad. En un empeño, la DJ puede subir lo que está en juego en tus pruebas: con Oportunidad superas la siguiente automáticamente (Hope in Ashes).', 'Los sentidos te saturan y pierdes 1 punto de concentración.', '1 ronda y +1 como máximo.'),
      hierro: N('1', 'Gratis: percibes las fuentes de metal a 3 m o menos hasta el final de tu siguiente turno. Tirón de hierro con 1 Investidura: atraes un objeto que sientas, o te atraes tú hacia él, hasta 6 m. Para desarmar, prueba de Alomancia contra el Atletismo del objetivo.', 'El objeto llega demasiado rápido y te hace un rasguño o cae al suelo.', 'Ver solo a 3 m y sin mantenerlo; 6 m de tirón como máximo.'),
      laton: N('2', 'Aplacas una emoción en un personaje a 3 m o menos hasta el final de tu siguiente turno. Si no quieres que lo note, prueba de Alomancia contra su Defensa espiritual. Si lo nota, puede resistirse gastando 1 punto de concentración.', 'También se aplaca tu ánimo: desventaja en tu siguiente prueba de Intimidación o Liderazgo.', 'Un objetivo en vez de una zona Grande.'),
      nicrosil: N('r', 'Como el poder completo: provocas el estallido de un poder que alguien usa en tu cercanía, con prueba de Alomancia contra su Defensa física si se resiste.', 'El estallido te salpica y pierdes 1 punto de Investidura más.', 'Nada: el poder completo ya cuesta 1.'),
      oro: N('1', 'Creas 1 sombra de oro hasta el final de la escena. Al tocarla, ves por sus ojos y tiras el dado de trama como indica el poder.', 'La visión te desconcierta: quedas Desorientado hasta el final de tu turno.', 'Una sola sombra y sin mantenerla.'),
      peltre: N('1', 'Hasta el final de tu siguiente turno, Mejorado [Velocidad +1] y [Fuerza +1], e ignoras la penalización de Agotado.', 'Te tiemblan los músculos: desventaja en tu siguiente prueba de Agilidad.', '+1 como máximo y sin mantenerlo.'),
    },
    feruquimia: {
      acero: N('1', 'Mejorado [Velocidad +2] y el resto de efectos de Decantar velocidad hasta el final de tu siguiente turno.', 'Te pasas de velocidad y tropiezas: pierdes 1,5 metros de movimiento hasta el final de tu turno.'),
      aluminio: N('1', 'Tu Defensa espiritual sube 4 y resistirte a la influencia te cuesta 2 puntos de concentración menos hasta el final de tu siguiente turno.', 'Dudas de ti mismo: desventaja en tu siguiente prueba para resistirte a la influencia.'),
      atium: N('1', 'Rejuveneces una categoría de edad hasta el final de tu siguiente turno.', 'Tu aspecto se desajusta y un testigo lo nota.'),
      bendaleo: N('1', 'Quedas alimentado como con un día de comida y bebida, y la penalización de Agotado baja 2.', 'El hambre vuelve de golpe: pierdes 1 punto de concentración.', 'Una vez al día, no por escena.'),
      bronce: N('1', 'Recuperas salud y concentración como tras un descanso corto.', 'El sueño acumulado se te echa encima: pierdes 1 punto de concentración.', 'Una vez al día, no por escena: es el más fuerte.'),
      cadmio: N('1', 'No necesitas respirar y tus reacciones cuestan 1 punto de concentración menos hasta el final de tu siguiente turno.', 'Boqueas por la falta de aire: pierdes 1 punto de concentración.'),
      cinc: N('1', 'Mejorado [Intelecto +2] hasta el final de tu siguiente turno.', 'Se te agolpan los pensamientos: desventaja en tu siguiente prueba de Voluntad.'),
      cobre: N('1', 'Recuerdas con nitidez un dato relevante para la escena actual.', 'Un recuerdo ajeno o doloroso te nubla: desventaja en tu siguiente prueba cognitiva.', 'El poder completo necesita recuerdos guardados, que el naciente no tiene: se usa el ejemplo del Manual.'),
      cromo: N('1', 'Repites las caras en blanco del dado de trama y tus rangos de Oportunidad y Complicación se amplían en 2 hasta el final de tu siguiente turno.', 'La suerte se vuelve en tu contra: la DJ puede hacerte repetir una tirada con el dado de trama.'),
      duraluminio: N('1', 'Los efectos de Decantar Conexión hasta el final de tu siguiente turno.', 'La conexión es mutua: ese personaje también obtiene una ventaja contra ti.'),
      electro: N('1', 'Mejorado [Voluntad +2] y el resto de efectos de Decantar determinación hasta el final de tu siguiente turno.', 'Te obcecas y no puedes cambiar de objetivo hasta el final de tu turno.'),
      estano: N('1', 'Eliges un sentido: Mejorado [Discernimiento +2] y ventaja en las pruebas que no sean de ataque y dependan de él, hasta el final de tu siguiente turno.', 'El sentido se satura: quedas Desorientado hasta el final de tu turno.'),
      hierro: N('1', 'Pesas el doble, cuentas como un tamaño mayor y tus ataques cuerpo a cuerpo tienen ventaja hasta el final de tu siguiente turno.', 'Te hundes bajo tu propio peso: quedas Ralentizado hasta el final de tu turno.'),
      laton: N('1', 'Tu cuerpo se calienta: hasta el final de tu siguiente turno aguantas mejor el frío.', 'El calor se descontrola y te quema: sufres 1 de daño por energía.'),
      nicrosil: N('1', 'Notas si un objeto o personaje que tocas está Investido.', 'Te mareas: pierdes 1 punto de concentración.', 'El poder completo necesita un poder guardado, que el naciente no tiene: efecto narrativo.'),
      oro: N('1', 'Recuperas 1 de salud ahora y 1 al inicio de tu siguiente turno, y acabas con un efecto de enfermedad, droga o veneno.', 'La herida se cierra mal: sufres 1 de daño vital más adelante.', 'Dado 1 en vez de 1d4.'),
      peltre: N('1', 'Mejorado [Fuerza +2] y ventaja en las pruebas que no sean de ataque y usen Fuerza, hasta el final de tu siguiente turno.', 'Te tiemblan los músculos: desventaja en tu siguiente prueba de Agilidad.'),
    },
  };
  // Objeto de panel (como los de metales y bendiciones) con la versión naciente de un poder.
  PJ.panelNaciente = (arte, slug, nombre) => {
    const n = (PJ.NACIENTES[arte] || {})[slug];
    if (!n) return null;
    const A = arte === 'alomancia' ? 'Alomancia' : 'Feruquimia';
    return {
      etiqueta: 'Poder naciente', title: `${A} de ${nombre} (naciente)`, path: [A, 'Poderes nacientes'],
      facts: [['Arte', A], ['Metal', nombre], ['Activación', PJ.NACIENTES_ACT[n.a] || n.a], ['Base', 'Poder completo a 0 grados (regla de la casa)'], ['Requisito', PJ.NACIENTES_REQ[arte]]],
      body: ['## Efecto', n.e, ...(n.x ? ['## Frente al poder completo', n.x] : []), '## Si surge una Complicación (idea)', n.c,
        '## Regla', PJ.NACIENTES_REGLA.comun + ' ' + PJ.NACIENTES_REGLA[arte],
        'Al completar la meta de nacido del metal del poder, se usan sus reglas completas.'].join('\n'),
      href: 'index.html#/e/regla-poderes-nacientes',
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
