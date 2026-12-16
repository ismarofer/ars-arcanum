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
['El fundador de la casa Buvidas, brumoso de cinc, se niega a meter a su casa en la Élite. Shan le aprieta con un préstamo Elariel abusivo y Greux, su nieto bastardo, se pelea con ella. Los mellizos Silia y Caridus le abren la puerta a Vadilek, ya inquisidor, que lo mata con un clavo y se queda su cinc. Lo hacen pasar por una enfermedad.','N'],
['Greux, aplacador y bastardo de Killick Buvidas, aplaca a unos mineros skaa para que sigan trabajando; Anastas lo acompaña. Un derrumbe provocado con la técnica del Ministerio los mata a todos. La familia lo echa en silencio y se lleva el bastón de duelo del abuelo.','N'],
['Un inquisidor, Vadilek, mata a la familia de Cerwyl en Terris. Fadwal, hermano de Bezryl, se llevan de niño para hacerlo mayordomo.','N'],
['Handal y Fadwal se forman juntos en el programa de mayordomos con Pyndal, guardador en secreto. Handal sirve veinte años a la casa Seeris en Fellise y les roba cosas pequeñas. Idren Seeris roba una perla de atium y lo denuncia a él; lo interroga Murn, que anota que «recuerda demasiado bien».','N'],
['Casi un año en los Pozos de Hathsin: Handal coincide con Cadme y Preece, comparte celda con Roben y lo vigila el sargento Hosk. Finge su muerte con un anillo de oro bajo la piel, Hosk lo tira a una grieta y escapa con una geoda de atium.','N']],n:['vad','eng','neb','hab','tev','cem','kiz','kan','fad','del','idr','murn','pyn','rob','hosk','cad','pre','abu','kil','sil','shan','anas','nob','ren','jed','sap','yes','trs']},
{id:'col',t:'El Colapso',d:'1023 IF',p:'Luthadel',s:[
['Muere el lord Legislador y triunfa la rebelión skaa. Vadilek aprovecha el caos para hacerse con textos hemalúrgicos.','L'],
['Vadilek mata a Kizo; Yakza, con veintiún años, le dispara un virote. Enge sabía que disparaba a su tío.','N'],
['Seliera huye del Ministerio con el anillo de sellos. Los inquisidores destituyen a Tevidian y Cemira se lleva los papeles del convento: sabe de quién es hija Seliera.','N'],
['La casa Tekiel se retira de Luthadel y los asesinos de la casa Hasting matan a casi toda la familia de Delina. Vadilek la convence de no intervenir.','L'],
['La plantación de Habren se queda sin brazos y su casa sin dinero.','N'],
['Handal recupera sus brazaletes de la mansión Seeris y malvive en los barrios skaa. La liberación de los Pozos deja libre a Roben, que acaba refugiado en Urteau.','N']],n:['vad','kiz','tev','cem','del','hab','rob']},
{id:'ano',t:'El último año',d:'1023-1024 IF',p:'Luthadel y Urteau',s:[
['Shan Elariel muere en un intento de asesinato contra Elend; Anastas queda con el brazo dañado. Idren Seeris acepta sacrificarse para potenciar un clavo.','L'],
['Vadilek encarcela y tortura a más de mil skaa de Urteau, Cynwise entre ellos, y forja el Clavo de la Eternidad unos meses antes del capítulo 1.','L'],
['La Élite Dorada compra a Habren un escaño en la Asamblea. Cemira pasa a ser su buscadora de confianza.','L/N'],
['Duvall se implanta un clavo de cinc: el del abuelo Buvidas. NeBaal espía a la banda de Enge durante meses.','L'],
['El golpe de Cynwise mata por accidente al hijo legítimo de Habren, que desde entonces la busca. Yakza se queda sola y es la última en llegar a la barcaza.','N'],
['Cadme encuentra a Handal y lo mete en la banda; él le roba una caja a Enge y deja su V rota, y ella se ríe y le da trabajo. Murn, ya en Urteau, sigue la pista de la geoda. Roben cae preso y llega al Crisol en el traslado de Murn.','N']],n:['shan','anas','idr','cyn','hab','cem','duv','neb','yak','cad','murn','rob']},
{id:'pro',t:'Prólogo: Hope in Ashes',d:'primavera de 1024 IF',p:'Luthadel: mansión Haught y las Grietas',s:[
['Sesión 1. Cadme encarga robar la caja fuerte de Duvall durante una cena de gala en la mansión Haught. Dentro hay una cuenta de atium en un frasco «Para D. T.»: un regalo para Delina, que está en la cena.','H/N'],
['En el almacén de Enge en las Grietas, Cadme identifica el atium y Ramed descifra que los Haught mandan latón a las Grietas. Tristin vende la banda a la prelan Cemira, que ataca el almacén y lo quema.','H'],
['Sesión 2. Tras la huida y el refugio de Enge, la banda asalta el puesto de aplacadores de las Grietas (Avras y Barns). Combate en los tejados: Cemira ofrece a Seliera pasarse a su bando y escapa.','H/N'],
['En la cena, Duvall saluda a Greux con cariño y habla demasiado bien del «viejo Buvidas»; Delina sonríe sin decir nada. En el puesto de las Grietas, Avras aplaca a los obreros como hacía Greux para su familia.','N'],
['Final: Enge recibe en la barcaza una carta firmada «V.» y la guarda en su escritorio.','N']],n:['duv','del','cad','jan','tri','cem','pst','eng','hab','yes']},
{id:'c1',t:'Cap. 1: Ecos de lo perdido',d:'verano de 1024 IF',p:'Urteau y el canal',s:[
['La banda roba una urna plateada en Urteau para Cadme (es el regalo de compromiso de Delina). Vadilek atrae a Enge a la sastrería Velstane, tapadera del Crisol Secreto.','L'],
['En el ritual, Vadilek elige a Enge y se sacrifica. Delina mata a Enge por celos. NeBaal se lleva el Clavo y toma sus huesos.','L'],
['En el Crisol: Silia busca textos, Murn se ofrece a entregarse, la bestia hemalúrgica anda suelta y Cynwise y otros cuatro presos esperan rescate. Yakza y Cerwyl reconocen el retrato de Vadilek.','L/N'],
['Handal reconoce el busto de Idren en C6 y encuentra a Roben en la celda de C11; si Murn lo reconoce, el muerto de Hathsin queda al descubierto. En el reposo, Roben se ofrece a quedarse en la barcaza.','N'],
['Greux identifica los bustos de C6, también los de sus primos. En el cuaderno de Murn (C8), una nota para Duvall: «cinc del viejo B., compatible».','N'],
['Puesto de control del canal montado por Silia y Caridus. El soldado es el sargento Hosk, que tiró a Handal a una grieta: va a ver a un fantasma.','L/N']],n:['cad','vad','del','neb','eng','sil','murn','cyn','tus','rob','hosk','idr','trs']},
{id:'c2',t:'Cap. 2: Tras las máscaras doradas',d:'otoño de 1024 IF',p:'Canal, Luthadel y Fellise',s:[
['21 días de canal: «Enge» cuenta su infancia. En Luthadel, Cadme entrega la invitación al baile de máscaras de Guiverre Seeris en Fellise (Elend prohibió los bailes en Luthadel).','L'],
['En el baile: Kliss, Habren rondando a Delina, Triss y Yestal. Se anuncia el compromiso de Delina con Anastas, que ama a Cadme. Guiverre decide si traiciona a la Élite.','L'],
['Habren y Yakza se reconocen; Kliss propone el rumor de la hija skaa de Habren. Cemira acompaña a Habren y reconoce a Seliera.','N'],
['El baile es en territorio Seeris: Handal, al que todos creen muerto, entre los criados de la casa a la que sirvió.','N'],
['Delina llega con veinte mataneblinos: huida por el laberinto de setos y persecución en carruaje. Straff Venture empieza el asedio de Luthadel.','L']],n:['cad','gui','anas','del','kli','hab','cem','yes','sap','trs']},
{id:'c3',t:'Cap. 3: Multitud y élite',d:'otoño de 1024 IF',p:'Luthadel asediada',s:[
['Cett se une al asedio y Brisa vuelve. Huelga en Construcciones Kandor: Bezryl media y Cynwise organiza a los obreros. Incendio del almacén.','L'],
['Investigación: los accidentes los provoca Duvall, que enciende a los obreros con cinc y secuestra brumosos desde la enfermería Haught. Intento de secuestro, manifestación y asalto a la fortaleza Haught, donde está Fadwal.','L'],
['Habren bloquea en la Asamblea cualquier denuncia. Cemira pregunta por Yakza en Luthadel buscando a Cynwise.','N'],
['El hermano de Preece, al que iba el mensaje que Handal memorizó en Hathsin, murió en el accidente de Kandor del día antes: su furia en el incendio es personal. En la fortaleza Haught, Handal reconoce a Fadwal.','N'],
['Negociación con Demoux: la banda elige quién dirige Construcciones Kandor y a quién confía el secreto de la cripta.','L']],n:['kan','bez','cyn','duv','fad','yan','dem','hab','cem','pre','rog','yes']},
{id:'c4',t:'Cap. 4: La cripta de la eternidad',d:'invierno de 1024 IF',p:'Luthadel, túneles y campamentos',s:[
['Reunión de planificación con los aliados. Robo de suministros en el campamento de Straff (Zane, Amaranta, Jedd, la abuela Hilde) y de planos en la fortaleza Hasting, ocupada por Cett.','L'],
['Guiverre, si es aliado, llega huido de Fellise y avisa de que Delina viene a por ellos. Se construye la cripta en los túneles.','L'],
['Delina ataca en los muelles. NeBaal confiesa quién es y pide sacar los fragmentos del Mapa Dorado a Tresting durante la batalla de Luthadel.','L'],
['Confrontación de Yakza y Seliera con Habren, con Cemira a su lado.','N'],
['Handal deja su V rota en la cripta. En el campamento de Straff, Hosk, amigo de cuartel de Jedd, puede volver a cruzarse con el «fantasma».','L/N']],n:['cyn','cad','anas','dem','kan','bez','zan','ama','jed','hil','cet','gui','del','neb','hab','cem','hosk','yes','trs']},
{id:'e2',t:'Era 2',d:'unos 300 años después',p:'Elendel',s:[
['NeBaal pasa tres siglos preso en una urna plateada. La Élite Dorada sobrevive como la Orden de los Mil Ojos; el Trío Dorado busca el Mapa Dorado. Los Guardianes nacen de los aliados de la Era 1.','L']],n:['neb']}
];
const PJ={nob:'Greux',con:'Handal',vet:'Varek',cer:'Cerwyl',yak:'Yakza',sel:'Seliera'};
const L={urt:'Urteau',can:'Canal',lut:'Luthadel',gri:'Las Grietas',hau:'Fortaleza Haught',kan:'Construcciones Kandor',asa:'Asamblea',fel:'Fellise',has:'Fortaleza Hasting',ven:'Campamento Venture',tre:'Tresting',min:'Ministerio'};
// [id,nombre,rol,grupo,lugares,fuente,interpretar,[[momento,texto,fuente]...],{pj:texto}]
const P=[
['eng','Enge (Engeanthe Elariel)','jefa de la banda, ahumadora','Banda',['lut','urt'],'L','Indecorosa, alentadora, leal. Meta: triunfar lejos de su familia. Pelo castaño rojizo con flequillo, sonrisa contagiosa, abrigo grueso y botas.',[
['pas','Huérfana, criada por su tío Vadilek. Ocultaba con su cobre a la Élite y salvó muchas veces a Delina. Huyó cuando él quiso meterla en el Ministerio.','L'],
['pro','Hace de la tía Janna del libro: su almacén y su gente de las Grietas, la emboscada y su refugio. Lleva a la banda al puesto con su humo. Recibe la carta de «V.» y la guarda.','N'],
['c1','Vadilek la elige para el Clavo. Delina la mata en el ritual; desde aquí «Enge» es NeBaal.','L']],
{nob:'vínculo 1',con:'vínculo 2; se rio cuando le robó una caja con su V rota',yak:'vínculo 3',cer:'vínculo 4',vet:'vínculo 5',sel:'vínculo 6; guarda el secreto de su oro'}],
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
{nob:'amiga de su familia; él le sostiene la mirada; le echa en cara fracaso y traición',yak:'Habren la ronda en el baile'}],
['duv','Duvall Haught','lanzamonedas y hemalurgo','Élite Dorada',['hau','lut'],'L','Condescendiente, calculador, amoral. Meta: demostrar la superioridad noble y ganarse a Delina. Joven, ojos negros, pelo rubio engominado.',[
['pas','Pupilo de Vadilek y Murn; ayudó a montar el entramado del Clavo. Murn señala a la familia de Cerwyl, Vadilek la mata y Duvall se lleva vivo a su hermano: su primer terrisano para experimentar.','L/N'],
['ano','Se implanta un clavo de cinc y abre su enfermería gratuita. El cinc es del abuelo Buvidas, al que mató Vadilek.','L/N'],
['pro','Le roban de la caja fuerte el atium para Delina. Manda latón al puesto de las Grietas.','H/N'],
['c1','Murn le dedica notas en los márgenes de su cuaderno; una dice «para D.: los terrisanos de Mylwen».','L/N'],
['c2','Asiste al baile. Tiene la crónica de Cerwyl (se la pasó Guiverre) y le pregunta por el brazalete de electro de su madre.','L/N'],
['c3','Provoca los accidentes de Kandor, secuestra brumosos (Fadwal) y quiere a Bezryl. Jefe final en la fortaleza Haught; pelea hasta morir. En la cámara secreta, junto a Fadwal, está el hermano de Cerwyl.','L/N']],
{nob:'lleva el cinc de su abuelo; le escribe antes de la manifestación',sel:'firmó la obra de sus sótanos',cer:'su villano: se llevó vivo a su hermano'}],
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
['pro','Compra a Tristin, quema el almacén de Enge, roba el atium y ofrece a Seliera pasarse a su bando.','H/N'],
['c2','Va al baile con Habren y nota el estaño de Yakza.','N'],
['c3','Pregunta por Yakza en Luthadel buscando a Cynwise.','N'],
['c4','Está con Habren; vende el registro del convento o lo usa contra Seliera.','N']],
{sel:'rival del convento; sabe de quién es hija',yak:'la rastrea'}],
['murn','Murn','hemalurgo, antiguo obligador','Élite Dorada',['urt'],'L','Resignado, cobarde, excéntrico. Meta: expiar sus errores. Sesenta años, encorvado, cabeza afeitada.',[
['pas','Investigador del Cantón de la Inquisición; ayuda a Vadilek a crear el Clavo. Interroga a Handal y anota que recuerda «demasiado bien».','L/N'],
['ano','Sigue la pista de la geoda de atium que desapareció de Hathsin. Manda presos al Crisol (Roben entre ellos).','N'],
['c1','En su laboratorio (C8): la bestia hemalúrgica es su experimento. Lleva las llaves de la celda y pide ayuda para entregarse.','L']],
{sel:'momento de legado del cap. 1; confirma «Presos a Urteau»',con:'lo interrogó; si lo reconoce, Idren sabrá que vive'}],
['sil','Silia y Caridus Buvidas','mellizos de la Élite','Élite Dorada',['urt','can'],'L','Silia es impaciente; Caridus, temerario.',[
['pas','Pupilos de Vadilek. Le abren la puerta para que mate a su abuelo y se quedan la casa Buvidas.','N'],
['ano','El comedor social de los Buvidas en Urteau atrapa skaa para el Crisol (Cynwise entre ellos).','L'],
['c1','Silia busca textos hemalúrgicos en el Crisol. Montan el puesto de control del canal y atacan la barcaza si falla el empeño.','L'],
['c2','Van al baile si sobrevivieron; uno reta a Greux a un «crisol»: «El abuelo eligió mal. Tú también».','L/N']],
{con:'Hosk está en su puesto de control',nob:'sus primos; lo odian y vendieron al abuelo',yak:'su comedor entregó a Cynwise'}],
['shan','Shan Elariel','pupila favorita de Vadilek, muerta','Élite Dorada',[],'L','Prima de Anastas. Le hizo la cicatriz a Delina.',[
['pas','Aprieta al abuelo Buvidas con un préstamo abusivo; Greux se pelea con ella.','N'],
['ano','Muere en un intento de asesinato contra Elend.','L'],
['c1','Su busto está en la sala de reuniones.','L']],{nob:'se peleó con ella por el préstamo del abuelo'}],
['abu','El abuelo Buvidas','fundador de la casa, muerto','Nobleza',['lut'],'N','Quería llegar a lo más alto con buenas artes. Brumoso de cinc: el reverso de su nieto.',[
['pas','Se niega a entrar en la Élite. Vadilek lo mata con un clavo, con la complicidad de los mellizos; su cinc acaba en Duvall.','N']],{nob:'su abuelo; le queda su bastón de duelo'}],
['kil','Killick Buvidas','padre de Greux','Nobleza',['lut','fel'],'N','Débil. Pegaba a su hijo porque la casa lo pedía; sospecha lo del abuelo y calla.',[
['pas','Hijo del fundador. Pega a Greux hasta que rompe.','N'],
['col','La casa se adapta al Colapso y sigue en los bailes.','N']],{nob:'su padre; lo echa de menos'}],
['idr','Idren Seeris','hijo de Guiverre, sacrificado','Élite Dorada',['urt','fel'],'L/N','',[
['pas','Heredero de los Seeris. Roba una perla de atium de su casa y culpa a Handal, el mayordomo.','N'],
['ano','Se sacrifica para potenciar un clavo.','L'],
['c1','Su busto está en C6 (Handal lo reconoce) y su cadáver lleva una carta de su padre rogándole que vuelva a casa.','L/N']],{con:'le robó la perla y lo inculpó'}],
['yes','Yestal Haught','Élite Dorada, consejero; villano de Varek','Élite Dorada',['fel','lut','hau'],'L/N','Hermano de Duvall y amigo de Idren. Consejero: no se mancha las manos, ordena y otros matan. Para que pueda morir a manos de los PJs, súbelo a rival con escolta.',[
['pas','Vadilek manda a Yestal a dirigir una campaña de supresión como prueba. Ordena masacrar una aldea skaa y enterrar a los que se niegan, Varek y Renn. El parte lo cuenta como una victoria.','N'],
['pro','Invitado en la cena de los Haught. Varek lo reconoce; él a Varek no.','N'],
['c1','Su busto está en la sala C6.','L'],
['c2','En el baile. Puede retar a un PJ a un «crisol» si los mellizos murieron: que rete a Varek. Por Saphee descubre que Varek vive.','L/N'],
['c3','Junto a Duvall en la Fortaleza Haught: primera ocasión de matarlo.','N'],
['c4','En la mansión Seeris, cuartel de Delina, o en la batalla de Luthadel: segunda ocasión.','N']],{vet:'Yestal ordenó la matanza: su villano',sel:'el parte con su firma pudo pasar por los obligadores'}],
['trs','Triss Urbain','Élite Dorada, aristócrata; villana de Handal','Élite Dorada',['fel','lut'],'L/N','Amiga de Idren Seeris. Aristócrata: no pelea, maneja. Para que pueda morir a manos de los PJs, súbela a rival con escolta.',[
['pas','Idren roba la perla de atium de los Seeris para ella: su entrada en la Élite. Triss le dice que culpe al mayordomo terrisano. Tiene bajo control a la criada skaa que lo vio todo.','N'],
['c1','Su busto está en la sala C6.','L'],
['c2','Invitada en el baile de Fellise, en la mansión Seeris (libro). Handal, al que creen muerto, entre los criados.','L/N'],
['c4','La mansión Seeris es el cuartel de Delina: Handal conoce los pasillos de servicio. Ahí puede morir. Si rescatan a la criada, Handal limpia su nombre.','N']],{con:'Triss lo hizo culpar del robo de la perla: su villana'}],
['gui','Guiverre Seeris','anfitrión del baile, buscador','Nobleza',['fel','lut'],'L','Interesado, afable, culto. Meta: el éxito de la casa Seeris. Melena negra, bigote fino, anillos.',[
['ano','Pierde a su hijo Idren por el plan de Vadilek y duda de la Élite.','L'],
['c1','Su nombre aparece subrayado en el libro de Velstane: compró la urna.','L'],
['c2','Organiza el baile; Delina le encarga buscar a Enge. Comparte sus notas de hemalurgia y se alía o no con la banda.','L'],
['c4','Si es aliado, huye de Fellise sin anillos y avisa de Delina.','L']],
{cer:'tiene una obra suya',sel:'le debe un favor (expediente Seeris)',nob:'lo conoce de la corte',con:'le sirvió veinte años; lo cree muerto'}],
['anas','Anastas Elariel','nacido de la bruma, poeta','Nobleza',['fel','lut'],'L','Indeciso, sincero, romántico. Brazo en cabestrillo.',[
['ano','Herido en el intento contra Elend.','L'],
['c2','Prometido de Delina, pero ama a Cadme («Sarafine»). Puede fugarse con ella.','L'],
['c4','Si se fugó, se casa en secreto con Cadme y ayuda con los planos de Hasting.','L']],
{nob:'compañeros de travesuras; estaba con él en la mina'}],
['cad','Cadme','intermediaria y estafadora','Banda',['lut','gri'],'L/H','Deslumbrante, inquieta, coqueta. Meta: libertad y beneficios. Bajita, rizos perfectos.',[
['pas','Coincide con Handal en los Pozos de Hathsin: amistad de supervivientes. Rebelde skaa. Tras el Colapso lo mete en la banda.','L/N'],
['pro','Consigue la llave de la caja fuerte de los Haught e identifica el atium.','H/N'],
['c1','Encarga el robo de la urna de Urteau.','L'],
['c2','Entrega la invitación al baile; drama con Anastas; silbatos de cuervo.','L'],
['c4','Planifica la cripta y puede llevar un fragmento del mapa.','L']],
{con:'amiga de Hathsin; lo metió en la banda; no sabe lo de la feruquimia ni la geoda'}],
['kli','Kliss Gardre','cotilla de la corte','Nobleza',['fel'],'L','Rubia y bajita, traficante de información.',[
['c2','Propone a Yakza difundir un rumor; vende rumores por 25 arquillas.','L']],{yak:'el rumor de la hija skaa de Habren'}],
['cyn','Cynwise','adolescente skaa, líder obrera','Aliados',['urt','kan','lut'],'L','Mordaz, observadore, valiente. Abrigo con bolsillos ocultos.',[
['ano','Su golpe mata al hijo de Habren. Cae presa en Urteau.','N/L'],
['c1','Presa en el Crisol con otros cuatro skaa.','L'],
['c2','Aloja a los refugiados en un almacén de Luthadel.','L'],
['c3','Organiza la huelga y la manifestación; propone un colectivo de trabajadores.','L'],
['c4','Puede llevar un fragmento del mapa.','L']],
{yak:'vieja amiga; mató sin querer a su medio hermano'}],
['rob','Roben','compañero de celda de Handal','Aliados',['urt','can'],'L/N','Skaa. Sabe que Handal es feruquimista y cómo escapó, y puede soltarlo delante de la banda.',[
['pas','En Hathsin cose a Handal un anillo de oro bajo la piel y cubre su muerte ante los guardias.','N'],
['col','La liberación de los Pozos lo deja libre; acaba refugiado en Urteau.','N'],
['c1','Preso en la celda de C11 (llegó en el traslado de Murn). En el reposo se ofrece a quedarse en la barcaza.','L/N']],{con:'le prometió volver a por él y no lo hizo'}],
['hosk','Sargento Hosk','guardia de Hathsin, soldado de Straff','Otros',['can','ven'],'N','Supersticioso hasta el tuétano. Llamaba a Handal «el brujo terrisano» y nunca lo tocaba sin guantes.',[
['pas','Guardia en Hathsin; tira el «cadáver» de Handal a una grieta.','N'],
['c1','Es el soldado del puesto de control del canal: va a ver a un fantasma.','L/N'],
['c4','Puede reaparecer en el campamento de Straff; se conoce del cuartel con Jedd.','N']],{con:'tiró su «cadáver» a una grieta'}],
['pyn','Pyndal','mayordomo veterano, guardador del Sínodo','Otros',['lut'],'N','Crio y formó a Handal y a Fadwal. No sabe que Handal se fugó ni que robaba.',[
['pas','Descubre que Handal es feruquimista y le enseña a ocultarlo. Nunca creyó la acusación.','N']],{con:'su mentor; su única defensa en el Sínodo'}],
['tus','Tuss, Aime y Pella','refugiados de Urteau','Aliados',['urt','lut'],'L','',[
['c1','Presos en el Crisol. Tuss reconoce a Varek, «el Lobo de Ceniza», por el apodo y la capa gris, y grita pidiendo ayuda: atrae a la bestia.','L/N'],
['c4','Ayudan a construir la cripta si los realojaron.','L']],{vet:'Tuss lo idolatra: lo conoce de los relatos de veteranos'}],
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
['pas','Se forma como mayordomo con Handal, los dos bajo Pyndal.','N'],
['c3','Preso dos semanas en la cámara secreta de Duvall. Duvall lleva su anillo.','L']],{con:'se formaron juntos; lo reconoce'}],
['yan','Yannen','médico de la enfermería Haught','Aliados',['hau'],'L','',[
['c3','Extorsionado por Duvall. Pide a Seliera que sea mecenas de la enfermería.','L']],{sel:'la conoce del Ministerio'}],
['dem','Demoux','capitán de la guardia','Aliados',['lut'],'L','Prudente, devoto, formal. Predica sobre el Superviviente.',[
['c3','Media en la negociación de Kandor.','L'],
['c4','Aporta trabajadores de la Iglesia.','L']],{vet:'lo conoció en Luthadel protegiendo civiles de saqueadores sin cobrar; ve en él a un hombre que volvió de la muerte'}],
['pre','Preece','obrera rebelde','Aliados',['kan'],'L','',[['pas','En Hathsin, Handal memoriza un mensaje para su hermano y se lo entrega al salir.','N'],['c3','Entre los rebeldes encendidos del almacén. Su hermano murió en el accidente de Kandor del día antes, provocado por Duvall.','L/N']],{con:'le llevó el mensaje a su hermano; no le cae del todo bien'}],
['rog','Rogier','padre de un obrero muerto','Aliados',['kan'],'L','',[['c3','Su hijo nunca volvió de la enfermería Haught.','L']],{}],
['cet','Ashweather Cett','señor de la guerra','Nobleza',['has'],'L','Arrogante, táctico, desagradable. No puede andar. Fue poeta.',[
['c3','Se une al asedio.','L'],['c4','Ocupa la fortaleza Hasting y busca apoyos para ser rey.','L']],{cer:'la trata de colega'}],
['zan','Zane','nacido de la bruma de Straff','Otros',['ven'],'L','Hijo ilegítimo de Straff.',[['c4','En el campamento Venture; puede unirse a la pelea.','L']],{}],
['ama','Amaranta','herbolaria de Straff','Otros',['ven'],'L','Trabaja en secreto contra él.',[['c4','Su consejo dobla el botín del robo.','L']],{}],
['jed','Jedd','soldado de Straff','Otros',['ven'],'L','',[['pas','Defiende Urteau con Varek, que lo saca herido de debajo de un koloss.','N'],['c1','Hosk cuenta en el puesto de control que Jedd siempre habla de un cabo muerto.','N'],['c4','Antiguo camarada de Varek, lo cree muerto. Se conoce del cuartel con Hosk.','L/N']],{vet:'le salvó la vida en Urteau; lo cree muerto'}],
['hil','Abuela Hilde','controla un pasadizo','Otros',['lut'],'L','',[['c4','Cobra 20 arquillas por salir de la ciudad.','L']],{}],
['sap','Saphee','antigua recluta','Otros',['lut','fel'],'L','',[['pas','Recluta de Varek: él volvió a por ella herida y le enseñó a sobrevivir.','N'],['c2','Lo creía muerto. Quiere que sirva a los Seeris, donde Yestal tiene mano. Yestal le pregunta por su antiguo cabo y descubre que vive. Si se desilusiona, Yestal la recluta para la Élite.','L/N']],{vet:'lo idolatra; lo creía muerto'}],
['ren','Renn','compañero de Varek, muerto','Otros',[],'N','',[['pas','Único que sabía que Varek era nacido de la bruma. Se negó a la matanza y murió a su lado. Varek guarda su cuchillo.','N']],{vet:'murió a su lado; lleva su cuchillo',cer:'puede escribir su nombre en la crónica'}],
['tev','Tevidian Tekiel','sumo prelado','Ministerio',['min'],'N','',[
['pas','Mentor de Seliera; ordenó la matanza que ella vio. Sabía de quién era hija.','N'],
['col','Destituido por tener hijos con una skaa.','N']],{sel:'mentor; obligador desdeñoso del cap. 1'}],
['kiz','Kizo','representante skaa, muerto','Banda',[],'N','',[
['pas','Saca a Yakza del vientre de su madre muerta y la cría. Hace de chivato de Habren para salvarla.','N'],
['col','Muere a manos de Vadilek.','N']],{yak:'la crio'}],
['jan','Ramed y Mara','la gente de Enge en las Grietas','Prólogo',['gri'],'H','Obreros de las Grietas a los que Enge da trabajo y comida. Ramed (elle) descifra documentos y lleva un registro de brumosos skaa; cuida de su hermana Mara.',[
['pro','Acogen a la banda, pierden el almacén y ayudan a asaltar el puesto.','H'],
['c3','Aliados en la Luthadel asediada.','N']],{cer:'Enge le pide apuntar sus nombres en la crónica'}],
['tri','Tristin','aplacador traidor','Prólogo',['gri'],'H','Alto, pálido, vestido de noble, tic en un ojo. La rebelión es una oportunidad para él.',[
['pro','Vende la banda a Cemira y lidera la emboscada. Su diario lo delata.','H']],{}],
['pst','Avras y Barns','aplacadora y buscador','Prólogo',['gri'],'H','Avras Teniert, noble menor; Barns tararea siempre la misma canción.',[
['pro','Aplacan a los obreros desde el puesto de las Grietas.','H']],{}]
];

