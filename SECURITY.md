# Seguridad del repack

Los scripts descargados se ejecutan en el dispositivo y pueden hacer solicitudes a terceros. Revisar tanto los cambios de código como los destinos de red antes de distribuir una actualización.

## Comunicar un problema

Para una vulnerabilidad, usar la opción privada de reporte en la pestaña Security de GitHub si está habilitada. Si no está disponible, solicitar al mantenedor un canal privado mediante una incidencia sin detalles sensibles. Este documento no presupone que exista un buzón de seguridad.

Indicar versión del repack, identificador del proveedor, versión de Nuvio, plataforma, pasos mínimos e impacto observado. Sustituir datos personales por valores ficticios. Omitir cookies, credenciales, tokens, URLs firmadas y capturas que los contengan.

Para una fuente sin resultados, usar el procedimiento de [pruebas](TESTING.md). Si redirige a un destino inesperado o solicita credenciales nuevas, detener la prueba y revisar el cambio antes de continuar.

## Revisión de código importado

- Comparar el archivo distribuido con la revisión anterior. Revisar nuevos dominios, redirecciones, descargas de código, acceso a almacenamiento y cambios de autenticación.
- Identificar qué datos salen del dispositivo y hacia dónde. Evitar reenviar encabezados privados al cambiar de dominio.
- Mantener credenciales personales fuera del repositorio. Si aparece un secreto real, evitar reproducirlo en informes y avisar a su responsable para que lo revoque o rote.
- Empezar por la verificación estática. Usar un entorno de prueba sin cuentas personales para ejecutar cambios revisados. El verificador local no establece que un script sea seguro.

## Respuesta a incidentes

Identificar las versiones afectadas y detener la distribución del cambio. Si procede, retirar el archivo afectado de la versión publicada o restaurar una revisión conocida. Considerar las copias ya instaladas al avisar a los usuarios. Documentar el impacto, las medidas adoptadas y la prueba de la corrección antes de volver a habilitar la fuente.
