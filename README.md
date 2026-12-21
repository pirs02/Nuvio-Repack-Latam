# Nuvio LATAM Repack

El único propósito de este repack es reunir en un solo plugin la mayor cantidad posible de fuentes para Nuvio y eliminar duplicados. **Todo el crédito por los proveedores corresponde a sus autores y colaboradores originales.** Consulta los [seis proyectos de origen](#créditos-y-agradecimientos) y el [detalle de las integraciones](ATTRIBUTIONS.md).

La versión 0.3.0 incluye 82 proveedores. Cada catálogo tiene una única entrada para evitar búsquedas duplicadas. Si hay dominios de respaldo configurados, el scraper los consulta cuando el principal falla o no devuelve enlaces.

## Instalar en Nuvio

En una edición de Nuvio que incluya **Plugins**, abre **Configuración → Contenido y descubrimiento → Plugins** y agrega la URL del manifiesto del repositorio.

```
https://raw.githubusercontent.com/pirs02/Nuvio-Repack-Latam/main/manifest.json
```

La URL instala la versión publicada en la rama `main`. Si alojas una copia, usa la URL pública de su propio `manifest.json` y conserva la carpeta `providers/` junto al manifiesto.

## Qué incluye

- Se incorporaron Xuper, DoramasMP4, DramaChino, OneTouchTV, Pandrama y TioDonghua.
- HentaiJk y HentaiLA ofrecen contenido para adultos y figuran desactivados por defecto en el manifiesto.
- DoramasFlix incorpora el respaldo `doramasflix.io`. Cuevana ya incluye el dominio de Cuevana3.

Las dependencias locales están integradas en los scripts que las usan.

Nuvio ejecuta los scripts del plugin en el dispositivo. Los addons atienden las búsquedas desde un servidor externo.

La revisión local comprobó las rutas del manifiesto, la carga de los scripts y su respuesta ante errores de red simulados. La disponibilidad y la reproducción dependen de cada proveedor.

## Acerca del proyecto

Esta recopilación es de uso personal y experimental. Mi contribución consiste en seleccionar, organizar e integrar los proveedores y sus dominios de respaldo. El proyecto no tiene fines comerciales ni pretende sustituir a los proyectos originales.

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

## Aviso

Este es un proyecto personal, experimental y no oficial. No está afiliado a Nuvio ni a los desarrolladores de los plugins originales.

No se garantiza el funcionamiento, mantenimiento o disponibilidad de los proveedores incluidos.

El código conserva los derechos de autor de sus respectivos creadores y está sujeto a las licencias y condiciones de cada proyecto original.

## Derechos de autor y solicitudes de retirada (DMCA)

Este repositorio contiene código y documentación del plugin. Sus responsables no alojan, almacenan, transmiten ni distribuyen los contenidos audiovisuales que puedan aparecer en los resultados. Los scripts se ejecutan en el dispositivo del usuario y consultan sitios de terceros.

La publicación, el alojamiento y la disponibilidad del material dependen de los operadores de los sitios que lo ofrecen. Si eres titular de derechos o actúas en su nombre, dirige las solicitudes de retirada del material al sitio que lo aloja, con las URLs concretas que deseas reportar.
