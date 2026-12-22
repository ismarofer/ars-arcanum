# Reglas de trabajo de Ars Arcanum

Este repositorio es la única fuente del proyecto. Cada cosa vive en un solo sitio (mapa en `README.md`). Isma dirige la campaña y todo se escribe en castellano.

## Dónde se edita cada cosa

| Qué | Dónde |
|---|---|
| Backstory de un PJ (sin destripes) | `docs/trasfondos/md/pj/<slug>.md` y su resumen visual en `docs/trasfondos/js/pj/<slug>.js` |
| Notas del DJ de un PJ | `docs/trasfondos/md/dj/<slug>.md` y su resumen en `docs/trasfondos/js/dj/<slug>.js` |
| Relaciones, PNJs y línea temporal | `docs/apuntes/js/legado-era1.js` |
| Sesiones | `docs/sesiones/js/<id>.js`; los props en PDF, en `docs/sesiones/props/` |
| Combates | `docs/combates/legado-era1.json`; las minis, en `campaña/Combates - Era 1.md` |
| Reglas de la casa y ficha | `docs/personaje/js/rules.js` |
| Adversarios añadidos a mano | un archivo como `docs/data/dj-esperanza.js`, cargado después de `dj.js` |

PJs (slug): Yakza, pilluela (`yakza`); Seliera, funcionaria (`seliera`); Cerwyl, cronista (`cerwyl`); Handal, convicto (`handal`); Greux, noble (`greux`); Varek, veterano (`varek`).

## Reglas

1. No se crean copias con fecha ni versiones paralelas: se edita el archivo vigente y Git guarda el historial.
2. Si cambia un dato de un PJ, el mismo cambio actualiza su texto, su resumen visual, los apuntes y las sesiones donde salga.
3. Una sesión está preparada cuando está completa en `#/sesiones`: la chuleta arriba y debajo escenas, textos para leer, combates, música, proyección y props. Un documento de Claude es solo un borrador.
4. Lo que ve un jugador no lleva destripes ni menciona trasfondos de otros PJs. Lo del DJ va en los archivos `dj` y solo se carga en Modo DJ.
5. `archivo/` no se usa como fuente ni se edita.
6. `campaña/notas-dj-por-capitulos/` es anterior a los backstories de Handal, Greux y Varek. Si choca con `docs/trasfondos/`, manda `docs/trasfondos/`.
7. No se editan ni se regeneran `docs/data/base.js` y `docs/data/dj.js`: el generador que hay es anterior a Stormlight (ver `herramientas/README.md`).
8. No cambia la dirección de la web: los personajes, los combates y el proyector se guardan en el navegador ligados a ella. Un cambio en su formato tiene que migrar lo ya guardado.

## Publicar

GitHub Pages publica `docs/` desde `main`: fusionar es desplegar. Se trabaja en una rama y con pull request.

El repositorio es público: aquí no van contraseñas, datos personales de los jugadores ni PDF de los libros.

Para una hoja de trasfondo nueva, sigue `.agents/skills/hoja-trasfondo-legado/SKILL.md`.
