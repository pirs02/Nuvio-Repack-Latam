# Arquitectura del repack

El repositorio distribuye archivos estáticos. La instalación usa [manifest.json](manifest.json) y los archivos de [providers](providers/). Nuvio ejecuta los scripts en el dispositivo. El repack carece de servidor y base de datos propios. Las herramientas de mantenimiento se ejecutan aparte.

## Recorrido de una búsqueda

1. Nuvio lee la lista `scrapers`. Cada entrada identifica un proveedor, su archivo relativo, su estado y los tipos de contenido que declara.
2. Para una consulta, el punto de entrada habitual es `module.exports.getStreams(tmdbId, mediaType, season, episode)`. El tipo es `movie` o `tv`.
3. El script obtiene los metadatos necesarios, identifica el contenido en el catálogo y procesa las opciones de reproducción. Las dependencias y los servicios externos varían según el proveedor.
4. La integración debe devolver una lista de opciones con una URL utilizable o una lista vacía si no hay coincidencias. Conservar los encabezados, subtítulos y datos de calidad que requiera cada opción.

## Límites entre proveedores

| Situación | Representación |
|---|---|
| Catálogo independiente | Una entrada y un archivo `providers/<id>.js` |
| Dominio alternativo del mismo catálogo | Respaldo dentro del archivo existente |
| Dos implementaciones con dependencias distintas | Aislar cada implementación en su propio ámbito y exponer una sola función pública |
| Servicio ya consultado por otro proveedor | Revisar si una segunda consulta aporta resultados distintos |

En [Cuevana](providers/cuevana.js), el módulo exterior recorre variantes hasta encontrar resultados con URL. Dentro de la primera variante, `enCadena` inicia varias tareas en paralelo y examina sus respuestas en orden. El respaldo `cuevana3n.pro` se intenta si ese grupo no produce resultados. Para comprobar el número de consultas hay que observar las peticiones reales de cada variante.

En [Xupalace](providers/xupalace.js) se omitió el segundo intento mediante Embed69 porque ya existe una entrada independiente. Conservar esa decisión al actualizar desde el original.

## Distribución

El repositorio contiene los scripts finales con sus auxiliares locales integrados. Si un proyecto de origen incluye tanto fuentes como archivos compilados, partir del archivo que declara su manifiesto y revisar sus dependencias. Un módulo disponible en Node.js puede faltar en Nuvio. La [prueba en el dispositivo](TESTING.md) cubre esa diferencia.
