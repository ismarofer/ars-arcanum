/* Apuntes de la campaña «El legado de los nacidos de la bruma» (Era 1): datos de la vista #/apuntes (solo Modo DJ, se carga bajo demanda).
   M: momentos de la línea temporal · PJ, L: nombres de PJs y lugares · P: PNJs [id, nombre, papel, grupo, [lugares], fuente, cómo jugarlo, [[momento, hecho, fuente]], {pj: vínculo}]
   PJH: hilos de cada PJ [título, [[momento, hecho, fuente]], nota] · EX: nodos sin ficha · N: nodos del grafo [id, nombre, subtítulo, x, y, tipo] · E: aristas [a, b, etiqueta, tipo, curva, discontinua, posición de la etiqueta]
   Fuentes: L = libro de Legado, H = Hope in Ashes, N = nuestro (trasfondos, notas del DJ y prólogo). CONTIENE DESTRIPES. */
window.AP_LEGADO = (function () {
const M=[
{id:'pas',t:'Antes del Colapso',d:'hasta 1023 IF',p:'Imperio Final',s:[
['Vadilek Elariel, obligador de una rama menor de los Elariel, sueña con una utopía noble sin lord Legislador. Entrena a la Élite Dorada: Delina, Shan, Idren, Triss, Yestal, Duvall, los Buvidas y su sobrina Enge.','L'],
['Vadilek pide a Enge que se infiltre en el Ministerio. Ella se niega, renuncia a su título y huye; acaba formando una banda de contrabandistas skaa en una barcaza robada. Vadilek se infiltra él mismo y se convierte en inquisidor.','L'],
['Vadilek descubre el nicrosil y monta un laboratorio secreto en Urteau. Firma un Contrato con NeBaal, kandra de los Elariel desde hace dos siglos.','L'],
['Lord Habren entrega al convento de Erudean a una hija ilegítima con una noble: Seliera. Unos cuatro años después mata a una skaa embarazada de él; Kizo saca a la niña del vientre, Yakza, y Habren lo chantajea para que le haga de chivato.','N'],
['Seliera crece bajo el sumo prelado Tevidian Tekiel. Su rival Cemira espía para él y descubre que es augur. A los dieciséis, Seliera ve una matanza de skaa (los obreros de los túneles) y no actúa; durante diez años firma papeles que le pesan.','N'],
['El Ministerio ejecuta a los skaa que excavan túneles secretos bajo Luthadel. Kandor escapa con el secreto.','L'],
['Un inquisidor, Vadilek, mata a la familia de Cerwyl en Terris. Fadwal, hermano de Bezryl, se llevan de niño para hacerlo mayordomo.','N']],n:['vad','eng','neb','hab','tev','cem','kiz','kan','fad','del']},
{id:'col',t:'El Colapso',d:'1023 IF',p:'Luthadel',s:[
['Muere el lord Legislador y triunfa la rebelión skaa. Vadilek aprovecha el caos para hacerse con textos hemalúrgicos.','L'],
['Vadilek mata a Kizo; Yakza, con veintiún años, le dispara un virote. Enge sabía que disparaba a su tío.','N'],
['Seliera huye del Ministerio con el anillo de sellos. Los inquisidores destituyen a Tevidian y Cemira se lleva los papeles del convento: sabe de quién es hija Seliera.','N'],
['La casa Tekiel se retira de Luthadel y los asesinos de la casa Hasting matan a casi toda la familia de Delina. Vadilek la convence de no intervenir.','L'],
['La plantación de Habren se queda sin brazos y su casa sin dinero.','N']],n:['vad','kiz','tev','cem','del','hab']},
{id:'ano',t:'El último año',d:'1023-1024 IF',p:'Luthadel y Urteau',s:[
['Shan Elariel muere en un intento de asesinato contra Elend; Anastas queda con el brazo dañado. Idren Seeris acepta sacrificarse para potenciar un clavo.','L'],
['Vadilek encarcela y tortura a más de mil skaa de Urteau, Cynwise entre ellos, y forja el Clavo de la Eternidad unos meses antes del capítulo 1.','L'],
['La Élite Dorada compra a Habren un escaño en la Asamblea. Cemira pasa a ser su buscadora de confianza.','L/N'],
['Duvall se implanta un clavo de cinc. NeBaal espía a la banda de Enge durante meses.','L'],
['El golpe de Cynwise mata por accidente al hijo legítimo de Habren, que desde entonces la busca. Yakza se queda sola y es la última en llegar a la barcaza.','N']],n:['shan','anas','idr','cyn','hab','cem','duv','neb','yak']},
{id:'pro',t:'Prólogo: Hope in Ashes',d:'primavera de 1024 IF',p:'Luthadel: mansión Haught y las Grietas',s:[
['Sesión 1. Cadme encarga robar la caja fuerte de Duvall durante una cena de gala en la mansión Haught. Dentro hay una cuenta de atium en un frasco «Para D. T.»: un regalo para Delina, que está en la cena.','H/N'],
['En el almacén de la tía Janna, Cadme identifica el atium y Ramed descifra que los Haught mandan latón a las Grietas. Tristin vende la banda a la prelan Cemira, que ataca el almacén y lo quema.','H'],
['Sesión 2. Huida entre la bruma, Enge se une al plan y la banda asalta el puesto de aplacadores de las Grietas (Avras y Barns). Combate en los tejados: Cemira ofrece a Seliera pasarse a su bando y escapa.','H/N'],
['Final: Enge recibe en la barcaza una carta firmada «V.» y la guarda en su escritorio.','N']],n:['duv','del','cad','jan','tri','cem','pst','eng','hab']},
{id:'c1',t:'Cap. 1: Ecos de lo perdido',d:'verano de 1024 IF',p:'Urteau y el canal',s:[
['La banda roba una urna plateada en Urteau para Cadme (es el regalo de compromiso de Delina). Vadilek atrae a Enge a la sastrería Velstane, tapadera del Crisol Secreto.','L'],
['En el ritual, Vadilek elige a Enge y se sacrifica. Delina mata a Enge por celos. NeBaal se lleva el Clavo y toma sus huesos.','L'],
['En el Crisol: Silia busca textos, Murn se ofrece a entregarse, la bestia hemalúrgica anda suelta y Cynwise y otros cuatro presos esperan rescate. Yakza y Cerwyl reconocen el retrato de Vadilek.','L/N'],
['Puesto de control del canal montado por Silia y Caridus. Uno de los guardias fue carcelero del Convicto.','L']],n:['cad','vad','del','neb','eng','sil','murn','cyn','tus']},
{id:'c2',t:'Cap. 2: Tras las máscaras doradas',d:'otoño de 1024 IF',p:'Canal, Luthadel y Fellise',s:[
['21 días de canal: «Enge» cuenta su infancia. En Luthadel, Cadme entrega la invitación al baile de máscaras de Guiverre Seeris en Fellise (Elend prohibió los bailes en Luthadel).','L'],
['En el baile: Kliss, Habren rondando a Delina, Triss y Yestal. Se anuncia el compromiso de Delina con Anastas, que ama a Cadme. Guiverre decide si traiciona a la Élite.','L'],
['Habren y Yakza se reconocen; Kliss propone el rumor de la hija skaa de Habren. Cemira acompaña a Habren y reconoce a Seliera.','N'],
['Delina llega con veinte mataneblinos: huida por el laberinto de setos y persecución en carruaje. Straff Venture empieza el asedio de Luthadel.','L']],n:['cad','gui','anas','del','kli','hab','cem','yes','sap']},
{id:'c3',t:'Cap. 3: Multitud y élite',d:'otoño de 1024 IF',p:'Luthadel asediada',s:[
['Cett se une al asedio y Brisa vuelve. Huelga en Construcciones Kandor: Bezryl media y Cynwise organiza a los obreros. Incendio del almacén.','L'],
['Investigación: los accidentes los provoca Duvall, que enciende a los obreros con cinc y secuestra brumosos desde la enfermería Haught. Intento de secuestro, manifestación y asalto a la fortaleza Haught, donde está Fadwal.','L'],
['Habren bloquea en la Asamblea cualquier denuncia. Cemira pregunta por Yakza en Luthadel buscando a Cynwise.','N'],
['Negociación con Demoux: la banda elige quién dirige Construcciones Kandor y a quién confía el secreto de la cripta.','L']],n:['kan','bez','cyn','duv','fad','yan','dem','hab','cem','pre','rog']},
{id:'c4',t:'Cap. 4: La cripta de la eternidad',d:'invierno de 1024 IF',p:'Luthadel, túneles y campamentos',s:[
['Reunión de planificación con los aliados. Robo de suministros en el campamento de Straff (Zane, Amaranta, Jedd, la abuela Hilde) y de planos en la fortaleza Hasting, ocupada por Cett.','L'],
['Guiverre, si es aliado, llega huido de Fellise y avisa de que Delina viene a por ellos. Se construye la cripta en los túneles.','L'],
['Delina ataca en los muelles. NeBaal confiesa quién es y pide sacar los fragmentos del Mapa Dorado a Tresting durante la batalla de Luthadel.','L'],
['Confrontación de Yakza y Seliera con Habren, con Cemira a su lado.','N']],n:['cyn','cad','anas','dem','kan','bez','zan','ama','jed','hil','cet','gui','del','neb','hab','cem']},
{id:'e2',t:'Era 2',d:'unos 300 años después',p:'Elendel',s:[
['NeBaal pasa tres siglos preso en una urna plateada. La Élite Dorada sobrevive como la Orden de los Mil Ojos; el Trío Dorado busca el Mapa Dorado. Los Guardianes nacen de los aliados de la Era 1.','L']],n:['neb']}
];
const PJ={nob:'Noble',con:'Convicto',vet:'Veterano',cer:'Cerwyl',yak:'Yakza',sel:'Seliera'};
const L={urt:'Urteau',can:'Canal',lut:'Luthadel',gri:'Las Grietas',hau:'Fortaleza Haught',kan:'Construcciones Kandor',asa:'Asamblea',fel:'Fellise',has:'Fortaleza Hasting',ven:'Campamento Venture',tre:'Tresting',min:'Ministerio'};
// [id,nombre,rol,grupo,lugares,fuente,interpretar,[[momento,texto,fuente]...],{pj:texto}]
const P=[
['eng','Enge (Engeanthe Elariel)','jefa de la banda, ahumadora','Banda',['lut','urt'],'L','Indecorosa, alentadora, leal. Meta: triunfar lejos de su familia. Pelo castaño rojizo con flequillo, sonrisa contagiosa, abrigo grueso y botas.',[
['pas','Huérfana, criada por su tío Vadilek. Ocultaba con su cobre a la Élite y salvó muchas veces a Delina. Huyó cuando él quiso meterla en el Ministerio.','L'],
['pro','Se une al asalto del puesto de las Grietas con su humo. Recibe la carta de «V.» y la guarda.','N'],
['c1','Vadilek la elige para el Clavo. Delina la mata en el ritual; desde aquí «Enge» es NeBaal.','L']],
{nob:'vínculo 1',con:'vínculo 2',yak:'vínculo 3',cer:'vínculo 4',vet:'vínculo 5',sel:'vínculo 6; guarda el secreto de su oro'}],
['neb','NeBaal','kandra de sexta generación','Élite Dorada',['lut','urt','tre'],'L','Comprometide, reservade, esperanzade. Meta: proteger el legado de Vadilek y encontrar una comunidad. Pasa la Era 1 con el cuerpo de Enge.',[
['pas','Sirvió a los Elariel más de dos siglos y siempre quiso a Enge. Vadilek le hace firmar un Contrato: si él cae, llevar el Clavo a un heredero digno.','L'],
['ano','Espía a la banda durante meses. No conoce los secretos que solo Enge sabía.','L'],
['c1','Se lleva el Clavo y toma los huesos de Enge.','L'],
['c2','Se queda en la barcaza con el Clavo; evita quemar metal y alega debilidad.','L'],
['c4','Se sacrifica ante Delina o confiesa. Crea el Mapa Dorado y pide a la banda sacarlo a Tresting.','L'],
['e2','Preso trescientos años en una urna plateada; vuelve en el capítulo 6.','L']],
{con:'Cadme le avisa de los informadores de Vadilek',nob:'si toca sus emociones nota algo raro'}],
['vad','Vadilek Elariel','obligador, inquisidor, fundador de la Élite','Élite Dorada',['urt','min'],'L','Muere en el capítulo 1: se le conoce por su retrato, sus notas y su tinta.',[
['pas','Funda la Élite Dorada, se hace inquisidor, crea el Clavo con Murn. Mata a la familia de Cerwyl.','L/N'],
['col','Mata a Kizo; Yakza le dispara.','N'],
['ano','Tortura a más de mil skaa de Urteau.','L'],
['pro','Firma la carta «V.» que recibe Enge.','N'],
['c1','Se sacrifica en el ritual. Su cadáver yace en el Crisol y su retrato está en C7.','L']],
{yak:'mató a Kizo; ella le disparó',cer:'mató a su familia; la tinta de sus escritos',sel:'su nombre está tapado en «Presos a Urteau»'}],
['del','Delina Tekiel','nacida de la bruma, villana de la Era 1','Élite Dorada',['fel','lut','urt'],'L','Directa, colérica, competitiva. Meta: saber qué pasó con Enge, recuperar el Clavo y heredar al lord Legislador. Imponente, cicatriz en la mejilla izquierda (Shan), trenzas.',[
['pas','Prima del jefe de la casa Tekiel. Alumna más entregada de Vadilek, rival de Shan y amiga íntima de Enge.','L'],
['col','Los Hasting matan a casi toda su familia; no intervino y la culpa la carcome.','L'],
['pro','Invitada a la cena de los Haught: el atium robado era su regalo.','N'],
['c1','Mata a Enge en el ritual y se lleva el entramado de Vadilek.','L'],
['c2','Se compromete con Anastas en el baile de Guiverre y persigue a la banda con veinte mataneblinos.','L'],
['c3','Manda desde Fellise; Duvall busca su favor.','L'],
['c4','Ataca a «Enge» en los muelles con atium. Captura a NeBaal o cae.','L']],
{nob:'amiga de su familia; le echa en cara su traición',yak:'Habren la ronda en el baile'}],
['duv','Duvall Haught','lanzamonedas y hemalurgo','Élite Dorada',['hau','lut'],'L','Condescendiente, calculador, amoral. Meta: demostrar la superioridad noble y ganarse a Delina. Joven, ojos negros, pelo rubio engominado.',[
['pas','Pupilo de Vadilek y Murn; ayudó a montar el entramado del Clavo.','L'],
['ano','Se implanta un clavo de cinc y abre su enfermería gratuita.','L'],
['pro','Le roban de la caja fuerte el atium para Delina. Manda latón al puesto de las Grietas.','H/N'],
['c1','Murn le dedica notas en los márgenes de su cuaderno.','L'],
['c2','Asiste al baile.','L'],
['c3','Provoca los accidentes de Kandor, secuestra brumosos (Fadwal) y quiere a Bezryl. Jefe final en la fortaleza Haught; pelea hasta morir.','L']],
{nob:'le escribe antes de la manifestación',sel:'firmó la obra de sus sótanos',cer:'puede ir a por ella'}],
['hab','Lord Haltier Habren','miembro de la Asamblea','Élite Dorada',['asa','lut','fel'],'L/N','Títere de la Élite por dinero y miedo. Puede haber reconciliación o ser un villano más.',[
['pas','Entrega a Seliera al convento y mata a la madre de Yakza; chantajea a Kizo.','N'],
['ano','La Élite le compra el escaño. Su hijo legítimo muere en el golpe de Cynwise.','L/N'],
['pro','Cemira roba el atium para él.','N'],
['c2','Ronda a Delina en el baile. Reconoce a Yakza; se altera al ver juntas a Yakza y Seliera.','L/N'],
['c3','Bloquea en la Asamblea las denuncias contra el sabotaje.','L/N'],
['c4','Confrontación con sus dos hijas.','N']],
{yak:'su padre secreto',sel:'su padre secreto'}],
['cem','Prelan Cemira','nacida de la bruma oculta, buscadora de Habren','Prólogo',['gri','lut','min'],'H/N','Antes Dammel. Pasa por buscadora; su bronce y su espionaje la subieron a prelan. No puede morir en el prólogo.',[
['pas','Criada en el convento de Erudean, espía de Tevidian, descubre que Seliera es augur.','N'],
['col','Se lleva los papeles del convento.','N'],
['pro','Compra a Tristin, quema el almacén de Janna, roba el atium y ofrece a Seliera pasarse a su bando.','H/N'],
['c2','Va al baile con Habren y nota el estaño de Yakza.','N'],
['c3','Pregunta por Yakza en Luthadel buscando a Cynwise.','N'],
['c4','Está con Habren; vende el registro del convento o lo usa contra Seliera.','N']],
{sel:'rival del convento; sabe de quién es hija',yak:'la rastrea'}],
['murn','Murn','hemalurgo, antiguo obligador','Élite Dorada',['urt'],'L','Resignado, cobarde, excéntrico. Meta: expiar sus errores. Sesenta años, encorvado, cabeza afeitada.',[
['pas','Investigador del Cantón de la Inquisición; ayuda a Vadilek a crear el Clavo.','L'],
['c1','En su laboratorio (C8): la bestia hemalúrgica es su experimento. Lleva las llaves de la celda y pide ayuda para entregarse.','L']],
{sel:'momento de legado del cap. 1; confirma «Presos a Urteau»'}],
['sil','Silia y Caridus Buvidas','mellizos de la Élite','Élite Dorada',['urt','can'],'L','Silia es impaciente; Caridus, temerario.',[
['c1','Silia busca textos hemalúrgicos en el Crisol. Montan el puesto de control del canal y atacan la barcaza si falla el empeño.','L'],
['c2','Van al baile si sobrevivieron; uno reta a un PJ a un «crisol».','L']],
{con:'su carcelero está en el puesto'}],
['shan','Shan Elariel','pupila favorita de Vadilek, muerta','Élite Dorada',[],'L','Prima de Anastas. Le hizo la cicatriz a Delina.',[
['ano','Muere en un intento de asesinato contra Elend.','L'],
['c1','Su busto está en la sala de reuniones.','L']],{}],
['idr','Idren Seeris','hijo de Guiverre, sacrificado','Élite Dorada',['urt'],'L','',[
['ano','Se sacrifica para potenciar un clavo.','L'],
['c1','Su cadáver lleva una carta de su padre rogándole que vuelva a casa.','L']],{}],
['yes','Yestal Haught y Triss Urbain','miembros de la Élite','Élite Dorada',['fel'],'L','Yestal es hermano de Duvall; los dos eran amigos de Idren.',[
['c2','En el baile. Yestal puede retar a un PJ a un «crisol».','L']],{}],
['gui','Guiverre Seeris','anfitrión del baile, buscador','Nobleza',['fel','lut'],'L','Interesado, afable, culto. Meta: el éxito de la casa Seeris. Melena negra, bigote fino, anillos.',[
['ano','Pierde a su hijo Idren por el plan de Vadilek y duda de la Élite.','L'],
['c1','Su nombre aparece subrayado en el libro de Velstane: compró la urna.','L'],
['c2','Organiza el baile; Delina le encarga buscar a Enge. Comparte sus notas de hemalurgia y se alía o no con la banda.','L'],
['c4','Si es aliado, huye de Fellise sin anillos y avisa de Delina.','L']],
{cer:'tiene una obra suya',sel:'le debe un favor (expediente Seeris)',nob:'lo conoce de la corte'}],
['anas','Anastas Elariel','nacido de la bruma, poeta','Nobleza',['fel','lut'],'L','Indeciso, sincero, romántico. Brazo en cabestrillo.',[
['ano','Herido en el intento contra Elend.','L'],
['c2','Prometido de Delina, pero ama a Cadme («Sarafine»). Puede fugarse con ella.','L'],
['c4','Si se fugó, se casa en secreto con Cadme y ayuda con los planos de Hasting.','L']],
{nob:'amigo de infancia'}],
['cad','Cadme','intermediaria y estafadora','Banda',['lut','gri'],'L/H','Deslumbrante, inquieta, coqueta. Meta: libertad y beneficios. Bajita, rizos perfectos.',[
['pas','Estuvo presa con el Convicto. Rebelde skaa.','L'],
['pro','Encarga el golpe a los Haught e identifica el atium. Amiga de Janna.','H/N'],
['c1','Encarga el robo de la urna de Urteau.','L'],
['c2','Entrega la invitación al baile; drama con Anastas; silbatos de cuervo.','L'],
['c4','Planifica la cripta y puede llevar un fragmento del mapa.','L']],
{con:'presos juntos'}],
['kli','Kliss Gardre','cotilla de la corte','Nobleza',['fel'],'L','Rubia y bajita, traficante de información.',[
['c2','Propone a Yakza difundir un rumor; vende rumores por 25 arquillas.','L']],{yak:'el rumor de la hija skaa de Habren'}],
['cyn','Cynwise','adolescente skaa, líder obrera','Aliados',['urt','kan','lut'],'L','Mordaz, observadore, valiente. Abrigo con bolsillos ocultos.',[
['ano','Su golpe mata al hijo de Habren. Cae presa en Urteau.','N/L'],
['c1','Presa en el Crisol con otros cuatro skaa.','L'],
['c2','Aloja a los refugiados en un almacén de Luthadel.','L'],
['c3','Organiza la huelga y la manifestación; propone un colectivo de trabajadores.','L'],
['c4','Puede llevar un fragmento del mapa.','L']],
{yak:'vieja amiga; mató sin querer a su medio hermano'}],
['tus','Tuss, Aime, Roben y Pella','refugiados de Urteau','Aliados',['urt','lut'],'L','',[
['c1','Presos en el Crisol. Tuss reconoce al Veterano.','L'],
['c4','Ayudan a construir la cripta si los realojaron.','L']],{vet:'Tuss lo idolatra'}],
['kan','Kandor','dueño de Construcciones Kandor','Aliados',['kan','lut'],'L','Desdeñoso, astuto, tenaz. Bastón de caoba, ropa ostentosa.',[
['pas','Trabajó en los túneles del Ministerio y escapó.','L'],
['c3','Huelga, accidentes y la oferta: los túneles a cambio de resolver la crisis.','L'],
['c4','Si dirige la empresa, aporta materiales. Construyó una cámara en la fortaleza Hasting.','L']],
{yak:'quiere ser su mentor',sel:'reconoce el sello de su listado (túneles)'}],
['bez','Bezryl','guardadora de Terris','Aliados',['kan','lut'],'L','Digna, compasiva, preocupada. Joyas de cobre.',[
['c3','Media en la huelga y busca a su hermano Fadwal. Duvall la quiere para sus clavos.','L'],
['c4','Si dirige la empresa, aporta planos. Puede llevar un fragmento a Tathingdwen.','L']],
{cer:'guardadoras; le pide ayuda con el discurso'}],
['fad','Fadwal','mayordomo terrisano','Aliados',['hau'],'L','',[
['c3','Preso dos semanas en la cámara secreta de Duvall. Duvall lleva su anillo.','L']],{}],
['yan','Yannen','médico de la enfermería Haught','Aliados',['hau'],'L','',[
['c3','Extorsionado por Duvall. Pide a Seliera que sea mecenas de la enfermería.','L']],{sel:'la conoce del Ministerio'}],
['dem','Demoux','capitán de la guardia','Aliados',['lut'],'L','Prudente, devoto, formal. Predica sobre el Superviviente.',[
['c3','Media en la negociación de Kandor.','L'],
['c4','Aporta trabajadores de la Iglesia.','L']],{vet:'lo admira'}],
['pre','Preece','obrera rebelde','Aliados',['kan'],'L','',[['c3','Entre los rebeldes encendidos del almacén.','L']],{con:'le debe un favor de prisión'}],
['rog','Rogier','padre de un obrero muerto','Aliados',['kan'],'L','',[['c3','Su hijo nunca volvió de la enfermería Haught.','L']],{}],
['cet','Ashweather Cett','señor de la guerra','Nobleza',['has'],'L','Arrogante, táctico, desagradable. No puede andar. Fue poeta.',[
['c3','Se une al asedio.','L'],['c4','Ocupa la fortaleza Hasting y busca apoyos para ser rey.','L']],{cer:'la trata de colega'}],
['zan','Zane','nacido de la bruma de Straff','Otros',['ven'],'L','Hijo ilegítimo de Straff.',[['c4','En el campamento Venture; puede unirse a la pelea.','L']],{}],
['ama','Amaranta','herbolaria de Straff','Otros',['ven'],'L','Trabaja en secreto contra él.',[['c4','Su consejo dobla el botín del robo.','L']],{}],
['jed','Jedd','soldado de Straff','Otros',['ven'],'L','',[['c4','Antiguo camarada del Veterano.','L']],{vet:'le salvó la vida'}],
['hil','Abuela Hilde','controla un pasadizo','Otros',['lut'],'L','',[['c4','Cobra 20 arquillas por salir de la ciudad.','L']],{}],
['sap','Saphee','antigua recluta','Otros',['lut','fel'],'L','',[['c2','Quiere que el Veterano sirva a los Seeris.','L']],{vet:'lo idolatra'}],
['tev','Tevidian Tekiel','sumo prelado','Ministerio',['min'],'N','',[
['pas','Mentor de Seliera; ordenó la matanza que ella vio. Sabía de quién era hija.','N'],
['col','Destituido por tener hijos con una skaa.','N']],{sel:'mentor; obligador desdeñoso del cap. 1'}],
['kiz','Kizo','representante skaa, muerto','Banda',[],'N','',[
['pas','Saca a Yakza del vientre de su madre muerta y la cría. Hace de chivato de Habren para salvarla.','N'],
['col','Muere a manos de Vadilek.','N']],{yak:'la crio'}],
['jan','Tía Janna, Ramed y Mara','red skaa de las Grietas','Prólogo',['gri'],'H','Janna: mayor, pañuelo rojo. Ramed (elle) descifra documentos y lleva un registro de brumosos skaa; cuida de su hermana Mara.',[
['pro','Acogen a la banda, pierden el almacén y ayudan a asaltar el puesto.','H'],
['c3','Aliados en la Luthadel asediada.','N']],{cer:'Janna le pide apuntar los nombres de los muertos'}],
['tri','Tristin','aplacador traidor','Prólogo',['gri'],'H','Alto, pálido, vestido de noble, tic en un ojo. La rebelión es una oportunidad para él.',[
['pro','Vende la banda a Cemira y lidera la emboscada. Su diario lo delata.','H']],{}],
['pst','Avras y Barns','aplacadora y buscador','Prólogo',['gri'],'H','Avras Teniert, noble menor; Barns tararea siempre la misma canción.',[
['pro','Aplacan a los obreros desde el puesto de las Grietas.','H']],{}]
];

const PJH={
nob:['Noble (aplacador)',[['c1','Identifica los bustos de la Élite; Delina era amiga de su familia y reaccionó cuando lo expulsaron.','L'],['c2','Amigo de infancia de Anastas, prometido de Delina; puede ayudarle a fugarse con Cadme. Delina le ofrece volver «a las buenas compañías».','L'],['c3','Duvall le escribe y le pide que mate a Enge.','L'],['c4','Delina le echa en cara su traición: daño doble en ambos sentidos.','L'],['pas','Conoce a Guiverre de la corte y el «hospital» de Duvall.','N']],'Vínculo con Enge: 1. Sin backstory aún.'],
con:['Convicto (feruquimista)',[['pas','Preso con Cadme; le hizo un favor a Preece. Sacaba atium en los Pozos de Hathsin.','L/N'],['c1','Un soldado del puesto de control del canal fue su carcelero.','L'],['c2','Cadme le avisa de los informadores de Vadilek.','L'],['c3','Puede calmar a Preece y los rebeldes en el incendio.','L'],['c4','Deja sus marcas en la cripta.','L']],'Vínculo con Enge: 2. Sin backstory aún.'],
vet:['Veterano (nacido de la bruma)',[['c1','Tuss lo reconoce como héroe en el Crisol.','L'],['c2','Saphee quiere llevarlo con los Seeris.','L'],['c3','Demoux lo admira.','L'],['c4','Le salvó la vida a Jedd, ahora soldado de Straff.','L'],['pro','Puede quemar el atium del prólogo.','N']],'Vínculo con Enge: 5. Sin backstory aún.'],
cer:['Cerwyl (Cronista)',[['pas','Vadilek mató a su familia en Terris.','N'],['c1','La tinta de Vadilek; reconoce su retrato.','L/N'],['c2','Guiverre tiene una obra suya. Comparte la escena con Seliera: una tiene su gratitud y la otra su admiración.','L/N'],['c3','Bezryl le pide ayuda con el discurso y la crónica de la manifestación.','L'],['c3','Con Seliera en la Fortaleza Haught: la enfermería de Yannen está donde tienen a Fadwal.','L/N'],['c4','Puede contrastar con Bezryl la técnica de la trampa de Seliera.','N'],['c4','Cett la trata de colega de las letras.','L']],'Vínculo con Enge: 4, la primera de la banda. Con Yakza: el mismo verdugo, Vadilek; las dos reconocen su retrato en C7. Con Seliera: guarda rencor a los obligadores por su familia y por Terris; fricción en escena, sin forzarla. En el cap. 3, Bezryl (amiga de Cerwyl) y Cynwise (amiga de Yakza) compiten por Construcciones Kandor.'],
yak:['Yakza (Pilluela)',[['pas','Hija secreta de Habren; Kizo la sacó del vientre de su madre muerta y la crio.','N'],['col','Vadilek mata a Kizo y ella le dispara un virote.','N'],['c1','Cynwise, su vieja amiga, está presa en el Crisol.','L'],['c2','Kliss le propone un rumor: la hija skaa de Habren. Habren la reconoce.','L/N'],['c3','Kandor quiere ser su mentor; Cemira pregunta por ella.','L/N'],['c4','Confrontación con Habren.','N']],'Vínculo con Enge: 3. Medio hermana de Seliera. Con Cerwyl: Vadilek también mató a la familia de ella; las dos reconocen su retrato en C7.'],
sel:['Seliera (Funcionaria)',[['pas','Hija secreta de Habren, criada en el convento. Mentor: Tevidian Tekiel; rival: Cemira. Firmó el listado.','N'],['col','Huye con el anillo de sellos.','N'],['pro','Cemira la llama «hermana» y le ofrece pasarse a su bando.','N'],['c1','Murn le pide ayuda para entregarse.','L'],['c2','Tapa un escándalo en el baile; Cemira la reconoce.','L/N'],['c3','Yannen le pide ser mecenas de la enfermería.','L'],['c4','La técnica de la trampa; confrontación con Habren.','L/N']],'Vínculo con Enge: 6. Cerwyl, guardadora, recela de los obligadores. Su listado: túneles (Kandor), presos a Urteau (Vadilek), sótanos Haught (Duvall), expediente Seeris (Guiverre), censo de Habren (Yakza).']};
const EX={atm:['El atium','Cuenta de atium en un frasco «Para D. T.», regalo de Duvall para Delina. Robada en el prólogo; Cemira la quiere para Habren.',['pro'],'H/N'],hijo:['Hijo de Habren','Hijo legítimo de Habren, muerto por accidente en el golpe de Cynwise. Medio hermano de Yakza y Seliera.',['ano'],'N'],gua:['Guardia de prisión','Soldado del puesto de control del canal que fue carcelero del Convicto.',['c1'],'L']};

const N=[
['idr','Idren Seeris','sacrificado',110,55,'libro'],
['yes','Yestal y Triss','Élite Dorada',1185,55,'libro'],
['shan','Shan Elariel','pupila, muerta',330,55,'libro'],
['vad','Vadilek Elariel','inquisidor, mentor',640,55,'libro'],
['murn','Murn','Inquisición, Crisol',950,55,'libro'],
['tev','Tevidian Tekiel','sumo prelado',1420,55,'nos'],
['anas','Anastas Elariel','poeta, prometido',120,195,'libro'],
['del','Delina Tekiel','villana de la Era 1',370,195,'libro'],
['duv','Duvall Haught','hemalurgo',640,195,'libro'],
['neb','NeBaal','kandra espía',900,195,'libro'],
['hab','Lord Haltier Habren','la Asamblea',1160,195,'libro'],
['cem','Prelan Cemira','nacida de la bruma oculta',1420,195,'hia'],
['gui','Guiverre Seeris','aliado dudoso',110,335,'libro'],
['sil','Silia y Caridus','Buvidas, Élite',310,335,'libro'],
['fad','Fadwal','cautivo de Duvall',510,335,'libro'],
['yan','Yannen','enfermería Haught',710,335,'libro'],
['atm','El atium','robado en el prólogo',910,335,'obj'],
['pst','Puesto de las Grietas','Avras y Barns',1110,335,'hia'],
['hijo','Hijo de Habren','muerto en el golpe',1310,335,'nos'],
['tri','Tristin','aplacador traidor',1500,335,'hia'],
['cad','Cadme','intermediaria',260,490,'libro'],
['eng','Enge','Engeanthe Elariel',800,490,'libro'],
['nob','Noble','aplacador',130,670,'pj'],
['con','Convicto','feruquimista',380,670,'pj'],
['vet','Veterano','nacido de la bruma',630,670,'pj'],
['cer','Cerwyl','Cronista',880,670,'pj'],
['yak','Yakza','Pilluela',1150,670,'pj'],
['sel','Seliera','Funcionaria',1420,670,'pj'],
['gua','Guardia de prisión','cap. 1',120,860,'libro'],
['pre','Preece','rebelde, cap. 3',320,860,'libro'],
['tus','Tuss','prisionero, cap. 1',520,860,'libro'],
['sap','Saphee','recluta, cap. 2',720,860,'libro'],
['bez','Bezryl','guardadora, cap. 3',920,860,'libro'],
['kiz','Kizo','la crio, muerto',1120,860,'nos'],
['cyn','Cynwise','red skaa',1320,860,'libro'],
['jan','Janna, Ramed y Mara','red de las Grietas',1510,860,'hia'],
['dem','Demoux','capitán, cap. 3',520,1000,'libro'],
['jed','Jedd','camarada, cap. 4',720,1000,'libro'],
['cet','Cett','poeta, cap. 4',920,1000,'libro'],
['kli','Kliss','informadora, cap. 2',1120,1000,'libro'],
['kan','Kandor','constructor, cap. 3',1320,1000,'libro'],
['hil','Abuela Hilde','pasadizo, cap. 4',120,1000,'libro'],
['rog','Rogier','padre de un obrero',1510,1000,'libro'],
['zan','Zane','Straff, cap. 4',620,1130,'libro'],
['ama','Amaranta','Straff, cap. 4',820,1130,'libro']];
const E=[
['idr','gui','su hijo','libro'],['idr','vad','se sacrifica por él','libro',0,0,.3],['yes','duv','Yestal: su hermano','libro',0,0,.3],['yes','idr','amigos','libro',-120],
['zan','jed','ejército de Straff','libro'],['ama','zan','Straff','libro'],['rog','kan','obrero de Kandor','libro'],['rog','yan','su hijo no volvió','libro',90,0,.3],
['vad','shan','pupila','libro'],['vad','del','pupila','libro'],['vad','duv','pupilo','libro'],['vad','murn','colaborador','libro'],
['vad','neb','lo contrata','libro'],['vad','eng','tío; ella huyó','libro',-300,0,.62],['shan','del','rivales','libro'],
['hab','del','comprado por la Élite','libro',-70],['duv','del','busca su favor','libro'],['neb','eng','la suplanta','libro',0,0,.6],
['del','eng','la mata (cap. 1)','libro',30,0,.65],['duv','fad','lo encierra','libro'],['bez','fad','hermanos','libro',60,0,.25],
['anas','del','prometidos','libro'],['anas','cad','se fugan (cap. 2)','libro'],['gui','del','le busca a Enge','libro',0,0,.35],
['sil','del','Élite Dorada','libro'],['duv','yan','lo extorsiona','libro'],['cyn','kan','rivales (cap. 3)','libro',40],
['cad','eng','amiga y encargos','libro',0,0,.4],
['nob','del','amiga de su familia','libro',60,0,.22],['nob','anas','amigos de infancia','libro',0,0,.45],['nob','duv','le escribe (cap. 3)','libro',-60,0,.3],
['con','gua','su carcelero','libro'],['con','cad','presos juntos','libro'],['con','pre','le debe un favor','libro'],
['vet','tus','lo idolatra','libro'],['vet','sap','la marcó','libro'],['vet','dem','lo impresionó','libro'],['vet','jed','le salvó la vida','libro',-30],
['cer','gui','tiene su obra','libro',-160,0,.75],['cer','bez','guardadoras','libro'],['cer','cet','colegas de letras','libro'],
['yak','kli','rumor (cap. 2)','libro',-170,0,.82],['yak','kan','posible mentor','libro',60,0,.8],['sel','murn','cap. 1','libro',140,0,.8],['sel','yan','mecenas (cap. 3)','libro',-60,0,.3],
['hab','yak','su padre secreto','nos',-40,0,.55],['hab','sel','su padre secreto','nos',40,0,.55],['yak','sel','medio hermanas','nos',-35],
['hab','kiz','lo chantajeaba','nos',-170,0,.7],['kiz','yak','la crio','nos'],['hab','hijo','hijo legítimo','nos'],
['cyn','hijo','lo mató sin querer','nos',-110,0,.6],['hab','cyn','la persigue','nos',220,0,.7],['yak','cyn','vieja amiga','nos'],
['hab','cem','su buscadora','nos'],['tev','sel','mentor','nos',-130,0,.7],['tev','cem','espía para él','nos'],['cem','sel','rival del convento','nos',90,0,.55],
['vad','kiz','lo mató','nos',-330,1,.85],['vad','yak','ella le disparó','nos',-160,1,.84],['vad','cer','mató a su familia','nos',-40,1,.6],
['cer','yak','mismo verdugo: Vadilek','nos',75,0,.5],['cer','sel','recela de los obligadores','nos',165,0,.5],
['duv','atm','regalo para Delina','nos'],['cem','atm','lo quiere','hia',-60,0,.3],['con','atm','Hathsin','nos',0,0,.25],['vet','atm','puede quemarlo','nos',0,0,.25],
['duv','pst','le manda latón','nos',-60,0,.6],['sel','duv','firmó sus sótanos','nos',160,0,.82],['sel','kan','listado: túneles','nos',-160,0,.6],['nob','gui','de la corte','nos'],['sel','gui','le debe un favor','nos',-260,0,.82],
['cem','tri','lo compra','hia'],['tri','jan','los traiciona','hia',-40],['cad','jan','amigas','hia',230,0,.85],
['eng','nob','vínculo 1','pj'],['eng','con','vínculo 2','pj'],['eng','yak','vínculo 3','pj'],
['eng','cer','vínculo 4','pj'],['eng','vet','vínculo 5','pj'],['eng','sel','vínculo 6','pj']];

return { M, PJ, L, P, PJH, EX, N, E };
})();
