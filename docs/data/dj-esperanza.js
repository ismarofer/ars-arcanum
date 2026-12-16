/* Adversarios de «Esperanza en las cenizas» (Hope in Ashes, caja de inicio de Mistborn, apéndice A). Solo Modo DJ.
   Escrito a mano (no lo genera nada): se carga después de data/dj.js y añade sus entradas a DATA_DJ con el mismo formato.
   Solo van los que no estaban ya: plebeyo, estafador, soldado de guarnición, guardaespaldas e informador del libro son
   idénticos a los de la Guía de Scadrial. Las fichas van traducidas del inglés; glifos de acción: 0 libre, 1-3 acciones, r reacción. */
(function (g) {
  'use strict';
  const LIBRO = 'Esperanza en las cenizas';
  const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // a: { nombre, rol, tamano, def: [fue, defFis, vel, int, defCog, vol, dis, defEsp, pre], salud: [media, min, max], conc, inv, desvio,
  //      mov, sentidos, hab: [fis, cog, esp, artes], rasgos: [[n, t]], acciones: [[glifo, n, t]], tacticas }
  function entrada(a) {
    const [fue, def_fis, vel, int, def_cog, vol, dis, def_esp, pre] = a.def;
    const nom = a.acciones.map(([, n]) => n.replace(/:.*/, '').replace(/\s*\(Coste:[^)]*\)/, ''));
    const body = [`${a.nombre}. ${a.rol} de rango 1. ${a.tamano || 'Humanoide Mediano'}.`]
      .concat(a.rasgos.map(([n, t]) => `${n}. ${t}`))
      .concat(a.acciones.map(([c, n, t]) => `${c} ${n}. ${t}`))
      .concat([a.tacticas]).join('\n\n');
    const hab_esp = a.hab[2] + (a.hab[3] ? ' Habilidades de artes metálicas: ' + a.hab[3] : '');
    return {
      cat: 'adversario', title: a.nombre, path: [LIBRO, 'Apéndice A Adversarios'], body,
      f: {
        rol: a.rol, rango: 1, tamano: a.tamano || 'Humanoide Mediano', fue, def_fis, vel, int, def_cog, vol, dis, def_esp, pre,
        salud: a.salud[0], salud_min: a.salud[1], salud_max: a.salud[2], concentracion: a.conc, investidura: a.inv || 0, desvio: a.desvio || 0,
        movimiento: a.mov, sentidos: a.sentidos || '3 m (vista)', hab_fis: a.hab[0], hab_cog: a.hab[1], hab_esp,
        rasgos: a.rasgos.map(([n]) => n), acciones: nom, fuente: LIBRO,
      },
      x: {
        rasgos: a.rasgos.map(([n, t]) => ({ n, t })),
        acciones: a.acciones.map(([c, n, t], i) => ({ c, t: `${n}. ${t}`, n: nom[i] })),
        tacticas: a.tacticas, raw: '',
      },
      id: 'adversario-' + slug(a.nombre), ambientacion: 'Mistborn', libro: LIBRO,
    };
  }

  const SECUAZ = n => ['Secuaz', `El ${n} es derrotado inmediatamente cuando sufre una lesión y sus ataques no pueden provocar impactos críticos.`];
  const QUEMAR_LATON = q => `${q.Suj} elige una emoción y uno o más objetivos en una zona Grande (3 metros) situada a 12 metros o menos, y hace una prueba de Alomancia contra la Defensa espiritual de cada uno. Si tiene éxito, la emoción elegida es aplacada en ese objetivo, influyéndolo para que actúe en consonancia con ella hasta el final de su siguiente turno. Antes de que este efecto termine, ${q.suj} puede mantenerlo sobre todos los objetivos afectados en esa zona gastando 1 o más puntos de Investidura como 0. Un objetivo afectado puede resistirse como 0, gastando una cantidad de concentración igual a la Investidura gastada al Quemar latón (en lugar del coste habitual para resistirse a la influencia). Tras hacerlo, ignora sus emociones alteradas hasta el inicio de su siguiente turno.`;
  const INFORMADO = n => [
    ['Informado', `Tira el dado de trama antes de cada escena. Con Oportunidad, el ${n} conoce información útil para los PJs. Con Complicación, el ${n} tiene información comprometedora sobre uno de los PJs.`],
    ['Bien conectado', `El ${n} obtiene una ventaja en las pruebas relacionadas con los lugares y organizaciones que usa para recabar información (como la alta sociedad o los bajos fondos).`],
  ];

  const LISTA = [
    {
      nombre: 'Guardia de casa noble', rol: 'Secuaz', def: [1, 13, 2, 0, 11, 1, 2, 12, 0], salud: [11, 10, 12], conc: 3, desvio: 2, mov: '7,5 m',
      hab: ['Armamento ligero +3, Atletismo +2', 'Disciplina +3', 'Percepción +3'],
      rasgos: [SECUAZ('guardia'),
        ['Apresar en tándem', 'Después de que un guardia de casa noble impacte con un ataque, otro guardia de casa noble situado a 1,5 metros o menos del objetivo puede usar de inmediato la acción Agarrar como r.']],
      acciones: [
        ['1', 'Acometida: Lanza corta', 'Ataque +3, cercanía 1,5 m, 1d8 + 3 de daño por laceración.'],
        ['2', 'Avanzar en formación (Coste: 2 puntos de concentración)', 'El guardia y un aliado al que pueda influir situado a 1,5 metros o menos pueden moverse ambos hasta la mitad de su valor de movimiento sin provocar Acometidas reactivas.'],
      ],
      tacticas: 'Los guardias de casa noble luchan como una unidad coordinada y se apoyan en el número y la posición. Usan Apresar en tándem para inmovilizar rápido a un objetivo y concentran sus Acometidas con la lanza corta para rematarlo. Con Avanzar en formación se recolocan en grupo, presionan a los enemigos debilitados y les cierran la huida. (Esperanza en las cenizas: los guardias de la casa Haught que defienden el despacho de Duvall.)',
    },
    {
      nombre: 'Guardaespaldas buscador', rol: 'Rival', def: [3, 15, 2, 1, 14, 3, 2, 13, 1], salud: [24, 19, 29], conc: 5, inv: 4, desvio: 1, mov: '7,5 m',
      hab: ['Armamento ligero +4, Armamento pesado +5, Atletismo +5', 'Disciplina +4, Intimidación +5', 'Percepción +4, Perspicacia +3', 'Alomancia +5 (2 grados; bronce)'],
      rasgos: [['Aguantar la posición', 'El guardaespaldas buscador obtiene una ventaja en las pruebas para evitar quedar Tumbado. Además, antes de ser desplazado contra su voluntad, reduce ese movimiento en 1,5 metros.']],
      acciones: [
        ['1', 'Acometida: Espada lateral', 'Ataque +5, cercanía 1,5 m, 1d6 + 5 de daño por laceración. Si impacta, el objetivo sufre 1d6 de daño por laceración adicional si el guardaespaldas buscador se encuentra a 1,5 metros o menos de un aliado.'],
        ['1', 'Quemar bronce (Coste: 1 o 2 puntos de Investidura)', 'Hasta el final de la escena, el guardaespaldas buscador detecta lo siguiente a 12 metros o menos: ◆Cada vez que se gasta Investidura. ◆Cada efecto en curso alimentado por Investidura, como las acciones Quemar de los alomantes, incluso si esa Investidura se gastó antes de que usara esta acción. Siente la dirección general del origen de estos efectos. Mientras pueda detectarlos, también puede rastrear la ubicación exacta y la fuente de un número de efectos igual a la Investidura gastada. Puede hacer una prueba de Alomancia CD 15 como 1 para saber qué poder ha generado uno de los efectos que rastrea.'],
        ['2', 'Someter', 'El guardaespaldas buscador elige a un personaje Grande o de menor tamaño situado a 1,5 metros o menos y lo derriba, dejándolo Tumbado, y luego hace una prueba de Atletismo contra su Defensa física. Si tiene éxito, también puede dejar al objetivo Retenido hasta el final del siguiente turno del guardaespaldas buscador.'],
        ['0', 'Acortar distancias', 'Mientras esté a 9 metros o menos de un aliado, el guardaespaldas buscador puede usar la acción Moverse como 0 una vez por turno.'],
        ['r', 'Deber protector (Coste: 1 punto de concentración)', 'Antes de que un aliado situado a 1,5 metros o menos de él sea atacado, el guardaespaldas buscador pasa a ser el objetivo del ataque, como si estuviera en el espacio de ese aliado.'],
      ],
      tacticas: 'El guardaespaldas buscador es un brumoso de bronce: quema bronce para detectar a los alomantes que se acercan y anticiparse a las amenazas. Como todo guardaespaldas, es decidido y rápido, y se maneja bien en las distancias cortas. Usa Acortar distancias para llegar cuanto antes y luego Deber protector para mantener a salvo a su protegido; con Someter da a su protegido la ocasión de huir. Aguantar la posición hace que sea difícil sacarlo del combate o moverlo de donde tiene que estar. (Esperanza en las cenizas: Barns, el guardaespaldas de Avras en el puesto de las Grietas. Mientras Enge esté cerca con su nube de cobre, no nota a nadie quemar.)',
    },
    {
      nombre: 'Informador aplacador', rol: 'Rival', def: [0, 11, 1, 2, 14, 2, 2, 13, 1], salud: [22, 17, 26], conc: 4, inv: 4, mov: '7,5 m',
      hab: ['Armamento ligero +2, Sigilo +2', 'Deducción +4, Saber +4', 'Engaño +2, Percepción +4, Perspicacia +4, Persuasión +3', 'Alomancia +4 (2 grados; latón)'],
      rasgos: INFORMADO('informador aplacador'),
      acciones: [
        ['1', 'Acometida: Cuchillo', 'Ataque +2, cercanía 1,5 m o alcance 6/18 m, 1d4 + 2 de daño por laceración. Si impacta, el informador aplacador puede gastar 1 punto de concentración para infligir 2d4 de daño por laceración adicional.'],
        ['1', 'Regatear', 'Durante una conversación, el informador aplacador hace una prueba de Persuasión contra el personaje al que pueda influir que tenga la Defensa espiritual más alta. Si tiene éxito, los personajes de la conversación que elija el informador aplacador pierden 1 punto de concentración.'],
        ['2', 'Quemar latón (Coste: 1 o 2 puntos de Investidura)', QUEMAR_LATON({ Suj: 'El informador aplacador', suj: 'el informador aplacador' })],
      ],
      tacticas: 'Un alomante de latón amortigua con sutileza las emociones de quienes lo rodean y les empuja a actuar según esas emociones creyendo que la idea es suya. El informador aplacador puede aplacar la desconfianza para sacar información vital o la ira para calmar una negociación tensa, pero no siente las emociones: tiene que leerlas por medios corrientes. Prefiere usar lo que sabe para que la cosa no llegue a las manos y, si le obligan a pelear, se defiende con el cuchillo y busca ponerse a salvo. (Esperanza en las cenizas: Avras Teniert, noble de una casa menor al servicio del Ministerio, que aplaca la rebeldía en los barrios skaa. Lleva túnica gris y trenzas, y contrata a un guardaespaldas para entrar en los barrios conflictivos.)',
    },
    {
      nombre: 'Prelan Cemira', rol: 'Jefe', def: [1, 14, 3, 1, 14, 3, 2, 14, 2], salud: [55, 44, 66], conc: 5, inv: 4, desvio: 1, mov: '9 m',
      hab: ['Agilidad +5, Armamento ligero +5, Sigilo +4', 'Disciplina +5, Intimidación +5', 'Engaño +4, Percepción +3', 'Alomancia +5 (2 grados; acero)'],
      rasgos: [
        ['Jefe', 'Cemira puede jugar un turno rápido y un turno lento en cada ronda. Después de que un enemigo acabe un turno, puede gastar 1 punto de concentración para usar inmediatamente 1 o 0 adicional. Además, puede gastar 1 punto de concentración en su turno para eliminar un estado que le afecte.'],
        ['Juicio', 'Cuando un enemigo situado a 9 metros o menos de Cemira falla una prueba, ella recupera 1 punto de concentración.'],
      ],
      acciones: [
        ['1', 'Acometida: Daga de cristal envenenada', 'Ataque +5, cercanía 1,5 m o alcance 6/18 m, 1d4 + 5 de daño por laceración. Si impacta, el objetivo también queda Ralentizado hasta el final de su siguiente turno.'],
        ['1', 'Daga en la mano secundaria (Coste: 1 punto de concentración)', 'Cemira hace un ataque con la mano secundaria con su Daga de cristal envenenada.'],
        ['1', 'Lanzar moneda (Coste: 1 o 2 puntos de Investidura)', 'Ataque +5, alcance 6 m por cada punto de Investidura gastado, 1d6 + 5 de daño por golpe.'],
        ['1', 'Quemar acero', 'Hasta el final de la escena, Cemira siente todas las fuentes de metal no Investido y que no sea aluminio situadas a 12 metros o menos.'],
        ['1', 'Empujón de acero (Coste: 1 o 2 puntos de Investidura)', 'Cemira elige un objeto de metal que sienta con Quemar acero y mueve el objeto o a sí misma en línea recta alejándose del otro, hasta 6 metros por cada punto de Investidura gastado. Los objetos de menor tamaño se alejan de Cemira, mientras que ella se aleja de los objetos de su mismo tamaño o mayores; si un objeto está unido a otra cosa, eso cuenta para su tamaño. Puede usarse de forma creativa (por ejemplo, para desarmar enemigos o para que Cemira «vuele» distancias cortas). Para afectar así a un personaje reticente, Cemira debe superar una prueba de Alomancia contra la Defensa física del objetivo.'],
        ['3', 'Tormenta de dagas', 'Cemira lanza una lluvia de dagas. Hace una prueba de ataque de Armamento ligero contra la Defensa física de cada personaje que pueda sentir situado a 4,5 metros o menos, y le inflige 1d4 + 5 de daño por laceración.'],
        ['r', 'Reposicionarse (Coste: 1 punto de concentración)', 'Cuando un personaje entra en un espacio situado a 3 metros o menos de Cemira, ella puede moverse hasta su valor de movimiento. ◆Oportunidad: un enemigo puede gastar una Oportunidad para entorpecer el movimiento de Cemira, de modo que no pueda usar Empujón de acero ni Reposicionarse hasta el final de su siguiente turno. ◆Complicación: la DJ puede gastar una Complicación de la prueba de un enemigo para que Cemira use su Daga de cristal envenenada como r.'],
      ],
      tacticas: 'Prelan Cemira es una combatiente rápida y escurridiza que no deja de moverse. Como Jefe, juega un turno rápido y uno lento. Usa Reposicionarse para escapar del peligro y Empujón de acero para echarse encima de enemigos expuestos o aislados. Sus dagas de cristal envenenadas castigan a quien la ataca cuerpo a cuerpo, frenan la persecución y desaniman a acercarse. A distancia, acosa con Lanzar moneda a los objetivos vulnerables. Si la rodean, desata la Tormenta de dagas, se reposiciona y vuelve a atacar. (Prólogo de Legado: Cemira es en realidad nacida de la bruma y lo oculta. Añádele el módulo de alomancia de bronce para que note el oro de Seliera, y que siempre escape: al bajar a la mitad de salud, deja caer una moneda y desaparece en la bruma.)',
    },
    {
      nombre: 'Tristin', rol: 'Rival', def: [1, 14, 3, 1, 13, 2, 2, 15, 3], salud: [24, 20, 24], conc: 4, inv: 5, desvio: 1, mov: '9 m',
      hab: ['Agilidad +4, Armamento ligero +4', 'Disciplina +3', 'Engaño +5, Percepción +3, Persuasión +4', 'Alomancia +4 (2 grados; latón)'],
      rasgos: [['Grandes esperanzas', 'Tristin obtiene el estado Resuelto al inicio de una escena de combate.']],
      acciones: [
        ['1', 'Acometida: Arco corto', 'Ataque +4, alcance 24/96 m, 1d6 + 4 de daño por laceración.'],
        ['1', 'Ordenar', 'Tristin elige hasta dos aliados a los que pueda influir situados a 9 metros o menos. Cada uno puede moverse hasta su valor de movimiento como r y obtiene una ventaja en su siguiente prueba de ataque.'],
        ['2', 'Quemar latón (Coste: 1 o 2 puntos de Investidura)', QUEMAR_LATON({ Suj: 'Tristin', suj: 'Tristin' })],
        ['r', 'Cueste lo que cueste (Coste: 1 punto de concentración)', 'Cuando un ataque impacta a Tristin, puede obligar a un aliado situado a 1,5 metros o menos a recibir el daño en su lugar.'],
      ],
      tacticas: 'Tristin es un brumoso de latón (aplacador) y un manipulador que deja que otros peleen por él. Usa Ordenar para mandar a sus aliados al peligro mientras se queda junto a al menos uno de ellos para poder usar Cueste lo que cueste y desviarles el daño. Desde un lugar seguro apoya con su arco corto, disparando a los enemigos que ya están trabados con sus aliados. Cuando la cosa se tuerce, quema latón para aplacar a sus rivales e intentar rebajar la pelea, convenciéndolos de que bajen las armas y negocien. (Esperanza en las cenizas: el líder de la célula rebelde que cree tener el respaldo del Ministerio y trabaja para Cemira.)',
    },
    {
      nombre: 'Zull', rol: 'Rival', def: [1, 14, 3, 2, 13, 1, 2, 15, 3], salud: [20, 16, 24], conc: 3, inv: 5, mov: '9 m',
      hab: ['Armamento ligero +5, Hurto +5', 'Disciplina +3', 'Engaño +5, Percepción +4, Perspicacia +3, Persuasión +5', 'Alomancia +3 (2 grados; cobre)'],
      rasgos: [['Expresión inescrutable', 'Zull obtiene una bonificación a su Defensa espiritual igual a su modificador de Engaño contra pruebas para determinar si está mintiendo.']],
      acciones: [
        ['1', 'Acometida: Cuchillo', 'Ataque +5, cercanía 1,5 m o alcance 6/18 m, 1d4 + 5 de daño por laceración. Si impacta, Zull también puede Destrabarse como 0.'],
        ['1', 'Quemar cobre (Coste: 1 punto de Investidura)', 'Zull crea una nube de cobre centrada en sí mismo, que cubre una zona de hasta 3 metros de radio, con estos efectos: ◆Los poderes y sentidos Investidos (como un buscador que quema bronce) no pueden detectar la nube de cobre, ni detectar a través de ella a los personajes ni el uso de Investidura. ◆La mente y las emociones de Zull no pueden verse afectadas por efectos Investidos. ◆Los dos efectos anteriores se ignoran frente a efectos Investidos que cuesten al menos 6 puntos de Investidura (o un recurso similar, como cargas de mente de metal). La nube de cobre se mueve con Zull y dura hasta el final de la escena o hasta que la disipe en un turno posterior como 0.'],
        ['2', 'Confundir (Coste: 1 punto de concentración)', 'Zull hace una prueba de Engaño contra la Defensa espiritual de un objetivo al que pueda influir situado a 1,5 metros o menos. Si tiene éxito, apuñala al objetivo, infligiendo 1d4 + 10 de daño por laceración. Si falla, el objetivo pierde 1 punto de concentración.'],
        ['2', 'Venta engañosa', 'Zull elige hasta cinco objetivos a los que pueda influir situados a 9 metros o menos y hace una prueba de Persuasión contra sus Defensas espirituales. Si tiene éxito, cada objetivo pierde 2 puntos de concentración.'],
        ['r', 'Crear distracción (Coste: 1 punto de concentración)', 'Cuando un enemigo al que Zull pueda influir termina su turno a 1,5 m o menos de Zull o de un aliado al que este pueda influir, Zull puede hacer una prueba de Persuasión contra la Defensa espiritual del objetivo. Si tiene éxito, Zull o su aliado (quien esté junto al enemigo) puede moverse hasta su valor de movimiento (no requiere acción) sin provocar una Acometida reactiva.'],
      ],
      tacticas: 'Zull destaca en situaciones sociales: usa Expresión inescrutable para controlar las conversaciones y Venta engañosa para debilitar a sus rivales, tanto hablando como peleando. En combate tira de astucia, con Confundir para entorpecer a sus oponentes y Crear distracción para poner a salvo a sus aliados; con el cuchillo puede Destrabarse y huir si la cosa se pone fea. Quema cobre siempre, para protegerse de los efectos Investidos y ocultar a los alomantes aliados. (Esperanza en las cenizas: exrebelde y estafador skaa, ahumador. En el prólogo de Legado su papel lo hace Enge.)',
    },
  ];

  const lista = g.DATA_DJ = g.DATA_DJ || [];
  LISTA.map(entrada).forEach(e => { if (!lista.some(x => x.id === e.id)) lista.push(e); });
})(typeof window !== 'undefined' ? window : globalThis);
