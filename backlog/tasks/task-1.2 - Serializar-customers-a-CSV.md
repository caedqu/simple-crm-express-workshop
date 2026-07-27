---
id: TASK-1.2
title: Serializar customers a CSV
status: Done
assignee: []
created_date: '2026-07-24 18:19'
updated_date: '2026-07-24 18:45'
labels:
  - customers
  - csv
  - export
  - backend
dependencies: []
documentation:
  - docs/functional/exportacion-customers-csv.md
  - docs/understanding/exportacion-customers-csv-entendimiento.md
  - docs/architecture/adr/ADR-001-exportacion-customers-csv.md
  - .cursor/rules/exportacion-customers-csv.mdc
modified_files:
  - Customer-Management-ExpressJS-Backend/utils/customersToCsv.js
  - Customer-Management-ExpressJS-Backend/tests/customersToCsv.test.js
  - Customer-Management-ExpressJS-Backend/package.json
  - Customer-Management-ExpressJS-Backend/package-lock.json
parent_task_id: TASK-1
priority: high
type: feature
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
## Objetivo
Disponibilizar la conversión de una lista de customers a CSV UTF-8 con cabecera y columnas ordenadas, lista para usarse desde el endpoint de exportación.

## Alcance
Incluye:
- Capacidad de serialización CSV de customers con columnas id, name, address, salary (en ese orden).
- Cabecera siempre presente, también sin filas.
- Escape correcto de comas, comillas y saltos de línea.
- Tests unitarios de la serialización.

Excluye:
- Endpoint HTTP.
- Filtros de consulta.
- Cambios de frontend.

## Testing (parte de esta tarea)
- Tests unitarios: lista vacía (solo cabecera), con datos, caracteres especiales.
- Verificar que la suite existente del backend permanece en verde.

## Archivos o componentes probables
- Customer-Management-ExpressJS-Backend/package.json (dependencia de serialización CSV según ADR-001)
- Utilidad/módulo de serialización CSV de customers (ubicación a definir en el backend)
- Customer-Management-ExpressJS-Backend/tests/ (tests unitarios de serialización)

## Dependencias
Ninguna. Puede ejecutarse en paralelo con la unificación de filtros.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Con lista vacía, el CSV tiene solo la cabecera con id, name, address y salary en ese orden
- [x] #2 Con customers, cada fila incluye id, name, address y salary en ese orden
- [x] #3 Valores con comas, comillas o saltos de línea quedan escapados de forma válida para CSV
- [x] #4 La salida está en UTF-8
- [x] #5 Tests automatizados cubren lista vacía, con datos y caracteres especiales
- [x] #6 Los tests existentes del backend siguen en verde
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. npm install csv-stringify.
2. Crear utils/customersToCsv.js (columnas id,name,address,salary; cabecera siempre).
3. Tests unitarios: vacía, con datos, caracteres especiales.
4. npm test; marcar Done.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Inicio: 2026-07-24
Enfoque: csv-stringify + utils/customersToCsv.js; sin endpoint HTTP.
Estado: en progreso.

Finalización 2026-07-24: customersToCsv con csv-stringify; cabecera siempre; escape OK; npm test 18 passed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
## Summary
Added `customersToCsv` using `csv-stringify` with fixed columns `id,name,address,salary`, always including a header (including empty lists) and proper escaping.

## Files
- Created: Customer-Management-ExpressJS-Backend/utils/customersToCsv.js
- Created: Customer-Management-ExpressJS-Backend/tests/customersToCsv.test.js
- Dependency: csv-stringify in package.json

## Tests
`npm test`: 18 passed (empty, with data, special chars, UTF-8).
<!-- SECTION:FINAL_SUMMARY:END -->
