# Cómo actualizar la recopilación

## Seguimiento en GitHub

Una vez publicados los flujos en la rama predeterminada, habilita Actions e Issues si están desactivados. El monitor usa el token automático de GitHub con permisos de escritura en contenidos e incidencias. La validación solo necesita lectura. No se requieren tokens personales.

La revisión se programa diariamente a las 12:23 UTC (06:23 en Ciudad de México). Para iniciarla antes, abre **Actions → Revisar fuentes originales → Run workflow** en la rama predeterminada. El primer recorrido completo guarda las revisiones actuales en `state.json` de la rama independiente `repack-monitor`. No compara esa primera captura con el repack. Conserva la rama separada de `main`.

El [monitor](scripts/monitor.cjs) compara los identificadores, los campos de cada entrada salvo logo y descripción, y el contenido de los archivos mediante sus identificadores de Git. Vigila también código auxiliar, fuentes y archivos de dependencias. Ignora cambios exclusivos de imágenes, README o versión global. Un cambio de dominio dentro de un script aparecerá como modificación del archivo. Usa los enlaces de comparación para determinar qué cambió.

- Sin diferencias relevantes, el monitor deja las incidencias intactas.
- Con novedades, crea una incidencia o regenera el informe de la que sigue abierta. Conserva el marcador inicial y escribe tus notas en comentarios. Si los cambios se revierten, el informe lo indica.
- Cierra la incidencia cuando hayas revisado todo el informe. El próximo cambio se comparará con la última captura registrada. La integración de código sigue siendo manual.
- Si falla una lectura, revisa el registro de Actions y repite la ejecución. Una fuente inaccesible no se clasifica como eliminada. Si se borra la rama de estado, el siguiente recorrido comenzará desde cero.

## 1. Comparar las tres versiones

Reunir la revisión anterior del proyecto original, la nueva y el archivo actual del repack. Comparar primero las dos revisiones originales para identificar novedades y después localizar las adaptaciones del repack que deben conservarse. Registrar el enlace al proyecto y el commit, etiqueta o fecha de descarga disponible.

Las carpetas locales de originales y actualizaciones pueden mantenerse fuera del repositorio. Quien clone únicamente este proyecto puede localizar los seis orígenes en [ATTRIBUTIONS.md](ATTRIBUTIONS.md).

## 2. Clasificar cada cambio

Buscar por identificador, nombre, dominio, destino de redirecciones y API del catálogo. Un servidor de vídeo compartido por dos sitios no basta para clasificarlos como duplicados.

- **Fuente nueva.** Añadir el script y su entrada siguiendo [CODE_STYLE.md](CODE_STYLE.md).
- **Alias o espejo.** Integrarlo en el proveedor existente. Por ejemplo, Cuevana3 y Cuevana ya compartían `wv3.cuevana3.eu`.
- **Mejora del mismo proveedor.** Conservar el identificador, las preferencias predeterminadas y los respaldos útiles. Comparar los resultados antes y después.
- **Fuente retirada.** Registrar motivo, procedencia y condición de reactivación. Comprobar otras implementaciones antes de eliminar archivos.

### Antecedente de PelisSeriesHoy

TicoLibre ya distribuía `peliserieshoy` desactivado. En las notas de la versión 2.1.0 de Nahiro18/Nuvio se indicó que el dominio redirigía a Google. Es un antecedente histórico. Para reactivarlo, verificar el destino actual de `player.pelisserieshoy.com` y probar una película y un episodio en Nuvio. Registrar el resultado.

## 3. Preparar la revisión

1. Revisar [seguridad](SECURITY.md), avisos de licencia y permisos de redistribución. Conservar los créditos y anotar las adaptaciones en [ATTRIBUTIONS.md](ATTRIBUTIONS.md).
2. Ejecutar las [pruebas](TESTING.md). Si queda alguna pendiente, indicar cuál y por qué.
3. Actualizar la versión de cada proveedor modificado. Al preparar una entrega, sincronizar la versión general y el inventario del README con el manifiesto. Revisar expresamente los cambios de `enabled`.
4. Revisar el diff y los archivos nuevos. Incluir los scripts nuevos en el mismo cambio que el manifiesto para evitar rutas rotas.

## Plantilla para una propuesta de cambio

- Proveedor y proyecto de origen
- Revisión de origen y motivo de la actualización
- Dominios comparados y decisión sobre duplicados
- Adaptaciones locales y cambios de activación
- Pruebas realizadas, resultado y pendientes
- Revisión anterior que se puede restaurar si falla

Si una entrega rompe una fuente, restaurar juntos el script y su entrada desde la última revisión funcional, conservar los demás cambios y repetir las pruebas.
