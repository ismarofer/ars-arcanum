/* Sesión 1 completa (prólogo de Hope in Ashes, «El golpe a los Haught»). Con destripes: solo se carga en Modo DJ.
   Arriba la chuleta (claves, guion con tiempos, preparación y trasfondos de la chuleta del prólogo, columnas de la S1)
   y después cada escena con lo que se proyecta, la música, las minis, los textos para leer, los combates y los props.
   Bloques de escena: ['lee', html] texto en voz alta · ['dj', html] nota · ['tabla', cabecera, filas] · ['combate', id, etiqueta]
   · ['prop', id] · ['corte', html] dónde cortar. Fuentes: guion del prólogo y textos de la S1 (Claude Docs) y Hope in Ashes (págs. 6-20). */
(window.SES_DATOS = window.SES_DATOS || {}).s1 = {
  tipo: 'sesion',
  titulo: 'Sesión 1 · Prólogo I: el golpe a los Haught',
  lead: 'Esperanza en las cenizas, adaptado a Luthadel nueve meses después del Colapso. La banda roba la caja fuerte de Duvall Haught, la traiciona un aplacador de la gente de Enge en las Grietas, escapa del almacén en llamas y ata cabos en un refugio de Enge. Dos horas.',
  // Chuleta de trasfondos: se toma de sesiones/js/prologo.js con estas columnas (índices de sus 12 escenas).
  chuleta: 'prologo',
  columnas: [[0, '1 Arranque'], [1, '2 El golpe'], [2, '3 Despacho'], [3, '4 Caja fuerte'], [4, '5 Almacén'], [5, '6 Emboscada'], [6, '7 Tejado'], [7, '8 Huida'], [8, '9 Refugio de Enge']],
  claves: [
    [true, 'Dónde cortas', 'Llaman a la puerta del refugio justo después de atar cabos (escena 9). Si a las 1:45 seguís en el almacén, corta en «Hermana Seliera. Qué compañías» y la huida abre la sesión 2.'],
    [true, 'Cemira se ve, no pelea', 'Silueta en la puerta del despacho, callejón con Tristin y tejado en llamas. Sin mini. No puede morir en el prólogo.'],
    [true, 'Enge, toda la sesión', 'Hace lo que hacía la tía Janna en el libro: es su almacén, su gente y su refugio. Es la Enge de verdad y la última vez que la tienen tanto tiempo: lo que le cuenten va a «Lo que Enge sabe». En el almacén no quema cobre (entre los suyos no hace falta), así que el bronce sí nota a Tristin.'],
    [false, 'Handal no viene', 'Josep juega un pregenerado de Hope in Ashes, ya en castellano: <a href="#/pregenerados">Pregenerados</a>. Recomendado: <a href="#/pregenerados/korril">Korril (acero)</a>, uno de los obreros de Enge en las Grietas al que suben al golpe por primera vez.'],
    [false, 'Lo que no sale', 'Que Habren es padre de Yakza y Seliera. La carta «V.» de Vadilek. Nada de Élite Dorada ni de hemalurgia.'],
  ],
  guion: [
    ['0:00', 'e1', '1. Arranque', '5 min', 'No'],
    ['0:05', 'e2', '2. El golpe: infiltración en la mansión (empeño)', '20 min', 'No'],
    ['0:25', 'e3', '3. Salta la alarma: despacho de Duvall (combate)', '20 min', 'Sí'],
    ['0:45', 'e4', '4. La caja fuerte y la silueta calva', '5 min', 'No'],
    ['0:50', 'e5', '5. El almacén de Enge', '15 min', 'Opcional'],
    ['1:05', 'des', 'Descanso', '5 min', ''],
    ['1:10', 'e6', '6. Traidores en la bruma y emboscada (combate)', '25 min', 'Sí'],
    ['1:35', 'e7', '7. Cemira en el tejado', '5 min', 'No'],
    ['1:40', 'e8', '8. Huida entre la bruma (empeño)', '10 min', 'No'],
    ['1:50', 'e9', '9. Atando cabos en el refugio de Enge', '10 min', 'No'],
  ],
  antes: [
    '<b>Imprime los props</b> (abajo, en «Props para la mesa»): manifiesto cifrado, manifiesto en claro, permiso de los sótanos y diario de Tristin. La clave del manifiesto es solo para ti.',
    '<b>Proyector</b>: cuatro escenas preparadas. Mansión Haught con bruma (Imagen); despacho de Duvall (Mapa, pág. 11 del PDF); almacén de Enge con luz cálida (Imagen); almacén en modo Mapa (pág. 18) con una Luz anaranjada que crece cada ronda. La huida y el refugio van en negro (<kbd>B</kbd>).',
    '<b>Música</b>, cuatro listas: tensión de golpe (infiltración y huida), orquestal corto (combate del despacho), folk cálido (almacén y refugio) y acción in crescendo que acaba en silencio (emboscada e incendio).',
    '<b>Combates</b>: los botones de cada escena abren el combate en la app y, si no lo tienes guardado en este navegador, lo importan solos.',
    '<b>Minis</b>: los PJs, 3 o 4 guardias de casa, Tristin, 3 mercenarios y 4 a 6 fichas de obreros. Opcionales: Enge, Cadme, Ramed y Mara.',
    '<b>Preguntas de vínculo</b> respondidas por escrito: léelas antes de empezar.',
    '<b>El invitado</b>: decide con Josep su pregenerado y cómo entra (una frase en el arranque basta).',
  ],
  escenas: [
    { id: 'e1', n: '1', t: 'Arranque', hora: '0:00', dur: '5 min',
      proy: 'Mansión Haught con bruma (Imagen)', musica: 'Tensión de golpe, baja', minis: 'Ninguna',
      b: [
        ['dj', 'Tono en un minuto: Luthadel, unos nueve meses después de la caída del lord Legislador; una banda de contrabandistas con barcaza. Luego lee:'],
        ['lee', `<p>Luthadel. Hace nueve meses que el lord Legislador cayó, y la ciudad todavía no sabe qué hacer con su libertad. El rey Elend habla de leyes y Asambleas; los nobles sonríen en público y afilan cuchillos en privado; los skaa siguen trabajando en las mismas fundiciones, bajo la misma ceniza.</p>
<p>Enge os reunió hace una semana con una llave en la mano —Cadme se la sacó a un criado de los Haught—, una caja fuerte y un nombre: Duvall Haught. Esta noche los Haught dan una «cena de gala», que es como se llaman ahora los bailes desde que Elend los prohibió. Enge espera con un bote en el canal, bajo el muro de la mansión. «Mientras esté cerca, nadie os oirá quemar», os ha dicho.</p>
<p>Ahora estáis agazapados en el tejado. La bruma sube por las paredes como una marea lenta y, abajo, alguien toca una sonata.</p>`],
        ['dj', 'Que se note el humo de cobre de Enge: es la primera vez que lo sienten y lo perderán en el capítulo 1. Yakza nota que su estaño se apaga un poco. Varek, explorador del grupo, ya ha marcado la ruta.'],
      ] },
    { id: 'e2', n: '2', t: 'El golpe: infiltración en la mansión', hora: '0:05', dur: '20 min',
      proy: 'Mansión Haught con bruma (Imagen)', musica: 'Tensión de golpe', minis: 'Ninguna',
      b: [
        ['lee', `<p>Desde aquí se ve todo: las ventanas encendidas, las siluetas que bailan sin llamarlo baile, los guardias con lanza que pasean por el jardín de dos en dos. Bajo vuestros pies hay una puerta de servicio cerrada con llave. Al otro lado, pasillos, guardias, nobles aburridos y, en algún sitio, el despacho de Duvall Haught.</p>
<p>Es la hora. ¿Quién va primero?</p>`],
        ['dj', 'Es la presentación de la banda. Cada jugador, en su turno, elige el obstáculo que toca, describe un rasgo físico de su PJ a la luz de un farol y narra cómo lo supera con lo que mejor sabe hacer. Después tira. Si propone otra habilidad que tenga sentido, acéptala con la misma CD.'],
        ['dj', '<b>Empeño: 4 éxitos antes de 3 fallos, obstáculos en orden.</b>'],
        ['tabla', ['Obstáculo', 'Pruebas'], [
          ['Entrar', 'Hurto CD 11 para la cerradura (ventaja con ganzúas) o Atletismo CD 12 para forzarla (ventaja con palanca).'],
          ['Guardias Haught', 'Percepción CD 10 para oír pasos, Deducción CD 13 para leer las rondas o Sigilo CD 11 para colarse.'],
          ['Pasillos en laberinto', 'Supervivencia CD 12 o Saber CD 10. Si guía alguien con Alta sociedad (Greux), éxito automático.'],
          ['Dos nobles en el pasillo', 'Son Duvall Haught y Delina Tekiel. Hurto CD 13 para disfrazarse de invitado o Engaño CD 12 para pasar por sirviente. Si Greux los entretiene, éxito automático.'],
        ]],
        ['lee', '<p><i>(Al llegar al cuarto obstáculo)</i> Dos risas doblan la esquina antes que sus dueños. Él es joven, guapo, con la sonrisa de quien nunca ha pagado nada. Ella lleva un vestido del color del vino y no se ríe del todo: mira.</p>'],
        ['dj', 'Duvall saluda a Greux con cariño y habla demasiado bien del «viejo Buvidas». Delina, amiga de su familia, también lo reconoce. Ella se fija en los demás PJs un segundo de más y sonríe sin decir nada. No los delata: no le interesan unos ladrones.'],
        ['dj', '<b>Varek</b>: entre los invitados, por una puerta entreabierta, ve la cara del oficial de la matanza: Yestal Haught, hermano de Duvall. Yestal no lo reconoce. Que lo vea de lejos, rodeado de guardias y en mitad del golpe: atacar hundiría el trabajo de toda la banda. Díselo al jugador sin que el resto lo entienda.'],
        ['dj', 'Ideas por PJ, para sugerir si alguien se queda en blanco:'],
        ['tabla', ['PJ', 'Lo que puede lucir'], [
          ['Yakza', 'Con estaño oye a los guardias antes de que doblen la esquina; la ganzúa.'],
          ['Seliera', 'Su porte de obligadora para pasar por personal de la casa; sus sombras de oro, si quiere mostrarlas.'],
          ['Cerwyl', 'Su feruquimia; conoce la distribución de las casas nobles por sus crónicas.'],
          ['Greux', 'Aplacar a los dos nobles; moverse por una cena de gala como en casa.'],
          ['Varek', 'Peltre o acero para subir por fuera o forzar la puerta sin ruido.'],
          ['Invitado', 'Lo que dé su pregenerado. Con Korril: empujar acero para subir al tejado o abrir la puerta de servicio de un tirón.'],
        ]],
        ['dj', '<b>Estaño (Yakza)</b>: sube la apuesta en sus pruebas. Con Oportunidad ve un detalle que le da éxito automático en la siguiente; con Complicación sus sentidos la saturan y pierde 1 de foco.'],
        ['dj', '<b>Resultado.</b> La alarma salta igualmente al llegar al despacho: alguien ve las cuerdas desde el jardín. Con éxito, los guardias empiezan Sorprendidos. Con fracaso, los esperan dentro y llega refuerzo en la ronda 2. Elige el combate según el resultado.'],
      ] },
    { id: 'e3', n: '3', t: 'Salta la alarma: despacho de Duvall', hora: '0:25', dur: '20 min',
      proy: 'Despacho de Duvall (Mapa, pág. 11 del PDF)', musica: 'Orquestal corto', minis: 'Los PJs y 3 guardias de casa (4.º en la ronda 2 si fallaron el empeño)',
      b: [
        ['combate', 'p01vpuno', 'Combate: empeño superado'],
        ['combate', 'p05xwxn7', 'Combate: empeño fallido'],
        ['lee', '<p>Una campana. Luego otra. En el jardín alguien grita «¡Cuerdas en el muro!». La puerta del despacho se abre de golpe y los guardias que lo custodiaban se dan la vuelta con las lanzas a medio levantar.</p>'],
        ['dj', 'Combate para aprender las reglas: explica turnos rápidos y lentos, rozar con foco y Esquivar antes de empezar. <b>Cuenta las rondas</b>: cuanto más tarden, menos sacan de la caja. El refuerzo se oye venir desde el este al final de la ronda 1 y pueden atrancar la puerta. Tras 3 rondas, los guardias que queden huyen.'],
        ['dj', '<b>Cinc</b>: cuando un guardia baje a la mitad de salud, avisa a quien tenga cinc de que se le ve el miedo. Con 1 de Investidura puede encenderlo y el guardia huye en su turno.'],
      ] },
    { id: 'e4', n: '4', t: 'La caja fuerte y la silueta calva', hora: '0:45', dur: '5 min',
      proy: 'Despacho de Duvall, sin cambios', musica: 'Se apaga el combate; silencio en seco cuando aparece la silueta', minis: 'Ninguna',
      b: [
        ['dj', 'La caja está tras una estantería de la pared oeste (marcas en el suelo). Quien queme acero ve una línea gruesa hacia la pared. Se abre con la llave que consiguió Cadme.'],
        ['lee', '<p>La puerta de hierro cede con un chasquido. Dentro: arquillas, muchas; un fajo de documentos escritos en una clave que no entendéis; una capa gris de tiras largas, una capa de bruma; y, envuelto en terciopelo, un vial pequeño con tapón rojo. Dentro del vial hay una cuenta de metal plateado, del tamaño de un guisante. En la etiqueta, con buena letra: «Para D. T.».</p>'],
        ['dj', 'Es atium; no saben qué es. Botín según las rondas de combate: 1 o menos, ballesta, armadura de cuero y 100 ar; 2, ballesta y 75 ar; 3, 40 ar.'],
        ['prop', 'manifiesto'],
        ['prop', 'permiso'],
        ['dj', 'Entre los documentos, <b>Seliera</b> reconoce su propio sello en un permiso: la reforma de los sótanos de la fortaleza Haught (entrada de su listado). Dale el permiso impreso a ella sola. No dice para qué era la obra.'],
        ['lee', '<p>Pasos. Muchos. Las cuerdas siguen donde las dejasteis y el muro baja hasta el canal, hasta el bote de Enge. Cuando el último de vosotros salta, alguien aparece en la puerta por la que acabáis de salir: una mujer con la cabeza rapada, recortada contra la luz del pasillo. No grita. No da la alarma. Solo os mira. Y luego se retira hacia dentro.</p>'],
        ['dj', 'Si Seliera la ve bien, reconoce los tatuajes de prelan; no sabe qué hace allí. En el bote, Enge pregunta quién había en la cena. Si alguien nombra a Delina Tekiel, se calla un momento, rema más rápido y cambia de tema. No van a la barcaza: Enge rema hasta su almacén de las Grietas, donde espera su gente.'],
      ] },
    { id: 'e5', n: '5', t: 'El almacén de Enge', hora: '0:50', dur: '15 min',
      proy: 'Almacén de Enge con luz cálida (Imagen)', musica: 'Folk cálido', minis: 'Opcionales: Enge, Cadme, Ramed y Mara',
      b: [
        ['lee', `<p>Las calles a esta hora son de la bruma y de quien no quiere ser visto. Enge amarra el bote junto a un almacén a oscuras y da dos golpes en la puerta. Abre Cadme, con un farol en la mano y todas sus joyas de chatarra tintineando.</p>
<p>—¡Seguís vivos! —Mira a Enge con fastidio—. Te debo diez perrillas.</p>
<p>—Veinte —dice Enge, y os empuja adentro—. Venga. Hay gente que quiere conoceros.</p>
<p>Dentro hace calor. Faroles, mantas, una olla al fuego y una veintena de obreros de las Grietas que se ponen en pie al veros entrar. Alguien empieza a aplaudir y los demás lo siguen.</p>`],
        ['dj', 'Es la gente de Enge: obreros de las Grietas a los que da trabajo y comida con lo que saca del contrabando. Aquí sí brilla la Enge ruidosa y leal. Descanso breve: tiran su dado de recuperación. Enge le pide a <b>Cerwyl</b>, la primera a la que invitó, que pase lo que pase apunte en su crónica los nombres de los que estén aquí esta noche.'],
        ['dj', '<b>Cynwise</b> está entre la gente de Enge: reencuentro con <b>Yakza</b>, aprecio y rencor a la vez. Propuesta: en cuanto oye que hay una obligadora detrás del encargo, se esfuma sin despedirse (otra vez), antes de la emboscada.'],
        ['dj', 'Tres conversaciones; que hablen con Cadme antes que con Tristin. Si hay prisa, junta a Cadme y Ramed:'],
        ['tabla', ['Quién', 'Qué cuenta'], [
          ['Cadme', 'Encantadora, joyas de chatarra. Identifica el atium: ahora todos lo buscan, también la gente de Elend, y venderlo atrae miradas. Greux la conoce de la corte. (Si viniera Handal, lo reconocería él antes: lo sacaba en Hathsin).'],
          ['Ramed', 'Gafas, cuidando de su hermana Mara. Descifra los documentos: un manifiesto de la casa Haught que envía mucho latón en polvo a un taller de las Grietas. Confiesa que lleva un registro de brumosos skaa de las Grietas.'],
          ['Tristin', 'Alto, pálido, vestido de noble, tic en un ojo. De la gente de Enge: fue él quien trajo el soplo de la cena. El próximo trabajo: un edificio de las Grietas donde se ha visto entrar a una obligadora. Mientras habla, mira quién guarda la cuenta.'],
        ]],
        ['prop', 'claro'],
        ['dj', '<b>Bronce</b>: quien queme bronce nota pulsos de Tristin (Alomancia CD 15 para saber que es latón). <b>Greux</b>, que también aplaca, lo nota por cómo se calma la sala.'],
      ] },
    { id: 'des', n: '', t: 'Descanso', hora: '1:05', dur: '5 min', proy: 'Negro (<kbd>B</kbd>)', musica: 'Nada', minis: '',
      b: [['dj', 'Pulsa <kbd>B</kbd> para dejar la proyección en negro. Prepara el mapa del almacén con la Luz anaranjada.']] },
    { id: 'e6', n: '6', t: 'Traidores en la bruma y emboscada', hora: '1:10', dur: '25 min',
      proy: 'Almacén (Mapa, pág. 18): Luz anaranjada en la ronda 1, más grande cada ronda', musica: 'Acción in crescendo', minis: 'Los PJs, Tristin y 3 mercenarios; 4 a 6 fichas de obreros que huyen',
      b: [
        ['combate', 'p0amrpja', 'Combate: emboscada en el almacén'],
        ['dj', 'Tristin sale por una puerta lateral. Lo ve quien quemara bronce, hablara con él o gane una tirada de Percepción. Si alguien intenta pararlo, aplaca: Disciplina CD 14 o queda aplacado (1 de foco para resistir). Seguirlo: Sigilo CD 13.'],
        ['lee', `<p><i>(Si lo siguen)</i> En el callejón de enfrente, Tristin se sacude la ceniza de los pantalones y se acerca a una figura alta envuelta en bruma. Ella da un paso hacia la luz: cabeza rapada, ojos fríos, tatuajes de obligadora alrededor, tan intrincados que solo puede ser una prelan.</p>
<p>—Los nuevos lo han conseguido —murmura Tristin—. Tienen el atium.</p>
<p>—Ha cambiado el plan. Lo quiero esta noche.</p>
<p>De la bruma salen hombres armados, en silencio, hacia el almacén. Ella deja caer una moneda al suelo y sale disparada hacia arriba, hasta el tejado de enfrente. Desaparece.</p>`],
        ['dj', 'Cada PJ que lo vea hace una contribución antes de la emboscada: avisar dentro (Liderazgo CD 12) o quedarse oculto (ventaja en su primer ataque). Fuera del almacén no los tapa nadie: si <b>Varek</b> quema cerca de Cemira, ella nota sus pulsos con bronce y ya tiene motivo para preguntar por él.'],
        ['lee', `<p>Las puertas del almacén revientan hacia dentro. Mercenarios con lanzas, gritos, un farol que cae y prende la paja. Detrás de ellos entra Tristin, impecable, con la bruma enroscándose a su espalda. Os encuentra con la mirada y sonríe.</p>
<p>—Tú. Dame el atium. Ahora.</p>`],
        ['dj', 'Quien no fue avisado empieza Sorprendido. Tristin y los mercenarios van a por quien lleva la cuenta. Enge, herida en el primer golpe, se queda sacando a su gente por el fondo (no lucha) y pide salvar el registro de brumosos (caja fuerte tras las cajas, Hurto CD 13) y los suministros (Disciplina CD 11 por barril).'],
        ['tabla', ['Regla', 'Cómo va'], [
          ['Fuego', 'Empieza en un área grande y crece 3 m por ronda; 1d6 de daño de energía a quien entre. Con acero o hierro se salta sin daño.'],
          ['Humo', 'Desde la ronda 3, desventaja a distancia salvo con estaño.'],
          ['Ayudar a los obreros', 'Liderazgo CD 14 o encender su valor con cinc. Da un éxito inicial en la huida (escena 8).'],
          ['Final', 'A las 3 rondas el fuego los echa a todos. Si Tristin tumba al portador, coge la cuenta y huye. A la mitad de salud se retira tras los mercenarios. Si cae, dejan su diario.'],
        ]],
        ['prop', 'diario'],
      ] },
    { id: 'e7', n: '7', t: 'Cemira en el tejado', hora: '1:35', dur: '5 min',
      proy: 'El almacén con todo el fuego', musica: 'El crescendo se corta: silencio cuando aparece ella', minis: 'Ninguna',
      b: [
        ['lee', `<p>Salís a la calle con el calor mordiéndoos la espalda. El almacén entero es una antorcha. A vuestro alrededor salen los vuestros entre el humo: Enge, con el abrigo chamuscado, sosteniendo a una mujer con la pierna rota; Ramed con Mara a la espalda; Cadme, quieta, mirando a los heridos.</p>
<p>Y en el tejado de enfrente, una columna de fuego la ilumina un instante: túnica del Ministerio, cabeza rapada, tatuajes. Esta vez no hay duda. Os está mirando a vosotros.</p>`],
        ['dj', 'Si Tristin tiene el atium, ella lo levanta entre dos dedos para que lo vean. Si no, señala a quien lo lleva: «Guárdamelo bien. Mañana vengo a por él». Antes de saltar, mira a Seliera:'],
        ['lee', '<p>—Hermana Seliera. Qué compañías.</p>'],
        ['corte', '<b>Plan B.</b> Si ya pasan de las 1:45, corta aquí, como estaba previsto: la huida y el refugio abren la sesión 2.'],
      ] },
    { id: 'e8', n: '8', t: 'Huida entre la bruma', hora: '1:40', dur: '10 min',
      proy: 'Negro (<kbd>B</kbd>): la bruma no deja ver nada', musica: 'Tensión de golpe, baja', minis: 'Ninguna',
      b: [
        ['lee', `<p>Las flechas siguen cayendo desde algún tejado: los mercenarios no piensan dejarlo aquí. Y la bruma, la de siempre, se cierra sobre vosotros. Se enrosca en los callejones, se traga las esquinas, borra las caras a tres pasos. Entre vosotros y un sitio seguro solo hay gris.</p>
<p>Enge os agarra del brazo. —A la barcaza no: Tristin sabe dónde amarramos. Tengo un sitio que no conoce nadie. Pero tenéis que ayudarme a sacar a los míos.</p>`],
        ['dj', '<b>Empeño: 4 éxitos antes de 3 fallos</b> para sacar a los obreros. Si en la emboscada alguien ayudó a los obreros, empiezan con 1 éxito. Quien queme estaño o no dependa de la vista tiene ventaja en todas sus pruebas. Cada fallo es un grupo de obreros que se pierde en la bruma.'],
        ['tabla', ['Obstáculo', 'Pruebas'], [
          ['Calles ahogadas en bruma', 'Saber CD 11 para orientarse por lo que recuerdan o Atletismo CD 12 para cargar con los heridos.'],
          ['Flechas a ciegas', 'Supervivencia CD 11 para señalar coberturas o Agilidad CD 13 para adelantarse y abrir camino. Buen momento para subir la apuesta.'],
          ['Silencio', 'Liderazgo CD 11 para calmar a los rezagados (o latón) o Medicina CD 12 para vendar y que vayan más rápido.'],
        ]],
        ['dj', '<b>Resultado.</b> Con éxito, Ramed, Mara, Cadme y cinco obreros siguen con ellos. Con 2 o 3 éxitos, solo Ramed, Mara y Cadme. Con fracaso, solo Cadme. Enge llega siempre. Apúntalo: son los aliados de la sesión 2 y del capítulo 3.'],
        ['dj', '<b>Yakza</b>: en un alto, un obrero de la red la señala: «Esa es la hija del Perro». El chivatazo de Tristin le cae encima hasta que se descubra la verdad. Si vas justo de tiempo, guárdalo para la sesión 2.'],
      ] },
    { id: 'e9', n: '9', t: 'Atando cabos en el refugio de Enge', hora: '1:50', dur: '10 min',
      proy: 'Negro (<kbd>B</kbd>)', musica: 'Folk cálido, muy bajo, o nada', minis: 'Ninguna',
      b: [
        ['lee', `<p>Enge os lleva al fondo de las Grietas, entre bloques de vecindad que se tuercen como dientes viejos. Sube una escalera que cruje, abre una puerta y susurra: —Rápido. Dentro, dentro.</p>
<p>El cuarto es tan estrecho que hay que pasar de lado entre una cama y una mesa coja. Un cuarto alquilado con otro nombre: ni la banda sabía que existía. Cuando entra el último, Enge cierra y echa el cerrojo. Estáis a salvo. Por ahora. Por primera vez en toda la noche, no sonríe.</p>
<p>—Tristin nos ha vendido.</p>`],
        ['dj', 'Es el «Putting the Pieces Together» del libro. Si alguien habló con Tristin, Enge pregunta qué le dijo; si no, Cadme o Ramed lo cuentan. Que los jugadores repasen los hechos, con Enge como guía:'],
        ['tabla', ['Lo que saben', 'De dónde'], [
          ['Tristin trabaja con una obligadora que quiere el atium.', 'El callejón, el tejado o el diario.'],
          ['Su «próximo trabajo» era un edificio de las Grietas.', 'Tristin en el almacén.'],
          ['Ese edificio recibe barriles de latón de los Haught.', 'El manifiesto descifrado: calle de los Tintoreros, el taller sin rótulo.'],
          ['El latón es el metal de los aplacadores, y Tristin lo es.', 'El bronce, Greux o Alomancia CD 15.'],
          ['Si tienen el diario: Cemira le prometió un apellido noble a cambio de la cuenta.', 'Diario de Tristin.'],
        ]],
        ['dj', 'La conclusión a la que tienen que llegar (empújalos con Enge si hace falta): alguien con dinero paga aplacadores para que las Grietas no levanten la cabeza ni pidan nada a la Asamblea, y el «próximo trabajo» de Tristin era otra trampa para ellos. No hace falta que digan los Haught: basta con el taller sin rótulo.'],
        ['lee', `<p>Enge aprieta los labios. —Paz para los cansados —dice, y escupe en el suelo—. Eso es lo que les venden a los míos.</p>
<p>Entonces suenan tres golpes en la puerta. Secos. Nadie respira. Enge apaga el farol con dos dedos y saca el cuchillo.</p>`],
        ['corte', '<b>Corta ahí, a negro.</b> La sesión 2 abre con quien llama. Por defecto, Cadme, si se perdió en la huida, o un chico de los recados de Enge si no: los mercenarios peinan las Grietas casa por casa. Después, el descanso largo y el plan. Si sobra tiempo antes de los golpes, pregunta a cada jugador qué es lo último que piensa su PJ antes de dormir.'],
      ] },
  ],
  props: {
    manifiesto: { f: 'manifiesto-haught-cifrado.pdf', t: 'Manifiesto Haught (cifrado)', cuando: 'Escena 4, entre los documentos de la caja fuerte', d: 'En el alfabeto de acero. Lo descifra Ramed en el almacén, o quien tenga Criptografía.', a: 'mesa' },
    claro: { f: 'manifiesto-haught-en-claro.pdf', t: 'Manifiesto Haught (en claro)', cuando: 'Escena 5, cuando Ramed lo descifra', d: 'Latón molido a un taller sin rótulo de la calle de los Tintoreros. La contraseña: «paz para los cansados».', a: 'mesa' },
    clave: { f: 'manifiesto-haught-clave.pdf', t: 'Clave del manifiesto', cuando: 'Solo para ti', d: 'Texto y transcripción letra a letra, por si alguien intenta descifrarlo en mesa.', a: 'dj' },
    permiso: { f: 'permiso-sotanos-haught.pdf', t: 'Permiso de reforma de los sótanos Haught', cuando: 'Escena 4, solo a Seliera', d: 'Licencia de obra con su sello: muros dobles, puerta con cerrojo por fuera, cámara sin ventanas. Se cobra en el capítulo 3.', a: 'mesa' },
    diario: { f: 'diario-de-tristin.pdf', t: 'Diario de Tristin', cuando: 'Escena 6, si Tristin cae', d: 'Dos páginas a mano: la copia parcial del registro de Ramed, el trato con «C.» y la última página.', a: 'mesa' },
  },
  anotar: [
    '<b>El atium</b>: quién lo lleva o si se lo quedó Tristin.',
    '<b>Tristin</b>: si vive, si escapó con la copia del registro, si dejaron su diario.',
    '<b>El registro de brumosos</b>: si lo salvaron entero. Es la lista que usará Duvall en el capítulo 3.',
    '<b>Obreros salvados</b> en la huida: aliados en la sesión 2 y en el capítulo 3.',
    '<b>Caras vistas</b> por Duvall, Delina o la gente de la mansión: pueden reconocerlos en el baile del capítulo 2.',
    '<b>Lo que Enge sabe</b>: esta vez está toda la sesión, así que apunta lo que oyó en el bote, en el almacén y en el refugio. NeBaal no estuvo ahí.',
    '<b>La gente de Enge</b> que se salvó: cuando Enge muera en el capítulo 1, alguien tendrá que hacerse cargo de ellos.',
    '<b>Cynwise</b>: si Yakza habló con ella y cómo se fue.',
  ],
};
