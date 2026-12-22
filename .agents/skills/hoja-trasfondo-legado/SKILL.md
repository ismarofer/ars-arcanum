---
name: hoja-trasfondo-legado
description: Genera la hoja de trasfondo para un jugador nuevo de la campaña de Nacidos de la Bruma Legado (MB003, Era 1) a partir de su legado (Pilluelo, Funcionario, Noble, Cronista, Convicto, Veterano) y su poder o ascendencia (brumoso de X, nacido de la bruma, feruquimista, kandra…), y unas notas aparte solo para el DJ. También sirve para revisar una hoja existente. Úsalo cuando pidan "hoja de trasfondo", "trasfondo para un jugador", "preparar a un PJ nuevo" o "revisar el trasfondo" de esta campaña.
---

# Hoja de trasfondo de legado (Era 1)

Genera **dos documentos** en castellano:

1. **Hoja del jugador** (`campaña/Trasfondo - <Legado> <poder>.md`): sin destripes, para revisarla con el jugador y entregarla tal cual. Debe contener todas las conexiones del legado en la Era 1 que haya que definir antes de empezar, y la información necesaria para decidirlas (cantón, casa, rango, lugar, etc.).
2. **Notas del DJ** (`campaña/Notas del DJ - <Legado> <poder>.md`): solo para el DJ, con destripes. Modelo de referencia: `docs/trasfondos/md/dj/seliera.md`. El modelo de hoja de jugador es `archivo/trasfondos-previos/Trasfondo - Noble aplacador.md`.

Si ya existe una hoja, **revísala** antes de reescribirla: compárala con los momentos de legado, las preguntas del legado y la línea de tiempo (ver «Revisión»), arréglala y genera las notas del DJ.

## Entradas

- **Legado** de la Era 1.
- **Poder o ascendencia**: p. ej. "brumoso de oro", "kandra", "feruquimista".
- **Opcional:** un enfoque concreto, como el cantón o la casa.

Si falta el legado o el poder, pregúntalo antes de empezar.

## Lecturas obligatorias

Lee primero `resources/AGENTS.md`. Busca con grep y lee solo las secciones necesarias, nunca capítulos enteros.

1. **Legado.** Lee `resources/Nacidos de la Bruma Legado/01 - Introducción/` → `11 - Legados de los Personajes.md` y `12 - Legados de la Era 1.md`. De ahí salen el texto, las preguntas y la pericia adicional. Si el PJ es kandra, mira también "Legados de kandra sugeridos" en `03 - Cómo Dirigir la Aventura.md`.
2. **Momentos de legado.** Ejecuta `grep -rn -i "Momento de legado del <Legado>" "resources/Nacidos de la Bruma Legado"`, con la variante en minúscula. Lee cada recuadro de los capítulos 1–4 y anota los PNJs y lo que el momento da por supuesto: secretos que el PJ sabe, obras suyas, contactos o conocimientos.
3. **Conexión con la Era 2.** Consulta `13 - Legados de la Era 2.md` y la tabla "Conexiones de legado". Úsala solo para orientar la herencia y no destripes la recompensa.
4. **Ficha de cada PNJ.** Busca "Cómo interpretar a <PNJ>" y `07 - Personajes Secundarios.md` para sacar su aspecto y su papel público.
5. **Poder.** Lee la sección del metal o del arte en `resources/Mistborn Manual/07 - Capítulo 6 Artes Metálicas/`, y el contexto de la Era 1 en la *Guía del Mundo*.
6. **Institución u origen del legado**, para la sección de carrera:
   - Funcionario: `Mistborn Guia del Mundo/06 - .../08 - Ministerio de Acero Era 1.md`.
   - Noble: las casas de la Era 1.
   - Cronista: guardadores y Terris.
   - Veterano: el ejército.
   - Convicto: los Pozos y las prisiones.
   - Pilluelo: bandas y bajos fondos.
