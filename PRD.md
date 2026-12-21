# Requisitos del producto

Nuvio LATAM Repack reúne fuentes para Nuvio con una sola entrada por catálogo. El alcance es la recopilación, integración y eliminación de duplicados. Los autores originales conservan el crédito por cada implementación. Véase [la procedencia del código](ATTRIBUTIONS.md).

## Qué debe poder hacer cada persona

| Persona | Necesidad | Criterio de aceptación |
|---|---|---|
| Quien instala | Configurar el repack desde una URL | La URL del README entrega el manifiesto y cada ruta de proveedor se resuelve desde su directorio. |
| Quien busca | Encontrar películas o episodios sin consultar dos veces el mismo catálogo | Los alias comparten entrada. Cada resultado corresponde al título y, cuando proceda, a la temporada y al episodio solicitados. |
| Quien administra sus fuentes | Reconocer cada proveedor y decidir cuáles usar | Los identificadores permanecen estables. Los cambios de activación y el contenido para adultos se anuncian en el README. |
| Quien mantiene el repack | Incorporar cambios de varios proyectos | Cada integración indica procedencia, cambios locales y pruebas realizadas. |

## Cómo decidir qué incorporar

Priorizar la recuperación de fuentes rotas, después la cobertura de catálogos distintos y luego las mejoras de velocidad o calidad. Ante dos implementaciones del mismo catálogo, comparar ambas con las mismas búsquedas. Conservar la alternativa si recupera casos que la principal pierde sin repetir consultas innecesarias.

El número de entradas mide el tamaño del inventario. Para evaluar una versión, registrar también cuántas fuentes están habilitadas, cuántas se probaron en Nuvio y cuántas devolvieron resultados correctos en la muestra. Separar las pruebas pendientes de los fallos confirmados.

## Límites

La interfaz, el reproductor y las preferencias pertenecen a Nuvio. Quedan fuera del alcance el alojamiento de contenido, la gestión centralizada de cuentas y la garantía de disponibilidad de terceros.

El [proceso de integración](CONTRIBUTING.md) y las [pruebas](TESTING.md) permiten revisar estos criterios en cada cambio.
