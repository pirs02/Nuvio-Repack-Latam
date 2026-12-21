# Estilo de código

Estas convenciones se aplican a las adaptaciones del repack. Conservar el formato, los comentarios de autoría y los avisos de licencia del código importado para facilitar comparaciones futuras.

## Manifiesto

- Usar UTF-8, sangría de dos espacios y JSON sin comentarios. Mantener las entradas ordenadas por `id`.
- Para una fuente nueva, elegir un identificador en minúsculas estable aunque cambie el dominio. Usar `providers/<id>.js` con las mismas mayúsculas y minúsculas.
- Escribir `enabled` como booleano. Declarar en `supportedTypes` solo los tipos admitidos y en `contentLanguage` los idiomas que ofrece la fuente.
- Conservar el autor declarado en origen. Si se desconoce, registrar la procedencia disponible en [ATTRIBUTIONS.md](ATTRIBUTIONS.md) y dejar pendiente la autoría. Evitar atribuirla al mantenedor por defecto.

## JavaScript

- Respetar la firma pública descrita en [Arquitectura](ARCHITECTURE.md). Mantener las variables de cada variante en su propio ámbito.
- Separar búsqueda, selección del título y resolución de opciones cuando se modifique código propio. Usar nombres que expliquen la operación, por ejemplo `buscarEpisodio`.
- Evitar reintentos ilimitados. Si una variante devuelve una lista vacía o falla, continuar con el respaldo previsto. Validar la URL antes de dar la búsqueda por resuelta.
- Al deduplicar, comparar también idioma, subtítulos y encabezados necesarios. Dos opciones con la misma calidad pueden ofrecer audios distintos.
- Comentar por qué existe una adaptación local cuando una actualización pueda sobrescribirla. Evitar reformatear archivos completos para cambiar un dominio.
- En los registros indicar proveedor y etapa del fallo. Aplicar las [precauciones de seguridad](SECURITY.md) a cualquier dato de diagnóstico.