7. **Caminos heroicos.** Lee `resources/Mistborn Manual/05 - Capítulo 4 Caminos Heroicos/` (especialidades, habilidad inicial y talentos) y el camino de nacido del metal correspondiente del cap. 5.
8. **Fichas previas** en `docs/trasfondos/md/` (los PJs vigentes) y `campaña/notas-dj-por-capitulos/`. Sirven de ejemplo de tono y te ayudan a no duplicar ganchos de otros PJs.

## Procedimiento

La hoja tiene dos partes, en este orden. No mezcles reglas en la parte narrativa.

Antes de la Parte 1 va un apartado **«Decisiones que hay que cerrar antes de empezar»**: una lista numerada (unas 12 a 16) de lo que hay que acordar en la sesión cero, una por cada pregunta del legado, cada momento de legado, cada sección «por definir» y la banda.

**Parte 1 — Tu historia** (solo narrativa):

1. El legado: el texto y sus preguntas. Aquí no va la pericia, que pasa al paso 1, ni la herencia de la Era 2. Añade una nota de **línea de tiempo** si el legado la condiciona (p. ej., el Funcionario dejó su puesto después de la caída).
2. Carrera u origen, con opciones cerradas: institución o rama, rango o estatus y sus marcas visibles, cargo, creencias, ruptura o herencia del poder y cómo dejó esa vida. Cada pregunta del legado debe tener una sección o pregunta que la conteste de forma explícita. Incluye lo que el jugador necesita para decidir (qué implica cada opción, dónde puede ser reconocido, qué estatus legal tiene). Si el legado es Noble, añade aquí la lista de casas nobles.
3. Ser <poder>: qué hace, contexto social y preguntas, todo sin reglas.
4. Relación actual con su antiguo entorno y con sus antiguos compañeros.
5. Personas concretas: todos los PNJs de los momentos de legado de la Era 1, con descripción pública y entre 2 y 3 preguntas, más entradas "por definir" para lo que esos momentos dan por supuesto (un PNJ inventado, contactos, una obra, un secreto, una técnica, un escándalo). Hay momentos de legado en los capítulos 1 a 4 y en el capítulo 9 (Era 2): lee todos. Las preguntas no deben nombrar PNJs ni secretos de capítulos posteriores. No incluyas PNJs de la Era 2.
6. **Ideario o legado propio** si el legado conecta con la Era 2 a través de lo que el PJ cree o escribe (p. ej., el ideario del Funcionario o las crónicas del Cronista): pide principios concretos y un título.
7. La banda:
   - la barcaza, Cadme (intermediaria de Enge, descripción pública) y Enge con lo que sabe el PJ;
   - un bloque **«Cómo llegaste a la banda»** (cómo conoció a Enge, cuánto lleva, por qué lo aceptó Enge y el resto, qué hace en la banda, qué sabe Enge de su pasado y de su poder);
   - las **6 preguntas de vínculo con Enge**, con una nota de **encaje** para este legado (marca cuáles no encajan con la línea de tiempo; p. ej., la 4 dice «hace varios años»);
   - las **8 preguntas de vínculo de la banda**, con nota de encaje, para resolverlas en la sesión cero con los demás jugadores.
   - No reveles que Enge es una Elariel ni que murió.

**Parte 2 — Crea tu personaje paso a paso.** Sigue los 8 pasos del Manual.

- Los pasos son: 1 Orígenes, 2 Camino inicial, 3 Atributos, 4 Habilidades y pericias, 5 Talentos, 6 Equipo, 7 Historia y metas, 8 Características finales.
- El Manual de Mistborn convertido no incluye las páginas 23–33, que son las de los pasos. Toma la estructura de `resources/Manual del Archivo de las Tormentas/02 - Capítulo 1 Creación de personajes/`, que usa el mismo sistema.
- Saca los datos propios de Mistborn de sus capítulos 2 (culturas y nombres), 3, 5 (caminos de nacido del metal) y 7 (equipo inicial).
- En cada paso, ofrece opciones ligadas a la historia de la Parte 1:
  - las pericias culturales y la del legado;
  - el camino inicial: un nacido del metal empieza por su camino de nacido del metal y usa el talento humano para entrar en un camino heroico;
  - un ejemplo de reparto de atributos;
  - una tabla de 6 a 9 caminos heroicos con su especialidad, y 2 o 3 combinaciones recomendadas;
  - el equipo inicial;
  - propósito, obstáculo y metas.
