# Nuvio LATAM Repack

## Instalar en Nuvio

Configuración → Contenido y descubrimiento → Plugins → agregar esta URL:

```
https://raw.githubusercontent.com/pirs02/Nuvio-Repack-Latam/main/manifest.json
```

## Diferencia entre plugins y addons (complementos)

Aunque ambos permiten integrar proveedores de contenido en Nuvio, la principal diferencia está en dónde se realizan las búsquedas y cómo se gestionan los resultados.

- **Addon (complemento):** las búsquedas se realizan desde un servidor externo. Este servidor almacena los resultados en caché para que las búsquedas posteriores sean más rápidas, evitando tener que repetir todo el proceso desde cero.
- **Plugin:** las búsquedas se realizan directamente desde el dispositivo del usuario. No depende de un servidor externo que centralice las búsquedas, ya que es el propio dispositivo el que consulta a los proveedores de contenido.

**En resumen:** el addon delega las búsquedas a un servidor y aprovecha su caché, mientras que el plugin realiza las búsquedas directamente desde tu dispositivo.

Ambos pueden ofrecer acceso a los mismos proveedores, pero su funcionamiento y la forma en que gestionan las búsquedas son diferentes.

## Acerca del proyecto

Este repositorio es únicamente una recopilación (repack) de diferentes plugins y proveedores existentes para Nuvio, creada para uso personal y con fines de pruebas.

Su objetivo es reunir diferentes proveedores en un único plugin, reducir las fuentes duplicadas y facilitar su administración.

**No soy el desarrollador original de los proveedores incluidos.** Mi contribución se limita a la recopilación, organización y consolidación del código existente.

Este proyecto no tiene fines comerciales ni pretende sustituir a los proyectos originales. Tampoco está destinado a su distribución pública.

## Créditos y agradecimientos

Todo el mérito por el desarrollo de los proveedores corresponde a sus respectivos creadores y colaboradores.

Este repack ha sido posible gracias al trabajo de los siguientes proyectos:

| Proyecto | Autor / Repositorio |
|---|---|
| Nuvio Latam+ Plugin | [ticolibre/NuvioLatam](https://github.com/ticolibre/NuvioLatam) |
| Addon Latam Plugin | [Droydr13/pluggin-latino](https://github.com/Droydr13/pluggin-latino) |
| Nuvio Pero Latino | [Digitalito/Nuvio-lat-plugin](https://github.com/Digitalito/Nuvio-lat-plugin) |
| Latinuvio V2 | [latinokodi/latinuvio-V2](https://github.com/latinokodi/latinuvio-V2) |
| Nuvio Plugin ES | [rualesjer-netizen/Nuvio-plugin-es](https://github.com/rualesjer-netizen/Nuvio-plugin-es) |
| Nuvio Providers Latino | [Nahiro18/Nuvio](https://github.com/Nahiro18/Nuvio) |

También agradezco a todos los desarrolladores y colaboradores de los proyectos en los que se basan estos repositorios.

Si has llegado aquí por casualidad, te invito a visitar los repositorios originales, apoyar a sus desarrolladores y reconocer el trabajo que realizan para mantener sus proyectos actualizados.

## Aviso

Este es un proyecto personal, experimental y no oficial. No está afiliado a Nuvio ni a los desarrolladores de los plugins originales.

No se garantiza el funcionamiento, mantenimiento o disponibilidad de los proveedores incluidos.

El código conserva los derechos de autor de sus respectivos creadores y está sujeto a las licencias y condiciones de cada proyecto original.

## Agradecimiento especial

Gracias a todos los desarrolladores que dedican su tiempo, esfuerzo y conocimientos a crear, mantener y compartir estos proyectos con la comunidad.

**Sin su trabajo, esta recopilación no sería posible.**

# Nuvio Latam Repack — pruebas 0.1.0

72 entradas únicas por ID. Versión experimental, sin pruebas de reproducción.

- Se priorizaron archivos autónomos y, a falta de fechas fiables, Nuvio Latam+, Addon Latam, Nuvio Pero Latino, Latinuvio V2, Nuvio Plugin ES y Providers Latino, en ese orden. No implica que sean más recientes.
- Se excluye el backup explícito de LaMovie y las entradas sin archivo disponible.
- Los archivos autónomos se copiaron sin cambios; las dependencias locales necesarias se empaquetaron en su propio módulo CommonJS. No se introdujeron resolutores ni cambios de autenticación.
- No se garantiza que dominios alternativos sean fuentes distintas, ni la compatibilidad del runtime QuickJS.
- No publiques credenciales privadas. Eliminar un repositorio público no revoca claves ni elimina copias. Revisa permisos de uso y licencias antes de publicar.
- Para una prueba con fuentes autorizadas, el manifiesto y su carpeta providers deben permanecer juntos. La app puede necesitar descargar de nuevo los archivos.
- AUDIT.csv documenta la selección. No se incluye inventario de credenciales.