const PJH={
nob:['Greux Buvidas (Noble)',[['pas','Bastardo de Killick Buvidas. Su padre le pega hasta que rompe: aplacador. Su familia lo usa para amansar skaa y nobles.','N'],['pas','Vadilek mata a su abuelo con la complicidad de sus primos; Greux no lo sabe.','N'],['pas','La mina: aplaca a unos mineros y un derrumbe provocado los mata. Lo echan en silencio.','N'],['ano','Cadme intercede ante Enge, que lo acepta y le remienda la chaqueta de la mina.','N'],['pro','Duvall y Delina en la cena Haught; Avras en el puesto es su espejo.','N'],['c1','Identifica los bustos, también los de sus primos; nota de Murn sobre «el viejo B.»; los mellizos en el puesto de control.','L/N'],['c2','Delina le ofrece volver y él le sostiene la mirada; crisol contra un mellizo; Anastas y Cadme.','L/N'],['c3','Reconoce el cinc de su abuelo en la manifestación. Duvall le escribe «Ven solo» y puede confesar.','L/N'],['c4','Delina le echa en cara fracaso y traición; reconoce el derrumbe en la trampa de Seliera.','L/N']],'Sus villanos: Silia y Caridus. Vínculo con Enge: 1 (la chaqueta). Enge sabe que es un Buvidas, no lo de la mina. Con Seliera: la técnica de derrumbe que ella leyó mató a sus mineros. Con Yakza: el comedor Buvidas entregó a Cynwise. Con Handal: los dos tienen muertos en una mina; Hosk y los mellizos en el puesto de control. Con Cerwyl: los nombres de los mineros. Pendiente: su madre; propósito y metas propuestos.'],
con:['Handal (Convicto)',[['pas','Mayordomo de la casa Seeris, formado por Pyndal junto a Fadwal. Idren lo inculpa del robo de una perla de atium y Murn lo interroga.','N'],['pas','Casi un año en los Pozos de Hathsin con Cadme, Preece, Roben y el sargento Hosk. Finge su muerte y escapa con una geoda de atium.','L/N'],['col','Recupera sus brazaletes de hierro y acero de la mansión Seeris.','N'],['ano','Cadme lo mete en la banda; le roba una caja a Enge y ella se ríe.','N'],['c1','Hosk en el puesto de control; Roben en la celda de C11; el busto de Idren en C6; Murn puede reconocerlo.','L/N'],['c2','Cadme le avisa de los informadores de Vadilek. El baile es en territorio Seeris.','L/N'],['c3','Puede calmar a Preece, cuyo hermano murió en el accidente de Kandor. Reconoce a Fadwal.','L/N'],['c4','Deja su V rota en la cripta; Hosk puede reaparecer con Jedd.','L/N']],'Su villana: Triss Urbain, que hizo que Idren lo culpara del robo de la perla. Vínculo con Enge: 2. Guardador (hierro y acero) que oculta su feruquimia a la banda; Cerwyl puede reconocer sus brazaletes. Con Seliera: el expediente Seeris que hizo desaparecer contenía la verdad del robo, y su sello en el traslado de Murn trajo a Roben al Crisol. Con el Veterano: Saphee quiere llevarlo con los Seeris, Roben comparte celda con Tuss y Hosk conoce a Jedd. Con Yakza: Roben pudo oír la historia de Cynwise. Pendiente: la geoda, el anillo de oro, propósito y metas.'],
vet:['Varek (Veterano)',[['pas','Skaa mestizo de padre noble desconocido, reclutado a la fuerza. Cabo de exploradores en las campañas de supresión. En la defensa de Urteau saca a Jedd de debajo de un koloss: «el Lobo de Ceniza».','N'],['pas','Su oficial ordena masacrar una aldea skaa. Varek y Renn se niegan; Renn muere. Los entierran en la fosa con la aldea: Varek rompe bajo tierra (nacido de la bruma) y sale arañando. Lo dan por muerto.','N'],['ano','Escolta suministros en Luthadel y protege a unos civiles de los saqueadores sin aceptar recompensa: así lo conoce Demoux. Se une a la banda escoltando un cargamento de Enge.','N'],['pro','Reconoce en la cena de los Haught al noble que ordenó la matanza: Yestal Haught. Explorador del empeño con estaño. Un guardia de las Grietas reconoce al Lobo de Ceniza; Cemira puede notar sus pulsos. Puede quemar el atium.','N'],['c1','Tuss lo reconoce a gritos en el Crisol (apodo y capa gris) y atrae a la bestia. En el puesto de control, Hosk cuenta que Jedd habla de un cabo muerto.','L/N'],['c2','Saphee, que lo creía muerto, quiere llevarlo a la guardia de los Seeris. Yestal está en el baile y descubre que vive; si los mellizos murieron, lo reta al crisol.','L/N'],['c3','Demoux lo admira: un hombre que volvió de la muerte, como el Superviviente.','L/N'],['c3','Yestal está con Duvall en la Fortaleza Haught: primera ocasión de matarlo.','N'],['c4','Le salvó la vida a Jedd, ahora soldado de Straff. Segunda ocasión con Yestal, en la mansión Seeris o en la batalla.','L/N']],'Vínculo con Enge: 5, Enge abandonó un cargamento con gran parte de sus ahorros para que no lo capturasen. Peltre + estaño. Lleva el cuchillo de Renn. Su villano: Yestal Haught, que ordenó la matanza. Meta: descubrir qué fue del oficial. Cruces: Seliera puede encontrar el parte firmado por Yestal (el parte pasó por los obligadores); Cerwyl escribe la versión verdadera y el nombre de Renn; Greux carga con skaa enterrados como él; Handal conoce la casa Seeris y lo enlaza Hosk; Yakza comparte la celda del Crisol (Cynwise y Tuss).'],
cer:['Cerwyl (Cronista)',[['pas','Vadilek mató a su familia en Terris.','N'],['c1','La tinta de Vadilek; reconoce su retrato.','L/N'],['c2','Guiverre tiene una obra suya. Comparte la escena con Seliera: una tiene su gratitud y la otra su admiración.','L/N'],['c3','Bezryl le pide ayuda con el discurso y la crónica de la manifestación.','L'],['c3','Con Seliera en la Fortaleza Haught: la enfermería de Yannen está donde tienen a Fadwal.','L/N'],['c4','Puede contrastar con Bezryl la técnica de la trampa de Seliera.','N'],['c4','Cett la trata de colega de las letras.','L'],['c1','En el cuaderno de Murn (C8): «para D.: los terrisanos de Mylwen».','N'],['c2','Duvall tiene su crónica y le pregunta por el electro de su madre.','N'],['c3','En la cámara secreta de Duvall, junto a Fadwal, está su hermano. Ahí puede matar a Duvall.','N']],'Su villano: Duvall Haught, que se llevó vivo a su hermano. Vínculo con Enge: 4, la primera de la banda. Con Yakza: el mismo verdugo, Vadilek; las dos reconocen su retrato en C7. Con Seliera: guarda rencor a los obligadores por su familia y por Terris; fricción en escena, sin forzarla. En el cap. 3, Bezryl (amiga de Cerwyl) y Cynwise (amiga de Yakza) compiten por Construcciones Kandor.'],
yak:['Yakza (Pilluela)',[['pas','Hija secreta de Habren; Kizo la sacó del vientre de su madre muerta y la crio.','N'],['col','Vadilek mata a Kizo y ella le dispara un virote.','N'],['c1','Cynwise, su vieja amiga, está presa en el Crisol.','L'],['c2','Kliss le propone un rumor: la hija skaa de Habren. Habren la reconoce.','L/N'],['c3','Kandor quiere ser su mentor; Cemira pregunta por ella.','L/N'],['c4','Confrontación con Habren.','N']],'Su villano: Habren. Vínculo con Enge: 3. Medio hermana de Seliera. Con Cerwyl: Vadilek también mató a la familia de ella; las dos reconocen su retrato en C7.'],
sel:['Seliera (Funcionaria)',[['pas','Hija secreta de Habren, criada en el convento. Mentor: Tevidian Tekiel; rival: Cemira. Firmó el listado.','N'],['col','Huye con el anillo de sellos.','N'],['pro','Cemira la llama «hermana» y le ofrece pasarse a su bando.','N'],['c1','Murn le pide ayuda para entregarse.','L'],['c2','Tapa un escándalo en el baile; Cemira la reconoce.','L/N'],['c3','Yannen le pide ser mecenas de la enfermería.','L'],['c4','La técnica de la trampa; confrontación con Habren.','L/N']],'Su villana: Cemira. Vínculo con Enge: 6. Cerwyl, guardadora, recela de los obligadores. Su listado: túneles (Kandor), presos a Urteau (Vadilek), sótanos Haught (Duvall), expediente Seeris (Guiverre), censo de Habren (Yakza).']};
const EX={atm:['El atium','Cuenta de atium en un frasco «Para D. T.», regalo de Duvall para Delina. Robada en el prólogo; Cemira la quiere para Habren. Aparte, Handal esconde una geoda de atium sacada de Hathsin que Murn rastrea.',['pro'],'H/N'],hijo:['Hijo de Habren','Hijo legítimo de Habren, muerto por accidente en el golpe de Cynwise. Medio hermano de Yakza y Seliera.',['ano'],'N']};

