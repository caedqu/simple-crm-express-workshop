# ADR-001 — Exportación de customers a CSV

- **Estado:** Aceptado
- **Fecha:** 2026-07-24

## Contexto

El backoffice debe permitir descargar un CSV con las columnas `id`, `name`,
`address` y `salary`. La exportación debe respetar los mismos filtros que el
listado de customers (`name`, `minSalary` y `maxSalary`), producir un archivo
con cabecera aunque no existan resultados y escapar correctamente comas,
comillas y saltos de línea.

El backend existente usa Node.js con Express y organiza customers en rutas,
controladores, servicios y repositorios. El listado actual obtiene los datos
mediante `customerService.listCustomers(filters)`.

## Decisión

La exportación se generará de forma síncrona en el backend y se expondrá como:

`GET /customers/export?name=&minSalary=&maxSalary=`

La ruta se registrará antes de `GET /customers/:id` para evitar que Express
interprete `export` como un identificador.

El listado y la exportación compartirán la normalización de los parámetros de
consulta y la llamada a `customerService.listCustomers(filters)`. No se
duplicará la consulta SQL ni la semántica de los filtros.

El CSV se serializará con la librería especializada `csv-stringify`, usando
las columnas en el orden definido por la especificación. El controlador
responderá con:

- `Content-Type: text/csv; charset=utf-8`;
- `Content-Disposition: attachment; filename="customers-YYYY-MM-DD.csv"`.

El frontend enviará al endpoint de exportación los filtros activos y dejará
que el navegador descargue la respuesta.

## Alternativas consideradas

### Generar el CSV en el frontend

Descartada porque la especificación asigna la recuperación de datos y la
generación del archivo a la API. Además, obligaría al frontend a reproducir
reglas de serialización y depender de los datos previamente cargados.

### Serialización manual

Descartada para evitar mantener lógica propia de escape y delimitación. Una
librería especializada reduce el riesgo de producir CSV inválido ante comas,
comillas o saltos de línea.

### Usar `POST /customers/export`

Descartada porque la operación es de lectura y sus filtros ya se representan
como parámetros de consulta en el listado existente.

### Crear una consulta de repositorio exclusiva para la exportación

Descartada porque duplicaría la lógica de filtros y podría producir
resultados distintos entre el listado y el archivo exportado.

## Consecuencias positivas

- La API conserva una única semántica para los filtros de customers.
- El CSV se genera correctamente ante caracteres especiales y resultados
  vacíos.
- El endpoint es idempotente y consistente con el listado existente.
- La responsabilidad del frontend se limita a enviar filtros e iniciar la
  descarga.

## Consecuencias negativas

- Se agrega una dependencia de producción al backend.
- La generación síncrona mantiene en memoria los resultados y el CSV durante
  la solicitud.
- La ruta estática debe conservarse antes de la ruta dinámica `/:id`.

## Notas de implementación

- Agregar `csv-stringify` como dependencia directa del backend.
- Extraer y reutilizar la construcción de filtros que hoy realiza el
  controlador de listado.
- Mantener el orden de filas devuelto por el repositorio existente.
- Configurar explícitamente las columnas `id`, `name`, `address` y `salary`.
- Generar siempre la cabecera, incluso cuando no haya customers.
- Calcular la fecha del nombre de archivo al atender la solicitud.
- Cubrir con Jest y Supertest la exportación completa, filtrada, vacía y con
  caracteres especiales; cubrir la descarga desde el backoffice con
  Playwright.
