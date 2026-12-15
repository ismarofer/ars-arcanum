/* Hoja de jugador de Varek (sin destripes). Fuente: Backstory - Veterano nacido de la bruma.md */
(window.TF_PJS = window.TF_PJS || {}).varek = {
  nombre: 'Varek',
  apodo: 'el Lobo de Ceniza',
  legado: 'El Veterano',
  color: '#9a8a76',
  etiquetas: ['Skaa mestizo', 'Nacido de la bruma', 'Cabo de exploradores', 'Oficialmente muerto'],
  cita: 'No volveré a matar inocentes por órdenes ajenas.',
  resumen: [
    'Skaa mestizo: tu padre era un noble al que nunca conociste. De él te viene el poder que tuviste que esconder toda la vida.',
    'Te reclutaron a la fuerza. Fuiste cabo de exploradores en las campañas de supresión. En la defensa de Urteau sacaste a Jedd de debajo de un koloss: te llaman el Lobo de Ceniza.',
    'Tu oficial ordenó masacrar una aldea skaa. Renn y tú os negasteis. Renn murió, os enterraron con la aldea y tú rompiste bajo la tierra: eres nacido de la bruma.',
    'Te dieron por muerto antes de la caída del lord Legislador. El oficial sigue vivo, sirve a una casa noble y te busca.',
    'Escoltaste un cargamento de Enge y te quedaste. En la barcaza exploras, rastreas amenazas y cubres las retiradas.',
  ],
  rasgos: ['Ves la emboscada antes que nadie', 'Proteges a quien no puede defenderse', 'No obedeces órdenes injustas', 'Quieres ser neutral y no puedes', 'Pelo ceniciento y capa gris', 'La guerra vuelve con el estaño'],
  poderes: [
    { metal: 'Peltre', arte: 'Alomancia', color: '#8d9399', que: 'Fuerza, aguante y equilibrio. El dolor no te detiene: con peltre saliste de la fosa.', ojo: 'puedes pasar por alto una herida hasta que sea tarde.' },
    { metal: 'Estaño', arte: 'Alomancia', color: '#c4c9cc', que: 'Sentidos agudísimos: ves en la bruma y oyes un susurro a través de una pared. Es tu oficio de explorador.', ojo: 'te aviva los recuerdos de la guerra.' },
  ],
  notaPoderes: 'Eres nacido de la bruma: puedes quemar todos los metales, pero solo dominas el peltre y el estaño; el resto es naciente. El atium lo puedes quemar entero, aunque no tienes. Aprendiste solo, mirando a otros alomantes. El humo de cobre de Enge oculta tu alomancia.',
  objetos: [
    ['El cuchillo de Renn.', 'El recuerdo de una promesa. Es tu arma.'],
    ['Capa gris y cuero oscuro.', 'Lo que te queda de explorador. Algún día, dos dagas de cristal curvas.'],
  ],
  completo: ['Un skaa con sangre noble', 'El ejército', 'El ejército', 'Tu poder', 'La aldea', 'Enge y la barcaza'],
  enlaces: { poderes: 'Tu poder', ficha: 'Para la ficha' },
  historia: [
    ['Nacimiento', 'Mestizo', 'Naces entre skaa, hijo de un noble que nunca conocerás. El Ministerio caza a los mestizos como tú.'],
    ['El ejército', 'Reclutado', 'Te reclutan a la fuerza. Acabas de cabo de exploradores en las campañas de supresión, junto a koloss y obligadores.'],
    ['Urteau', 'El Lobo de Ceniza', 'Un koloss desborda la posición de Jedd y vuelves a por él. Dicen que mataste a tres sin un rasguño. También salvas a Saphee, tu recluta.'],
    ['La aldea', 'La fosa', 'Tu oficial ordena masacrar una aldea skaa. Renn y tú os negáis. Renn muere y os entierran con los demás. Rompes bajo la tierra y sales arañando.'],
    ['Antes del Colapso', 'Muerto', 'Te dan por muerto. Eres un desertor de verdad, aunque nadie te busca. Te llevas el cuchillo de Renn.'],
    ['Ahora', 'Enge y la barcaza', 'Escoltas un cargamento de Enge y te quedas. Una vez ella abandonó casi todos sus ahorros para que no te capturasen.'],
  ],
  gente: [
    { id: 'renn', nombre: 'Renn', quien: 'compañero de armas', tipo: 'perdido', para: 'El único que sabía lo que eras. Se negó a la matanza contigo y murió a tu lado.', ahora: 'Muerto. Llevas su cuchillo.' },
    { id: 'oficial', nombre: 'El oficial', quien: 'tu antiguo oficial', tipo: 'peligro', ini: 'O', para: 'Ordenó masacrar la aldea y enterrarte con ella.', ahora: 'Sirve a una casa noble. Te busca.' },
    { id: 'jedd', nombre: 'Jedd', quien: 'hermano de armas', tipo: 'pasado', para: 'Lo sacaste de debajo de un koloss en la defensa de Urteau.', ahora: 'Soldado de guarnición de lord Straff Venture: estáis en bandos distintos. Te cree muerto.' },
    { id: 'saphee', nombre: 'Saphee', quien: 'tu antigua recluta', tipo: 'pasado', para: 'Volviste a por ella herida y le enseñaste a sobrevivir. Te idolatra.', ahora: 'Soldado de guarnición. No os despedisteis: te cree muerto.' },
    { id: 'tuss', nombre: 'Tuss', quien: 'plebeyo de Urteau', tipo: 'contacto', para: 'Te conoce por los relatos de veteranos y supervivientes: el Lobo de Ceniza, pelo ceniciento, capa gris.' },
    { id: 'demoux', nombre: 'El capitán Demoux', quien: 'capitán de la guardia de Elend', tipo: 'aliado', para: 'Coincidisteis en Luthadel tras la caída, cuando escoltabas suministros. Protegiste a unos civiles de los saqueadores y no aceptaste recompensa.', ahora: 'Respeto mutuo.' },
    { id: 'enge', nombre: 'Enge', quien: 'jefa de la banda, ahumadora', tipo: 'banda', para: 'Escoltaste un cargamento suyo y te quedaste. Abandonó casi todos sus ahorros para que no te capturasen.', sabe: 'que eres desertor, mestizo y nacido de la bruma. No toda la historia de la aldea.' },
  ],
  secretos: [
    ['Sigues vivo.', ['La banda'], 'Ni Jedd ni Saphee lo saben.'],
    ['Eres nacido de la bruma.', ['Renn (muerto)', 'La banda']],
    ['Eres mestizo.', ['Enge']],
    ['Lo que pasó en la aldea.', ['Tú', 'El oficial'], 'Enge, solo en parte.'],
  ],
  pendiente: [
    'El nombre del oficial: búscalo en el generador de nombres (cultura «Dominios Interiores»).',
  ],
  ficha: {
    proposito: 'Proteger a quienes no pueden defenderse, sin volver a obedecer órdenes injustas.',
    obstaculo: 'Pretendes mantenerte neutral, pero no consigues ignorar una injusticia.',
    metas: [
      'Descubrir qué fue del oficial de la matanza.',
      'Entrenar tus poderes: ya cumplida (peltre y estaño, por el equipo de Fugitivo).',
    ],
    datos: [
      ['Legado', 'El Veterano'],
      ['Poder', 'Nacido de la bruma (peltre + estaño completos)'],
      ['Origen', 'Skaa mestizo, padre noble desconocido'],
      ['Objeto', 'El cuchillo de Renn'],
    ],
    enge: ['5', 'En una ocasión, Enge perdió algo suyo para mantenerte a salvo durante un trabajo. ¿Qué sacrificó por ti?', 'Abandonó un cargamento que era gran parte de sus ahorros para que no te capturasen.'],
  },
};
