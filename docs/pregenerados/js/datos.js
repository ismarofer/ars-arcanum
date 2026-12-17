/* Pregenerados de «Esperanza en las cenizas» (Hope in Ashes, MB007), traducidos al castellano con la terminología del
   Manual de Mistborn en español que usa Ars Arcanum (talentos, pericias, rasgos, estados y unidades métricas del libro).
   Fuente: MB007_Hope_in_Ashes_pregens.pdf (hojas v1.02). Retratos en pregenerados/img/.
   Metas: [texto, progreso de 0 a 3 o null si no se marca].
   Habilidades: modificador total en el orden de la hoja (física, cognitiva, espiritual); un '*' marca el grado extra de Ilustración.
   En los textos, {1} {2} {0} {r} se pintan como el glifo de 1 acción, 2 acciones, acción gratuita o reacción. */
(function () {
  'use strict';
  const SKAA = ['Cultural', 'Skaa', 'Sabes moverte por las comunidades skaa, contactar con sus líderes y encontrar un refugio seguro. Conoces el folclore local sobre brumosos, espectros de la bruma y leyendas.'];
  const BAJOS = ['Cultural', 'Bajos fondos', 'Puedes contactar con los bajos fondos, entender sus códigos y encontrar compradores para mercancía robada.'];
  const LUTHADEL = ['Cultural', 'Luthadel', 'Conoces el funcionamiento del Ministerio de Acero y de sus obligadores, y has visto a inquisidores y alomantes en acción.'];
  const SIN_ARMAS_2 = { n: 'Ataque sin armas', t: 'Cuerpo a cuerpo', at: '+1 contra Defensa física (2 de daño por golpe)', r: [['Sin armas', 'usa la habilidad Atletismo para atacar.']] };
  const UNICA_LANZA = [['Única', 'pierde el rasgo A dos manos.']];
  const NO_LA_LLEVAS = (arma) => `No empiezas con ${arma}, pero puedes usar estos valores si encuentras una durante la aventura.`;
  const RUPTURA = { n: 'Otras capacidades', act: '', txt: 'Ruptura de brumoso (ya calculada en la hoja).' };
  const viales = (metal, inv) => ({ n: 'Beber vial', act: '{1}', txt: `Bebes un vial de copos de ${metal} y recuperas hasta ${inv} de Investidura. (El ${metal} es un metal común, así que normalmente no hace falta llevar la cuenta de estos viales).` });
  const ENTRENADO = 'Esta hoja describe tu poder alomántico y cómo usarlo. Tu personaje ya ha aprendido a usarlo con soltura antes de que empiece la aventura, así que tienes acceso completo a los efectos que se describen aquí.';
  const SIN_ENTRENAR = 'Esta hoja describe tu poder alomántico y cómo usarlo. Podrás usarlo con soltura cuando completes la meta «Entrenar tu poder».';
  const ruptura = (metal, accion) => ({ n: 'Ruptura de brumoso', act: '', txt: `Cuando descubriste tu alomancia de ${metal}, obtuviste Beber vial y una versión naciente de tu poder. Ahora que has completado tu meta «Entrenar tu poder», has obtenido la versión completa de ${accion}.` });

  window.PG_DATOS = [
    {
      slug: 'elsha', nombre: 'Elsha', titulo: 'Elsha (Agente)', camino: 'Agente (Rebelde)', ascendencia: 'Humana', nivel: 1, color: '#7a6a8c',
      lema: 'Pilluela, carterista y ahora rebelde.',
      atr: { fue: 1, vel: 3, int: 1, vol: 2, dis: 3, pre: 2 }, def: [14, 13, 15],
      salud: 11, desvio: 1, conc: 4, inv: 0,
      hab: [3, 1, 1, 4, 4, 4, 1, 1, 2, 2, 1, 1, 2, 5, 2, 3, 2, 3],
      deriv: { carga: '100 kg', mov: '9 m', rec: '1d6', sentidos: '6 m con los sentidos ofuscados' },
      pericias: [BAJOS, SKAA, ['Utilidad', 'Fuerzas del orden', 'Reconoces los procedimientos básicos de la guardia y puedes hacer pruebas de Saber para recordar información poco conocida.'], ['Arma', 'Cuchillo', '']],
      armas: [
        { n: 'Cuchillo', t: 'Cuerpo a cuerpo', at: '+4 contra Defensa física (1d4 + 4 de daño por laceración)', r: [['Discreta', 'obtienes una ventaja para ocultarlo.'], ['Mano secundaria', 'los ataques con la mano secundaria solo cuestan 1 de concentración.'], ['Arrojadiza [6/18]', 'puedes lanzarlo como ataque a distancia.']] },
        { n: 'Ataque sin armas (nudilleras de latón)', t: 'Cuerpo a cuerpo', at: '+1 contra Defensa física (1d4 + 1 de daño por golpe)', r: [['Sin armas', 'usa la habilidad Atletismo para atacar.']] },
      ],
      talentos: [
        { n: 'Oportunista', sub: 'principal de Agente', act: '', txt: 'Una vez por ronda, cuando tiras un dado de trama, puedes repetir la tirada. La tirada original no tiene efecto y debes usar el nuevo resultado.' },
        { n: 'Mirada desafiante', act: '{1}', txt: 'Gasta 2 de concentración para hacer una prueba de Perspicacia (+5) contra la Defensa espiritual de un personaje al que puedas influir. Si tienes éxito y el objetivo no estaba ya Agotado, pasa a estar Agotado [−2].' },
      ],
      equipo: ['Armadura de cuero (desvío 1)', 'Dos cuchillos ocultos', 'Mochila con suministros variados:', ['Ropa común', 'Alcohol (botella de whisky)', 'Nudilleras', 'Cuerda (15 metros)', 'Pedernal y acero', 'Linterna de aceite', 'Frasco de aceite', 'Raciones (5 comidas)', '**Palanca:** úsala para obtener una ventaja en las pruebas de Atletismo en las que puedas hacer palanca.', '**Ganzúa:** úsala para obtener una ventaja en las pruebas de Hurto para forzar una cerradura.']],
      arquillas: 11,
      proposito: 'Proteger a los oprimidos cuando nadie más lo hace.',
      obstaculo: 'No te fías de nadie que tenga poder, ni siquiera de tus aliados.',
      metas: [['Proteger los secretos de la rebelión.', null]],
      conexiones: [],
      jugar: [
        'Elsha es una pilluela astuta y de lengua rápida con debilidad por vaciar bolsillos. Ahora es rebelde y lucha por los amigos y la familia que vio sufrir de niña.',
        'Con tu talento Oportunista tienes más suerte que los demás personajes. Cuando hagas algo audaz o arriesgado, pregúntale a la DJ si puedes «subir la apuesta». Si sale una Complicación, siempre puedes repetir la tirada.',
        'Usa Mirada desafiante para neutralizar enemigos. Los enemigos Agotados restan 2 a todos los resultados de sus pruebas, así que son mucho menos peligrosos y más fáciles de rematar para tus aliados.',
        'Como tienes la pericia en Cuchillo, solo pagas 1 de concentración (en vez de 2) para hacer una Acometida con la mano secundaria con un cuchillo. Te sigue costando {1} y una segunda tirada de ataque, pero así atacas dos veces en un mismo turno: con dos cuchillos, o con un ataque sin armas y un cuchillo en la mano secundaria.',
      ],
      historia: [
        'Creciste en los callejones manchados de ceniza de Luthadel, donde aprendiste pronto a no salir de las sombras y a tener la boca cerrada. Entrar en una banda de ladrones del barrio fue por fin encontrar un sitio al que pertenecer. Pero cuando un golpe se torció, tu banda te dejó en manos de la guarnición para salvar el pellejo.',
        'Escapaste de la cárcel con todos los trucos que sabías y decidiste que ya estabas harta de bandas que traicionan a los suyos. Ahora te has unido a la rebelión skaa con la esperanza de que tus habilidades sirvan por fin para algo más que llenar los bolsillos de un noble. No te fías con facilidad, pero quizá esta banda sea distinta.',
      ],
      arte: null,
    },

    {
      slug: 'korril', nombre: 'Korril', titulo: 'Korril (Líder brumoso)', camino: 'Brumoso (acero) · Líder', ascendencia: 'Humano', nivel: 1, color: '#5d7fa6',
      lema: 'Lanzamonedas y líder de descarriados.',
      atr: { fue: 1, vel: 2, int: 2, vol: 3, dis: 1, pre: 3 }, def: [13, 15, 14],
      salud: 11, desvio: 0, conc: 5, inv: 5,
      hab: [2, 1, 1, 3, 2, 2, 2, 2, 4, 3, 2, 2, 3, 1, 5, 1, 3, 1], alomancia: 5,
      deriv: { carga: '100 kg', mov: '7,5 m', rec: '1d8', sentidos: '3 m con los sentidos ofuscados' },
      pericias: [['Cultural', 'Peregrina', 'Sabes leer mapas internacionales, conoces frases básicas y detalles culturales de todas las culturas y sabes encontrar casas de cambio de confianza en las grandes ciudades.'], SKAA,
        ['Utilidad', 'Cartografía', 'Superas automáticamente las pruebas básicas relacionadas con esta pericia y puedes hacer pruebas difíciles que otros ni siquiera podrían intentar.'], BAJOS, ['Arma', 'Lanza corta', '']],
      armas: [
        { n: 'Ataque sin armas', t: 'Cuerpo a cuerpo', at: '+2 contra Defensa física (2 de daño por golpe)', r: [['Sin armas', 'usa la habilidad Atletismo para atacar.']] },
        { n: 'Lanzar una moneda', t: 'A distancia [6 m por punto de Investidura gastado]', at: '+5 contra Defensa física (1d6 + 5 de daño por golpe)', r: [] },
        { n: 'Lanza corta', t: 'Cuerpo a cuerpo', at: '+3 contra Defensa física (1d8 + 3 de daño por laceración)', r: UNICA_LANZA, nota: NO_LA_LLEVAS('una lanza corta') },
      ],
      talentos: [
        { n: 'Mando decisivo', sub: 'principal de Líder', act: '{1}', txt: 'Tienes un dado de mando (1d4). Gasta 1 de concentración y elige a un aliado al que puedas influir a 6 m o menos. La próxima vez que haga una prueba antes del final de su siguiente turno, puede tirar tu dado de mando junto con los demás dados de esa prueba y sumar su resultado a cualquier dado (salvo al de trama).' },
        RUPTURA,
      ],
      equipo: ['Ropa raída', 'Viales de metal comunes (acero)', 'Bolsa de óbolos de cobre'],
      arquillas: 0,
      proposito: 'Crear un lugar donde hasta los marginados tengan cabida.',
      obstaculo: 'Escondes tu miedo a que te atrapen exigiéndote demasiado.',
      metas: [['Entrenar tu poder.', 3], ['Mantener con vida a tu banda en una pelea.', null]],
      conexiones: [],
      jugar: [
        'Korril es un líder seguro de sí y magnético que empuja a los demás a actuar cuando más importa. Usa Mando decisivo a menudo, dentro y fuera de combate, interpretando unas palabras de consejo o de ánimo. Tu objetivo recibe un d4 extra que tira con su prueba de habilidad. (Si la prueba es un ataque, puede sumar el d4 al d20 o a la tirada de daño, después de ver ambas).',
        'Tu alomancia de acero te permite hacer Empujones de acero gastando Investidura. Úsala a menudo para recolocarte y ganar la posición elevada. Si no tienes arma, Quemar acero te deja sentir el metal a 12 m o menos. ¡Convierte la chatarra en proyectiles mortales!',
        'Tu pericia en Lanza corta te permite empuñar una lanza corta con una mano y dejar la otra libre para las monedas o para acciones rápidas.',
      ],
      historia: [
        'Huiste de los Dominios Exteriores, donde te habrían hecho trabajar hasta la tumba. La vida en el camino te enseñó a trazar rutas seguras, racionar provisiones y mantener con vida a rezagados asustados. Otros descarriados empezaron a seguirte, y protegerlos te dio un propósito.',
        'Al final fuiste a parar a Luthadel, donde sobrevivir significaba aprenderse las calles, las bandas y las rutas ocultas de la ciudad. Nunca te has quedado mucho tiempo en un sitio por miedo a que el Ministerio te alcance. Pero la seguridad para la gente como tú no llegará escondiéndose: llegará plantando cara. Y no hay mejor sitio para hacerlo que el corazón del Imperio Final.',
      ],
      arte: {
        metal: 'Acero', color: '#7d93ad', mod: '+5', grados: 2, alcance: '12 m', dado: '1d6', entrenado: true, intro: ENTRENADO,
        poder: 'La alomancia de acero te permite ver líneas azules que van desde tu centro de masa hasta el de los objetos metálicos cercanos. Puedes aplicar un Empujón de acero a esas fuentes de metal y desplazarte a ti o al objeto en dirección contraria al otro (según cuál sea más grande). Como los alomantes de acero pueden lanzar objetos metálicos pequeños a velocidades mortales, mucha gente los llama lanzamonedas.',
        talentos: [
          ruptura('acero', 'Quemar acero'),
          viales('acero', 5),
          { n: 'Quemar acero', act: '{1}', txt: 'Mientras tengas Investidura, quemas una pequeña cantidad de acero (sin coste) para detectar cada fuente de metal no Investida a 12 m o menos. Puedes mantenerlo gratis como {0}.' },
          { n: 'Empujón de acero', act: '{1}', txt: 'Mientras quemas acero, gasta 1 o 2 de Investidura para empujar un objeto metálico que detectes. Elige una opción:',
            lista: ['**Propulsar.** Tú o el objeto (lo que sea más pequeño) salís empujados hasta 6 m por punto de Investidura gastado, en línea recta y en dirección contraria al otro. (Todo aquello a lo que esté fijado el objeto suma a su tamaño). Si el objeto choca contra una superficie mayor, como un edificio o el suelo, se detiene y eres tú quien sale propulsado la distancia restante.',
              '**Lanzar una moneda.** Empujas un objeto metálico pequeño hasta 6 m por punto de Investidura gastado. Para disparar el proyectil, haz un ataque a distancia de Alomancia (+5) contra la Defensa física (1d6 + 5 de daño por golpe).'] },
        ],
      },
    },

    {
      slug: 'lark', nombre: 'Lark', titulo: 'Lark (Enviada brumosa)', camino: 'Brumosa (cinc) · Enviada', ascendencia: 'Humana', nivel: 1, color: '#a8744f',
      lema: 'Encendedora huida del Ministerio y herrera de la rebelión.',
      atr: { fue: 3, vel: 0, int: 2, vol: 2, dis: 2, pre: 3 }, def: [13, 14, 15],
      salud: 13, desvio: 1, conc: 4, inv: 5,
      hab: [0, 3, 4, 0, 0, 0, 3, 2, 2, 2, 2, 2, 3, 2, 3, 2, 5, 2], alomancia: 4,
      deriv: { carga: '250 kg', mov: '6 m', rec: '1d6', sentidos: '3 m con los sentidos ofuscados' },
      pericias: [SKAA, ['Utilidad', 'Fabricar equipo', 'Superas automáticamente las pruebas básicas para fabricar o reparar equipo corriente y puedes hacer pruebas difíciles que otros ni siquiera podrían intentar.'], LUTHADEL,
        ['Utilidad', 'Ministerio de Acero', 'Conoces la estructura y las prácticas básicas del Ministerio de Acero y puedes hacer pruebas de Saber para recordar información poco conocida.'], ['Arma', 'Martillo', '']],
      armas: [
        { n: 'Martillo', t: 'Cuerpo a cuerpo', at: '+4 contra Defensa física (1d10 + 4 de daño por golpe)', r: [['Inercia', 'si te has movido 3 m hacia tu objetivo, obtienes una ventaja.']] },
        SIN_ARMAS_2,
      ],
      talentos: [
        { n: 'Presencia imponente', sub: 'principal de Enviado', act: '{1}', txt: 'Elige a un aliado al que puedas influir. Pasa a estar Resuelto hasta que se beneficie de ese estado o hasta que termine la escena.' },
        RUPTURA,
      ],
      equipo: ['Martillo', 'Armadura de cuero (desvío 1)', 'Viales de metal comunes (cinc)', 'Arcón con suministros variados:', ['Ropa común', '**Suministros quirúrgicos (10 usos):** gasta uno para obtener una ventaja en una prueba de Medicina.', '**Antiséptico (débil, 5 dosis):** aplícalo durante un descanso corto para recuperar 1d6 de salud.', 'Cálamo', 'Frasco de tinta', 'Pergamino (5 hojas)', '5 velas', 'Pedernal y acero', '3 botellas de cristal vacías', 'Diapasón', 'Violín', 'Balanza']],
      arquillas: 18,
      proposito: 'Desenmascarar la mentira de que los nobles son superiores por naturaleza.',
      obstaculo: 'Te cuesta confiar en los demás: temes que usen tus secretos contra ti.',
      metas: [['Entrenar tu poder.', 2], ['Ganarte a un aliado poderoso.', null]],
      conexiones: [],
      jugar: [
        'Lark es una tendera llena de recursos que se crece bajo presión. Con su presencia puede sacar de quicio a sus enemigos o dar ánimos a sus aliados.',
        'Dentro y fuera de combate, usa a menudo Presencia imponente. Cuando un personaje Resuelto falla una prueba, puede añadir una Oportunidad al resultado (y después pierde el estado Resuelto).',
        'Tu alomancia de cinc te permite encender emociones sin decir palabra. Altera a los enemigos para que rompan filas o aviva la inquietud en una conversación para inclinar la negociación a tu favor.',
        'Con tu pericia en Martillo, tu martillo obtiene el rasgo Inercia. Muévete al menos 3 m en línea recta antes de atacar para obtener una ventaja.',
        'También puedes gastar 2 de concentración y Usar una habilidad ({1}) para hacer una prueba de Medicina CD 15 y tratar a un aliado consciente en tu cercanía, o con una desventaja para tratarte a ti misma. Si tienes éxito, el objetivo recupera 1 de salud.',
      ],
      historia: [
        'Creciste en una familia de comerciantes nobles de Urteau y aprendiste pronto los ritmos de los bailes y de la política. Descubriste que la gente también tenía ritmos: su ánimo cambiaba con el tuyo. Usaste tu don para ayudar en los tratos comerciales de tu familia y acabaste entrando en el Ministerio de Acero como una burócrata prometedora.',
        'El Ministerio pulió tus habilidades de encendedora y te destinó al Cantón de Recursos para influir en las negociaciones. Pero los libros de cuentas contaban una historia inquietante: en el Imperio Final había riqueza de sobra para que los skaa no tuvieran que sufrir así. Desengañada, huiste a Luthadel y encontraste trabajo en una forja, donde trabajar el acero te dio un propósito. Ahora suministras armas a la rebelión skaa mientras te preguntas si el Ministerio te sigue buscando.',
      ],
      arte: {
        metal: 'Cinc', color: '#9aa3a8', mod: '+4', grados: 2, alcance: '12 m', dado: '1d6', entrenado: false, intro: SIN_ENTRENAR,
        poder: 'La alomancia de cinc inflama sutilmente las emociones de quienes te rodean y los anima a actuar según ellas creyendo que la idea es suya. Por eso a los alomantes de cinc los llaman encendedores. Por ejemplo, podrías encender la impulsividad en un baile para que un noble cometa un desliz que arruine su reputación, o encender la confianza de unos desconocidos para conseguir su ayuda. Con práctica, puedes incluso encender varias emociones a la vez. Pero los encendedores no perciben las emociones, así que es fundamental aprender a leer los estados de ánimo por medios corrientes.',
        previo: 'Gracias a tu talento Ruptura de brumoso, tienes la acción Beber vial y esta versión limitada de tu alomancia de cinc:',
        naciente: { n: 'Alomancia de cinc naciente', txt: 'Mientras tengas Investidura, puedes gastar una Oportunidad para intentar usar tu poder naciente por instinto, o Usar una habilidad ({1}) para poner a prueba tu Alomancia (+4) a conciencia contra una CD que fije la DJ.',
          lista: ['Con un éxito o una Oportunidad, inflamas las emociones de un personaje a 3 m o menos de ti durante una ronda.', 'Con un fallo o una Complicación, alguien puede darse cuenta de que lo están encendiendo, o de que tú eres una encendedora.'] },
        talentos: [viales('cinc', 5)],
        completo: [
          { n: 'Quemar cinc', act: '{2}', txt: 'Puedes inflamar emociones. Gasta 1 o 2 de Investidura, elige una emoción que encender y haz una prueba de Alomancia (+4) contra la Defensa espiritual de cada objetivo de una zona de 3 m situada a 12 m o menos de ti.',
            lista: ['Todos los objetivos sienten con fuerza la emoción encendida hasta el final de tu siguiente turno.', 'Salvo que falles la prueba de Alomancia contra un objetivo, este no se da cuenta de tu manipulación.', 'Los objetivos que se den cuenta pueden usar {0} al inicio de su turno y gastar tanta concentración como Investidura gastaste para resistirse durante 1 ronda.'],
            fin: 'Gasta 1 o más de Investidura como {0} para mantener el efecto otra ronda.' },
        ],
      },
    },

    {
      slug: 'toraven', nombre: 'Toraven', titulo: 'Toraven (Erudito brumoso)', camino: 'Brumoso (estaño) · Erudito', ascendencia: 'Humano', nivel: 1, color: '#8a9a5b',
      lema: 'Ojo de estaño, lector a escondidas y cazador de secretos.',
      atr: { fue: 1, vel: 3, int: 3, vol: 1, dis: 3, pre: 1 }, def: [14, 14, 14],
      salud: 11, desvio: 0, conc: 3, inv: 5,
      hab: [3, 1, 1, 4, 3, 3, 4, 4, 1, 1, '5*', '4*', 1, 3, 1, 3, 1, 3], alomancia: 3,
      deriv: { carga: '100 kg', mov: '9 m', rec: '1d6', sentidos: '6 m con los sentidos ofuscados' },
      pericias: [SKAA, ['Utilidad', 'Criptografía*, Literatura, Metalurgia', 'Superas automáticamente las pruebas básicas relacionadas con estas pericias y puedes hacer pruebas difíciles que otros ni siquiera podrían intentar.'], LUTHADEL,
        ['Cultural', 'Dominio de Terris', 'Conoces las costumbres terrisanas y hablas el idioma terrisano.'], ['Arma', 'Honda, Lanza corta', '']],
      notaPericias: '* Por el talento Ilustración.',
      armas: [
        { n: 'Honda', t: 'A distancia [9/36]', at: '+4 contra Defensa física (1d4 + 4 de daño por golpe)', r: [['Discreta', 'obtienes una ventaja para ocultarla.'], ['Indirecta', 'disparas por encima de la cobertura; el objetivo no puede Prevenirse.']] },
        SIN_ARMAS_2,
        { n: 'Lanza corta', t: 'Cuerpo a cuerpo', at: '+4 contra Defensa física (1d8 + 4 de daño por laceración)', r: UNICA_LANZA, nota: NO_LA_LLEVAS('una lanza corta') },
      ],
      talentos: [
        { n: 'Ilustración', sub: 'principal de Erudito', act: '', txt: 'Elige una pericia cognitiva o de utilidad (Criptografía) y dos habilidades cognitivas diferentes (Saber y Medicina). Cuentas como si tuvieras la pericia elegida y un grado adicional en las habilidades elegidas. Tras un descanso largo con acceso a una biblioteca, puedes reasignarlos.' },
        RUPTURA,
      ],
      equipo: ['Uniforme (desvío 0): Presentable', 'Honda', 'Mochila con suministros variados:', ['Ropa común', 'Cálamo', 'Frasco de tinta', 'Papel (20 hojas)', 'Linterna', 'Un libro de referencia de criptografía', 'Cerradura y llave']],
      arquillas: 20,
      proposito: 'Desenterrar los secretos que los poderosos quieren mantener ocultos.',
      obstaculo: 'Persigues cada misterio, aunque te distraiga de la misión.',
      metas: [['Entrenar tu poder.', 2], ['Descubrir secretos que puedas usar como arma.', null]],
      conexiones: [],
      jugar: [
        'Toraven es un erudito muy leído que disfruta con los textos, las cifras y los pequeños detalles que a los demás se les escapan.',
        'Tu alomancia de estaño aguza tus sentidos más allá de lo humano y te permite fijarte en detalles sin hacer pruebas. Atento a los movimientos y a las pistas sutiles, pero apaga el estaño cuando un ruido o una luz repentinos puedan abrumarte.',
        'En combate puedes ser frágil, así que Esquiva (gastando 1 de concentración como reacción) para dar una desventaja al enemigo que te ataque. Una vez por escena, puedes gastar {2} en la acción Recuperarse para recuperar 1d6 de salud, de concentración o de ambas.',
        'Tu punto fuerte es la honda: puedes disparar en arco por encima de la cobertura y de las zonas ofuscadas. Si los enemigos se te echan encima, puedes gastar {2} y usar dos acciones de Interactuar para guardar la honda y sacar un arma cuerpo a cuerpo, si has encontrado una durante la aventura.',
      ],
      historia: [
        'Te criaste en las casas de vecinos skaa de Luthadel; tu familia trabajaba en los terrenos de la casa Buvidas. Allí conociste a una mayordoma terrisana que se fijó en tu curiosidad y, arriesgándose mucho, te enseñó a leer en secreto: palabras garabateadas en la ceniza, acertijos susurrados entre recado y recado. Sus lecciones te mostraron un mundo más grande que las fábricas y los canales que te rodeaban.',
        'Últimamente has aceptado cualquier trabajo que te diera de comer, pero tu verdadera obsesión es el conocimiento. Devoras cada tomo que encuentras, convencido de que el imperio del lord Legislador se asienta sobre verdades enterradas. Solo hay un grupo que quizá sepa más: la rebelión skaa.',
      ],
      arte: {
        metal: 'Estaño', color: '#b9c0c4', mod: '+3', grados: 2, alcance: '12 m', dado: '1d6', entrenado: false, intro: SIN_ENTRENAR,
        poder: 'La alomancia de estaño potencia muchísimo tus sentidos. Aunque a los alomantes de estaño se los llama ojos de estaño, quemar este metal aguza todos tus sentidos, no solo la vista. Por eso los ojos de estaño son excelentes guardias y exploradores, sobre todo cuando hay poca luz.',
        previo: 'Gracias a tu talento Ruptura de brumoso, tienes la acción Beber vial y esta versión limitada de tu alomancia de estaño:',
        naciente: { n: 'Alomancia de estaño naciente', txt: 'Mientras tengas Investidura, puedes gastar una Oportunidad para intentar usar tu poder naciente por instinto, o Usar una habilidad ({1}) para poner a prueba tu Alomancia (+3) a conciencia contra una CD que fije la DJ.',
          lista: ['Con un éxito o una Oportunidad, uno de tus sentidos se vuelve un sentido sobrenatural durante 1 ronda.', 'Con un fallo o una Complicación, tus sentidos pueden sobreestimularse hasta el inicio de tu siguiente turno.'] },
        talentos: [viales('estaño', 5)],
        completo: [
          { n: 'Quemar estaño', act: '{2}', txt: 'Puedes potenciar tus sentidos. Gasta 1 o 2 de Investidura y, durante 2 rondas:',
            lista: ['Pasas a estar Mejorado [Discernimiento], con una bonificación igual a la mitad de la Investidura gastada (redondeando hacia arriba).', 'Todos tus sentidos son sentidos sobrenaturales.'],
            fin: 'Gasta 1 o más de Investidura como {0} para mantener el efecto otras 2 rondas.' },
        ],
      },
    },

    {
      slug: 'joss', nombre: 'Joss', titulo: 'Joss (Guerrero brumoso)', camino: 'Brumoso (bronce) · Guerrero', ascendencia: 'Humano', nivel: 1, color: '#b0743a',
      lema: 'Estibador, desertor y buscador que pelea con los puños.',
      atr: { fue: 3, vel: 2, int: 2, vol: 3, dis: 2, pre: 0 }, def: [15, 15, 12],
      salud: 13, desvio: 0, conc: 5, inv: 4,
      hab: [2, 5, 3, 2, 2, 2, 2, 2, 4, 4, 2, 2, 0, 2, 0, 2, 0, 2], alomancia: 5,
      deriv: { carga: '250 kg', mov: '7,5 m', rec: '1d8', sentidos: '3 m con los sentidos ofuscados' },
      pericias: [SKAA, LUTHADEL, ['Arma', 'Ataque sin armas, Ballesta', ''], ['Utilidad', 'Vida militar', 'Conoces los datos militares básicos y puedes hacer pruebas de Saber para recordar información poco conocida.']],
      armas: [
        { n: 'Ataque sin armas', t: 'Cuerpo a cuerpo', at: '+5 contra Defensa física (1d4 + 5 de daño por golpe)', r: [['Inercia', 'si te has movido 3 m hacia tu objetivo, obtienes una ventaja.'], ['Mano secundaria', 'los ataques con la mano secundaria solo cuestan 1 de concentración.'], ['Sin armas', 'usa la habilidad Atletismo para atacar.']] },
        { n: 'Ballesta', t: 'A distancia [30/120], a dos manos', at: '+3 contra Defensa física (1d8 + 3 de daño por laceración)', r: [['Cargada [1]', 'admite 1 virote; se recarga del todo con {1}.'], ['Mortífera', 'con una Oportunidad al impactar, puede causar una lesión.']], nota: NO_LA_LLEVAS('una ballesta') },
      ],
      talentos: [
        { n: 'Posición vigilante', sub: 'principal de Guerrero', act: '{1}', txt: 'Mientras estás en esta posición, reduces en 1 el coste de concentración de tus reacciones Esquivar y Acometida reactiva.' },
        RUPTURA,
      ],
      equipo: ['Ropa raída', 'Cuerda (15 metros)', 'Viales de metal comunes (bronce)'],
      arquillas: 0,
      proposito: 'Convertir tu rabia en algo que importe.',
      obstaculo: 'No sabes resistirte a una pelea, aunque marcharte sea lo más sensato.',
      metas: [['Entrenar tu poder.', 3], ['Derrotar a un enemigo fuerte.', null]],
      conexiones: [],
      jugar: [
        'Joss es un estibador curtido, de genio vivo y con talento para la violencia. Brilla en las peleas cuerpo a cuerpo.',
        'Empiezas sin armas ni armadura, pero tu pericia en Ataque sin armas hace mortíferos tus puños. Muévete al menos 3 m en línea recta antes de atacar para obtener una ventaja. Después, gasta 1 de concentración y {1} para hacer una Acometida con la mano secundaria.',
        'Al principio del combate, usa {1} para adoptar la Posición vigilante. Durante el resto de la pelea podrás usar las reacciones Esquivar y Acometida reactiva sin gastar concentración: así aguantas la línea.',
        'Tu alomancia de bronce te permite sentir a los alomantes cercanos que están quemando metales. Mantén Quemar bronce activo todo el tiempo: el bronce es fácil de reponer.',
        'Recuerda que siempre puedes usar la acción Recuperarse ({2}). Lleva tiempo, pero te permite recuperar salud, concentración o ambas (repartidas como quieras).',
      ],
      historia: [
        'Creciste trabajando en los muelles de Luthadel, cargando cajas y aceptando cualquier trabajo que pagara. Con el tiempo te reclutaron a la fuerza para los ejércitos del lord Legislador. Las escaramuzas por todos los dominios te enseñaron a sobrevivir, y lo deprisa que se gastan las vidas en las guerras del Imperio Final.',
        'Los años de servicio te endurecieron, pero lo que te ordenaron hacer te endureció todavía más. Al final decidiste que ya estabas harto de librar las batallas de otros y desertaste. De vuelta en Luthadel, el trabajo honrado no es fácil para un soldado que se marchó. Pero la rebelión no hace demasiadas preguntas. Paga bastante bien y, si vas a seguir derramando sangre, que al menos sea por una causa en la que creas.',
      ],
      arte: {
        metal: 'Bronce', color: '#b5803f', mod: '+5', grados: 2, alcance: '12 m', dado: '1d6', entrenado: true, intro: ENTRENADO,
        poder: 'La alomancia de bronce te hace sentir pulsos rítmicos, como de tambor, de la Investidura cinética cercana. En Scadrial, la fuente que más se detecta son los alomantes quemando metales. A los alomantes de bronce se los llama buscadores por su capacidad de rastrear con este poder a otros alomantes.',
        talentos: [
          ruptura('bronce', 'Quemar bronce'),
          viales('bronce', 4),
          { n: 'Quemar bronce', act: '{1}', txt: 'Puedes sentir la Investidura. Gasta 1 o 2 de Investidura y, durante 2 rondas, detectas las fuentes de Investidura a 12 m o menos.',
            lista: ['Notas cuándo se gasta Investidura o cuándo hay poderes activos.', 'Puedes Buscar una fuente (sin gastar acción) para saber su ubicación exacta y seguirla mientras se mueve. Puedes Buscar a la vez tantos efectos como Investidura hayas gastado.', 'Con {1}, puedes hacer una prueba de Alomancia CD 15 y, si tienes éxito, identificar qué metal se quemó para generar un efecto.'],
            fin: 'Gasta 1 o más de Investidura como {0} para mantener el efecto otra ronda.' },
        ],
      },
    },

    {
      slug: 'novienne', nombre: 'Novienne', titulo: 'Novienne (Cazadora)', camino: 'Cazador (Mataneblinos)', ascendencia: 'Humana', nivel: 1, color: '#8c3b4a',
      lema: 'Heredera renegada y mataneblinos.',
      atr: { fue: 2, vel: 3, int: 1, vol: 3, dis: 3, pre: 0 }, def: [15, 14, 13],
      salud: 12, desvio: 2, conc: 5, inv: 0,
      hab: [3, 2, 2, 5, 3, 3, 1, 1, 3, 3, 1, 1, 0, 4, 0, 4, 0, 4],
      deriv: { carga: '100 kg', mov: '9 m', rec: '1d8', sentidos: '6 m con los sentidos ofuscados' },
      pericias: [SKAA, ['Cultural', 'Alta sociedad', 'Conoces las costumbres, la etiqueta y la política de la nobleza. Normalmente puedes entrar en los eventos sociales de los nobles.'], ['Arma', 'Bastón de duelo, Daga de cristal', ''],
        ['Cultural', 'Dominios Interiores (Dominio Central)', 'Conoces las Grandes Casas, la política noble y las principales industrias del Dominio Central.']],
      armas: [
        { n: 'Bastón de duelo', t: 'Cuerpo a cuerpo', at: '+5 contra Defensa física (1d8 + 6 de daño por golpe)', r: [['Discreta', 'obtienes una ventaja para ocultarlo.'], ['Preparación rápida', 'lo desenvainas como {0}.'], ['Mano secundaria', 'los ataques con la mano secundaria solo cuestan 1 de concentración.']] },
        { n: 'Daga de cristal', t: 'Cuerpo a cuerpo', at: '+5 contra Defensa física (1d4 + 6 de daño por laceración)', r: [['Arrojadiza [6/18]', 'puedes lanzarla como ataque a distancia.'], ['Frágil', 'con una Complicación, el arma puede romperse.'], ['Discreta', ''], ['Preparación rápida', ''], ['Mano secundaria', '']] },
      ],
      talentos: [
        { n: 'Buscar presa', sub: 'principal de Cazador', act: '1 minuto', txt: 'Pasa 1 minuto para convertir en tu presa a un personaje al que puedas sentir o con el que te hayas encontrado antes. Obtienes una ventaja en las pruebas para encontrar, atacar o estudiar a tu presa (por ejemplo, con la acción Obtener ventaja). Dura hasta que terminas este efecto como {0} o eliges una nueva presa.' },
        { n: 'Armamento mataneblinos', act: '', txt: 'Cuando empuñas un arma diseñada para contrarrestar las Artes Investidas, obtiene el rasgo Preparación rápida, y al impactar o hacer un rasguño con ella infliges 1 de daño adicional (ya incluido). Obtienes la pericia en Daga de cristal.' },
      ],
      equipo: ['Coraza (desvío 2)', 'Uniforme', 'Bastón de duelo', 'Daga de cristal', 'Mochila con suministros variados:', ['Ropa común', 'Odre', 'Lupa', 'Palanca', 'Grilletes', 'Raciones (10 comidas)']],
      arquillas: 10,
      proposito: 'Demostrar que tus habilidades están a la altura de cualquier alomante.',
      obstaculo: 'Dices lo que piensas, caiga quien caiga.',
      metas: [['Proteger de los nobles a quienes no tienen poder.', null]],
      conexiones: [['Patrocinador: casa noble', 'Cuentas con el patrocinio de Guiverre Seeris, que cuenta como una casa noble. Mientras actúes en su interés, tienes acceso a alojamiento y viajes cómodos, y a contactos nobles menores, como presentaciones, documentos o servicios, a discreción de la DJ.']],
      jugar: [
        'Novienne tiene la vista y la lengua afiladas. Rara vez lleva la voz cantante en las escenas sociales, pero su Perspicacia es aguda. En combate es una luchadora cuerpo a cuerpo precisa y peligrosa.',
        'Durante un descanso o en escenas fuera de combate, elige a un personaje sospechoso o a un enemigo conocido y usa Buscar presa para convertirlo en tu presa. ¡Obtendrás una ventaja en todas las pruebas que hagas para perseguirlo o atacarlo!',
        'Con Armamento mataneblinos puedes sacar tu bastón de duelo y tu daga de cristal como {0}, así que estás lista en cuanto empieza la pelea.',
        'Tu pericia en Bastón de duelo y en Daga de cristal hace que ambas armas sean más fáciles de ocultar. Si empuñas las dos, puedes hacer una Acometida con el arma de la mano secundaria gastando 1 de concentración y {1}.',
        'La daga de cristal también se puede lanzar, pero con una Complicación la DJ puede decidir que se hace añicos.',
      ],
      historia: [
        'Eras la heredera dorada de la casa Rinel, una casa noble menor del Dominio Central, y te inculcaron desde pequeña la importancia de la disciplina, la tradición y el honor. Pero cuando tu padre mandó ejecutar en público a una cuadrilla de trabajadores skaa para tapar sus deudas, viste esas enseñanzas como lo que eran: mentiras para apuntalar a una nobleza corrupta.',
        'Renunciaste a tu título y encontraste trabajo como mercenaria. Tu entrenamiento implacable te llevó a unirte a las filas de los mataneblinos. Aun así, el recuerdo de tu familia sigue pegado a ti. No dejarás que su legado sea la última palabra sobre tu apellido.',
      ],
      arte: null,
    },
  ];
})();
