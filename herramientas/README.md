# Herramientas

## `reglas/`

`build-buscador.py` genera la base de reglas a partir de `resources/`. Es una versión recuperada del 11 de octubre de 2026, anterior a Stormlight: produce 3034 entradas y la web tiene 3696. Por eso escribe en `reglas/salida/` (fuera de Git) y no en `docs/data/`.

```
python herramientas/reglas/build-buscador.py
```

`pdf_to_sections.py` convierte un PDF en los Markdown de `resources/`. Necesita `pymupdf`, `pymupdf4llm` y el skill `pdf-split-markdown`, que no está en el repositorio.

## `pruebas/`

Comprueban el buscador y el motor de la ficha contra lo que hay en `docs/`.

```
node herramientas/pruebas/test-buscador.mjs
node herramientas/pruebas/test-personaje.mjs
```

La prueba de la ficha pasa entera. En la del buscador fallan 8 casos porque espera las categorías de octubre (`combate`, `descanso`, `direccion`), que hoy son `regla`, y solo dos ascendencias. Las búsquedas devuelven la entrada correcta; hay que actualizar la prueba.

## `props/`

Generan en `props/out/` el HTML de los props del prólogo, que después se imprime a PDF desde el navegador (A4, sin márgenes). `manifiesto.py` hace el manifiesto en alfabeto de acero, `claro_y_permiso.py` el manifiesto en claro y el permiso de obra, y `diario.py` el diario de Tristin. Los símbolos están en `glifos-era1/`.

Necesitan `pillow`, `numpy` y tres fuentes:

```
npm install --prefix herramientas/props @fontsource/im-fell-english @fontsource/cinzel @fontsource/homemade-apple
```

Los PDF que se usan en la mesa son los de `docs/sesiones/props/`. Los textos de estos programas pueden ir por detrás de ellos: compáralos antes de sustituir un PDF.

## `specs/`

Especificaciones con las que se diseñaron el buscador, la ficha y el proyector. Citan rutas antiguas (`tools/`).
