# Blockbuster Play V2

Implementación visual con una única fuente de datos (`catalogo`) y distintas vistas.

## Arquitectura

- `Inicio`: mezcla/escaparate de contenido.
- `Estrenos Exclusivos`: vista del mismo catálogo filtrada por `estreno: true`.
- `Contenido Exclusivo`: vista filtrada por `exclusivo: true`.
- `Películas`: `tipo: 'pelicula'`.
- `Series`: `tipo: 'serie'`.
- `Renta`: `renta: true`.
- `Maratones`: colecciones creadas a partir de géneros.

Una película puede aparecer en varias vistas sin duplicarse en la fuente de datos.

## Archivos

- `index.html`: estructura base.
- `css/styles.css`: diseño.
- `js/script.js`: datos, consultas, renderizado, navegación, filtros, búsqueda y modal.

## Futuro backend

El arreglo `catalogo` puede sustituirse por una API/consulta SQL. Las funciones `peliculas()`, `estrenos()`, `exclusivos()`, etc. representan la capa de consultas.