const N=[
['idr','Idren Seeris','sacrificado',110,55,'libro'],
['yes','Yestal Haught','Élite; villano de Varek',1185,55,'libro'],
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
['abu','Abuelo Buvidas','fundador, asesinado',440,490,'nos'],
['kil','Killick Buvidas','padre de Greux',622,490,'nos'],
['trs','Triss Urbain','Élite; villana de Handal',1250,490,'libro'],
['nob','Greux','Noble, aplacador',130,670,'pj'],
['con','Handal','Convicto',380,670,'pj'],
['vet','Varek','Veterano, Lobo de Ceniza',630,670,'pj'],
['cer','Cerwyl','Cronista',880,670,'pj'],
['yak','Yakza','Pilluela',1150,670,'pj'],
['sel','Seliera','Funcionaria',1420,670,'pj'],
['hosk','Sargento Hosk','Hathsin y el canal',120,860,'nos'],
['pre','Preece','rebelde, cap. 3',320,860,'libro'],
['tus','Tuss','prisionero, cap. 1',520,860,'libro'],
['sap','Saphee','recluta, cap. 2',720,860,'libro'],
['bez','Bezryl','guardadora, cap. 3',920,860,'libro'],
['kiz','Kizo','la crio, muerto',1120,860,'nos'],
['cyn','Cynwise','red skaa',1320,860,'libro'],
['jan','Ramed y Mara','gente de Enge',1510,860,'hia'],
['dem','Demoux','capitán, cap. 3',520,1000,'libro'],
['jed','Jedd','camarada, cap. 4',720,1000,'libro'],
['cet','Cett','poeta, cap. 4',920,1000,'libro'],
['kli','Kliss','informadora, cap. 2',1120,1000,'libro'],
['kan','Kandor','constructor, cap. 3',1320,1000,'libro'],
['hil','Abuela Hilde','pasadizo, cap. 4',120,1000,'libro'],
['rog','Rogier','padre de un obrero',1510,1000,'libro'],
['rob','Roben','celda C11, cap. 1',320,1000,'nos'],
['pyn','Pyndal','mentor, Sínodo',220,1130,'nos'],
['zan','Zane','Straff, cap. 4',620,1130,'libro'],
['ama','Amaranta','Straff, cap. 4',820,1130,'libro'],
['ren','Renn','muerto en la aldea',1020,1130,'nos']];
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
['con','hosk','lo tiró a una grieta','nos',0,0,.4],['con','cad','Hathsin; lo metió en la banda','libro'],['con','pre','mensaje a su hermano','libro'],['con','rob','compañero de celda','nos',0,0,.55],['con','pyn','su mentor','nos',-40,0,.6],['pyn','fad','lo formó','nos',120,0,.3],['con','idr','lo inculpó','nos',60,0,.25],['con','murn','lo interrogó','nos',-80,0,.2],['con','gui','sirvió a su casa','nos',40,0,.3],['hosk','jed','del cuartel','nos',60,0,.5],['rob','tus','misma celda','libro'],
['vet','tus','lo idolatra','libro'],['vet','sap','la marcó','libro'],['vet','dem','lo impresionó','libro'],['vet','jed','le salvó la vida','libro',-30],
['cer','gui','tiene su obra','libro',-160,0,.75],['cer','bez','guardadoras','libro'],['cer','cet','colegas de letras','libro'],
['yak','kli','rumor (cap. 2)','libro',-170,0,.82],['yak','kan','posible mentor','libro',60,0,.8],['sel','murn','cap. 1','libro',140,0,.8],['sel','yan','mecenas (cap. 3)','libro',-60,0,.3],
['hab','yak','su padre secreto','nos',-40,0,.55],['hab','sel','su padre secreto','nos',40,0,.55],['yak','sel','medio hermanas','nos',-35],
['hab','kiz','lo chantajeaba','nos',-170,0,.7],['kiz','yak','la crio','nos'],['hab','hijo','hijo legítimo','nos'],
['cyn','hijo','lo mató sin querer','nos',-110,0,.6],['hab','cyn','la persigue','nos',220,0,.7],['yak','cyn','vieja amiga','nos'],
['hab','cem','su buscadora','nos'],['tev','sel','mentor','nos',-130,0,.7],['tev','cem','espía para él','nos'],['cem','sel','rival del convento','nos',90,0,.55],
['vad','kiz','lo mató','nos',-330,1,.85],['vad','yak','ella le disparó','nos',-160,1,.84],['vad','cer','mató a su familia','nos',-40,1,.6],
['cer','yak','mismo verdugo: Vadilek','nos',75,0,.5],['cer','sel','recela de los obligadores','nos',165,0,.5],
['duv','atm','regalo para Delina','nos'],['cem','atm','lo quiere','hia',-60,0,.3],['con','atm','Hathsin','nos',0,0,.25],['vet','atm','puede quemarlo','nos',0,0,.7],
['duv','pst','le manda latón','nos',-60,0,.6],['sel','duv','firmó sus sótanos','nos',160,0,.82],['sel','kan','listado: túneles','nos',-160,0,.6],['nob','gui','de la corte','nos'],['sel','gui','le debe un favor','nos',-260,0,.82],
['cem','tri','lo compra','hia'],['tri','jan','los traiciona','hia',-40],['eng','jan','su gente','hia'],
['nob','sil','sus primos; lo odian','nos',-60,0,.5],['nob','abu','su abuelo','nos'],['nob','kil','su padre','nos'],['sil','abu','lo vendieron','nos'],['vad','abu','lo mató con un clavo','nos',0,1,.55],['duv','abu','lleva su cinc','nos',0,1,.5],['nob','sel','la mina y el derrumbe','nos',260,0,.75],['sil','cyn','su comedor la atrapó','libro',0,0,.8],
['eng','nob','vínculo 1','pj'],['eng','con','vínculo 2','pj'],['eng','yak','vínculo 3','pj'],
['eng','cer','vínculo 4','pj'],['eng','vet','vínculo 5','pj'],
['yes','vet','ordenó la matanza (su villano)','nos',0,0,.4],['yes','ren','lo mató','nos',0,0,.5],['vet','ren','murió a su lado','nos',0,0,.6],['yes','sap','descubre por ella que vive','nos',-40,0,.5],['vet','sel','el parte de la aldea','nos',150,0,.35],['vet','cer','escribe la verdad','nos',80,0,.5],['vet','nob','la fosa y la mina','nos',150,0,.5],['hosk','jed','amigos de cuartel','nos',60,0,.5],['duv','cer','se llevó a su hermano (su villano)','nos',-90,0,.55],['trs','con','lo hizo culpar (su villana)','nos',-60,0,.5],['trs','idr','la perla era para ella','nos',0,0,.5],['eng','sel','vínculo 6','pj']];

return { M, PJ, L, P, PJH, EX, N, E };
})();