- Cita solo talentos cuya especialidad hayas verificado, porque la conversión a Markdown mezcla columnas. Los ejemplos de personaje icónico de cada camino ("Creación de un…") son la fuente más fiable. Avisa al usuario de los que no estén claros.

### Reglas según el tipo de nacido del metal (paso 2 y relacionados)

- **Alomante: brumoso, nacido de la bruma o nacidoble.**
  - Toma el camino de nacido del metal como camino inicial. El brumoso da un grado gratuito en Alomancia además del que da la Ruptura.
  - Explica qué obtiene: el poder naciente, la Alomancia (basada en Voluntad), la Investidura, la acción Beber vial y la meta "Entrenar tu poder".
  - El equipo de **Fugitivo** completa esa meta de inmediato.
  - Fuente: `Mistborn Manual/06 - Capítulo 5 .../02 - Brumoso.md` y `01 - Cómo Usar los Caminos de Nacidos del Metal.md`.
- **Feruquimista o ferrin.** Es obligatorio explicar las **mentes de metal**:
  - El feruquimista obtiene todos los poderes de su era en versión naciente. Elige **una pareja de metales** (puro y aleación, o bien el atium) para su primera meta, "Fabricar tus mentes de metal".
  - Necesita una mente de metal propia para cada metal. Puede llevar puestas tantas como su Intelecto, y cada una admite como máximo 2 + sus grados en Feruquimia cargas.
  - El equipo de **Guardador** completa la primera meta de inmediato: empieza con esas mentes de metal, pero sin dinero ni armas.
  - El camino de feruquimista no da grado gratuito, y la feruquimia no da Investidura.
  - Incluye una **tabla de metales feruquímicos** con estas columnas: pareja, metal, qué almacena (y su efecto mientras almacena), qué da al decantar, nombre coloquial y disponibilidad en la Era 1. Marca el electro, el aluminio y el duraluminio como ocultos por el Ministerio, y el atium como rarísimo.
  - Después de la tabla, añade recomendaciones de qué pareja encaja con el personaje. El ferrin solo tiene un metal: indica cuál encaja.
  - Fuentes:
    - `04 - Feruquimista.md` y `05 - Ferrin.md` del cap. 5;
    - `Mistborn Manual/07 - Capítulo 6 Artes Metálicas/19–35 - Feruquimia de *.md`, para efectos y nombres;
    - `02 - Metales de Scadrial.md`, para las parejas y las eras.
- **Kandra:** sigue "Legados de kandra sugeridos" (introducción del módulo) y la ascendencia kandra del cap. 2 del Manual. Ojo: su talento de ascendencia no funciona como el humano.

Rellena `assets/plantilla.md` siguiendo los comentarios `<!-- -->` y bórralos después. No pongas línea de fuente. Guarda la hoja en `campaña/Trasfondo - <Legado> <poder>.md`.

## Notas del DJ

Segundo documento, `campaña/Notas del DJ - <Legado> <poder>.md`, solo para el DJ. Empieza con «Solo para el DJ» y enlaza la hoja del jugador. Secciones:

