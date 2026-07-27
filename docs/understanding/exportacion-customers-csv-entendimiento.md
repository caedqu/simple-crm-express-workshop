# Entendimiento — Exportación de customers a CSV

> Documento fuente: `docs/functional/exportacion-customers-csv.md`

La funcionalidad permite que un operador del backoffice descargue en formato CSV la lista de customers para trabajarla fuera del sistema. La exportación debe aplicar los mismos filtros opcionales utilizados en la consulta de la lista: nombre, salario mínimo y salario máximo.

El procesamiento es sincrónico: el frontend solicita la exportación, la API recupera los customers correspondientes, genera el CSV y el navegador descarga el archivo. La especificación exige una salida válida incluso cuando no hay coincidencias, en cuyo caso el archivo contiene únicamente la cabecera.

## Propósito

Permitir que un operador obtenga una copia de la lista de customers y pueda utilizarla en una hoja de cálculo u otra herramienta externa.

## Alcance

### Incluido

- Exportación de customers en formato CSV.
- Aplicación de filtros por nombre, salario mínimo y salario máximo.
- Descarga desde el backoffice.
- Cabecera con nombres de columnas.
- Nombre de archivo descriptivo con formato `customers-YYYY-MM-DD.csv`.
- Pruebas automatizadas.

### Excluido

- Exportaciones programadas.
- Procesamiento en segundo plano.
- Formato Excel XLSX.
- Envío del archivo por correo.
- Exportación de interactions.

## Actor

- **Operador del backoffice:** aplica filtros opcionales y solicita la descarga del CSV.

## Diagrama del flujo principal

```mermaid
flowchart TD
    A([Inicio]) --> B[Operador consulta la lista de customers]
    B --> C{¿Aplica filtros?}
    C -- Sí --> D[Define nombre y/o salario mínimo y/o salario máximo]
    C -- No --> E[Presiona «Exportar CSV»]
    D --> E
    E --> F[Frontend solicita la exportación a la API con los filtros]
    F --> G[API recupera los customers correspondientes]
    G --> H{¿Existen resultados?}
    H -- Sí --> I[Genera cabecera y filas de datos]
    H -- No --> J[Genera únicamente la cabecera]
    I --> K[Escapa valores con comas, comillas o saltos de línea]
    K --> L[Codifica el CSV en UTF-8]
    J --> L
    L --> M[Responde como CSV descargable con nombre customers-YYYY-MM-DD.csv]
    M --> N[Navegador descarga el archivo]
    N --> O([Fin])
```

La especificación no define recorridos de error ante fallas del frontend, de la API, de recuperación de datos o de descarga; por lo tanto, no se incorporan comportamientos de error al diagrama.

## Estados relevantes

La especificación no define estados persistentes ni transiciones de entidad. Durante una solicitud se distinguen estos resultados funcionales:

- **Exportación solicitada:** el operador presionó «Exportar CSV» y el frontend envía la solicitud a la API.
- **Exportación con resultados:** la consulta devuelve uno o más customers; el CSV contiene cabecera y filas de datos.
- **Exportación vacía:** ningún customer coincide; el CSV contiene solamente la cabecera.
- **Archivo descargado:** la API entrega la respuesta como archivo adjunto y el navegador inicia la descarga.

La funcionalidad no debe alterar los datos existentes.

## Flujos funcionales

### 1. Exportación completa

1. El operador consulta la lista sin aplicar filtros.
2. Presiona «Exportar CSV».
3. El frontend solicita la exportación a la API.
4. La API recupera todos los customers existentes.
5. La API genera el CSV con cabecera y una fila por customer.
6. El navegador descarga el archivo.

### 2. Exportación filtrada

1. El operador aplica uno o más filtros entre nombre, salario mínimo y salario máximo.
2. Presiona «Exportar CSV».
3. El frontend envía esos filtros a la API.
4. La API recupera solamente los customers correspondientes.
5. La API genera el CSV con los resultados filtrados.
6. El navegador descarga el archivo.

### 3. Exportación sin resultados

1. El operador solicita una exportación con filtros que no tienen coincidencias.
2. La API obtiene una lista vacía.
3. La API genera un CSV con la cabecera y sin filas de datos.
4. El navegador descarga el archivo.

### 4. Exportación de valores especiales

1. La consulta incluye un customer con comas, comillas o saltos de línea en alguno de sus valores.
2. La API escapa correctamente esos valores al generar el CSV.
3. El navegador descarga el archivo generado.

## Contenido del archivo

La primera fila contiene la cabecera. Las columnas deben conservar este orden:

1. `id`
2. `name`
3. `address`
4. `salary`

## Reglas y restricciones

- La exportación debe respetar los filtros recibidos.
- Sin filtros, debe incluir todos los customers existentes.
- El rango salarial debe limitar los resultados al rango indicado.
- Sin coincidencias, debe generarse un CSV con cabecera y sin filas.
- Los valores que contengan comas, comillas o saltos de línea deben escaparse.
- La codificación debe ser UTF-8.
- El archivo debe llamarse `customers-YYYY-MM-DD.csv`.
- La respuesta debe utilizar un `Content-Type` correspondiente a CSV.
- La respuesta debe indicar que el archivo se descarga como attachment.
- La funcionalidad no debe alterar datos existentes.
- La exportación no debe depender del seed.
- Las pruebas existentes deben continuar en verde.

## Seguridad y auditoría

La especificación identifica al operador del backoffice como actor, pero no define requisitos específicos de autenticación, autorización, permisos ni auditoría para la exportación.

## Criterios de aceptación trazados

1. Sin filtros, el archivo contiene todos los customers existentes.
2. Con filtro por nombre, contiene solamente los customers coincidentes.
3. Con rango salarial, contiene solamente los customers dentro del rango.
4. La respuesta utiliza un `Content-Type` correspondiente a CSV.
5. La respuesta indica descarga como attachment.
6. Los valores con comas o comillas se exportan correctamente.
7. Una lista vacía genera un archivo con la cabecera.
8. Los tests existentes continúan en verde.

## Ambigüedades e información faltante

Los siguientes puntos no están definidos en la especificación y no se asumen como requisitos:

- Semántica del filtro por nombre: coincidencia exacta o parcial, y sensibilidad a mayúsculas, minúsculas y acentos.
- Si los límites mínimo y máximo del rango salarial son inclusivos.
- Comportamiento ante filtros ausentes, vacíos, inválidos o ante un rango salarial incoherente.
- Delimitador, terminación de línea y convención de escape CSV concreta.
- Representación de valores nulos y formato numérico de `salary`.
- Orden de las filas exportadas.
- Valor exacto del `Content-Type`.
- Zona horaria utilizada para determinar la fecha del nombre del archivo.
- Manejo y presentación de errores de consulta, generación o descarga.
- Requisitos de autenticación, autorización, auditoría o límites de volumen.
- Alcance exacto de las pruebas automatizadas adicionales, más allá de los escenarios y criterios descritos.
