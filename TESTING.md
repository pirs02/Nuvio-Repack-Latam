# Pruebas de una actualización

## Verificación local

Desde la raíz del repositorio, con Node.js instalado (probado con la versión 24), ejecutar en PowerShell o en una terminal:

```sh
node scripts/validate.cjs
```

El [verificador](scripts/validate.cjs) usa módulos incluidos en Node.js. Lee el manifiesto, comprueba los campos básicos, identificadores únicos, rutas exactas y archivos sin entrada. Comprueba la sintaxis de los scripts sin ejecutarlos ni hacer peticiones de red. Incluye proveedores desactivados.

El código de salida 0 indica que pasaron estas comprobaciones. Si falla, corregir los archivos indicados y repetir. Comparar el total y los inactivos con el inventario previsto. La prueba no detecta catálogos equivalentes con nombres distintos, dependencias ausentes en Nuvio ni enlaces caídos.

## Monitor de originales

Ejecutar `node --test scripts/monitor.test.cjs`. Las pruebas simulan la API de GitHub sin credenciales, acceso a la red ni incidencias reales. Comprueban la captura inicial, cambios irrelevantes, altas, bajas, modificaciones, fallos de lectura, acumulación, reversión y cierre. Ambos comandos locales forman parte del flujo de validación.

Para verificar la instalación en GitHub, comprobar el registro de la primera ejecución y la creación de la rama de estado. Una segunda ejecución sin novedades debe dejar las incidencias intactas.

## Prueba funcional en Nuvio

Probar una copia de la revisión candidata. Verificar la versión cargada antes de empezar, ya que la URL pública del README apunta a la rama publicada. Usar la misma plataforma, títulos e identificadores para comparar con la versión anterior. Aislar el proveedor en la configuración cuando sea posible.

| Caso | Acción | Resultado esperado |
|---|---|---|
| Película | Buscar un título con año conocido si admite `movie` | Coinciden título y año. Comprobar arranque, audio y calidad. |
| Serie | Buscar dos episodios distintos si admite `tv` | Cada opción abre el episodio y la temporada solicitados. |
| Sin coincidencia | Usar un título ausente del catálogo | Termina sin resultados ajenos ni errores sin controlar. |
| Sin conexión | Interrumpir la red durante la consulta y luego restaurarla | La consulta termina y una búsqueda posterior puede recuperarse. |
| Respaldo | Simular que el principal devuelve una lista vacía y luego una válida | El respaldo secuencial se usa en el primer caso y se omite en el segundo. |
| Duplicados | Comparar dominios consultados y opciones devueltas | Una entrada por catálogo y sin repeticiones idénticas. Conservar audios distintos. |
| Preferencias | Desactivar un proveedor habilitado y volver a activarlo | Comprobar el efecto en búsquedas nuevas y anotar la versión de Nuvio. |

Para probar un respaldo de forma controlada, usar una copia de prueba del proveedor y sustituir temporalmente la respuesta de la función principal por `[]`. Repetir con la respuesta normal y revisar qué rutas se consultan. Descartar esa modificación antes de distribuir. Para variantes paralelas, revisar el orden de selección descrito en [Arquitectura](ARCHITECTURE.md).

## Registro de resultados

| Revisión | Dispositivo y Nuvio | Proveedor | Caso e ID de prueba | Resultado | Observaciones |
|---|---|---|---|---|---|
| | | | | Pendiente | |

Distinguir entre aprobado, fallido y pendiente. Si la red impide probar un caso, dejarlo pendiente. Evitar publicar registros con información sensible según [SECURITY.md](SECURITY.md).