1. **Resumen en una pantalla**: tabla de momentos de legado (capítulo, escena, qué da, qué debe tener preparado el jugador).
2. **Verdades que el jugador no puede saber**: lo que afecta a este PJ de la historia oculta (Enge real, su muerte en el capítulo 1, NeBaal, Vadilek, Duvall, Delina…). Incluye cómo usar las respuestas de las preguntas de vínculo con Enge para dar pistas (NeBaal espió a la banda meses, pero no conoce los secretos que solo Enge sabía; no puede quemar metal, así que desaparece el humo de Enge; CD de Perspicacia 25/24/22/20), cómo encaja el poder del PJ como fuente de pistas y las casas o conocimientos que conviene limitar.
3. **Capítulo a capítulo**: por cada momento de legado, escena, qué da (mecánica exacta del libro), cómo prepararlo, qué anotar y la recompensa de la Era 2 que desbloquea.
4. **Conexión con la Era 2**: contraparte, recompensas iniciales y de qué decisión dependen, dados de legado (1d20 / 2d20 / 3d20), la hoja «Mi legado» y el momento de legado del capítulo 9.
5. **Qué anotar al terminar cada capítulo** (tabla).
6. **Cosas que no debes revelar.**
7. **Revisión de la hoja del jugador**: qué faltaba o chocaba y cómo se corrigió (omítela si la hoja se generó desde cero).
8. **Posibles choques y enlaces con otros PJs** (mira las demás fichas de `docs/trasfondos/md/`).
9. **Decisiones recomendadas para la sesión cero** (tabla).

Cita siempre el capítulo y la mecánica del libro, y verifica los momentos de legado leyendo el archivo completo, porque el grep omite las líneas largas.

## Revisión de una hoja existente

Antes de dar una hoja por buena, comprueba:

- Cada pregunta del legado tiene una sección que la contesta.
- Cada momento de legado (capítulos 1 a 4 y 9) tiene sus datos «por definir» y sus PNJs.
- La línea de tiempo del legado no choca con las opciones (cuándo dejó su vida anterior, cuándo entró en la banda) ni con las preguntas de vínculo con Enge.
- Hay checklist de decisiones, bloque «Cómo llegaste a la banda», encaje de las preguntas de Enge y preguntas de banda.
- Los hechos del mundo coinciden con la Guía del Mundo (p. ej., Tathingdwen es la sede de la Inquisición en Terris).
- No se nombran destripes en la hoja del jugador.

## Terminología

Usa estos términos:

- "pericia" (no "expertise"), "arquillas".
- Legados de la Era 1: Pilluelo, Funcionario, Convicto, Cronista, Noble, Veterano.
- Legados de la Era 2: Agente de la ley (el libro dice "Vigilante de la ley"), Heredero, Explorador, Emprendedor, Narrador, Novato.

## Lo que no debe aparecer nunca (en la hoja del jugador)

Las notas del DJ están exentas de esta lista.

- Élite Dorada, Vadilek, Clavo de la Eternidad, ceremonia de Ascensión.
- Hemalurgia ligada a la trama.
- NeBaal y la verdadera identidad de Enge.
- Mapa Dorado, Medalla de la Unidad, Guardianes, la Cripta.
- El papel real de los antagonistas de cada capítulo (p. ej. lo que hace Duvall en su hospital).
- Las recompensas concretas de la Era 2.
- Sucesos que van a pasar durante la campaña, como el asedio de Luthadel o la llegada de Cett.

Si un PNJ de un momento de legado está ligado a un destripe, inclúyelo igualmente, pero descríbelo solo por lo que se ve a simple vista.

## Autovalidación

- [ ] La Parte 1 es solo narrativa: legado (texto y preguntas), carrera u origen, poder, relación actual, personas y banda.
- [ ] La Parte 2 sigue los 8 pasos, con la pericia del legado en el paso 1.
- [ ] Aparecen todos los PNJs de los momentos de legado de la Era 1, con preguntas.
- [ ] Hay ganchos para cada cosa que los momentos de legado dan por supuesta.
- [ ] Están las 6 preguntas de Enge (con encaje y línea de tiempo comprobada) y las 8 de vínculo de la banda.
- [ ] Cada pregunta del legado tiene sección propia y hay checklist de decisiones al principio.
- [ ] Nada de la lista de destripes ni notas para el DJ en la hoja del jugador.
- [ ] Existen las notas del DJ y cubren todos los momentos de legado y sus recompensas de la Era 2.
- [ ] La terminología es correcta.
- [ ] En la respuesta al usuario, avisa de los posibles choques con los PJs que ya existen (mira las fichas en `docs/trasfondos/md/`) y de los talentos sin verificar. Ese aviso va en la respuesta, no en la hoja.
