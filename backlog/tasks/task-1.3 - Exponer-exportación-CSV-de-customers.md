---
id: TASK-1.3
title: Exponer exportación CSV de customers
status: Done
assignee: []
created_date: '2026-07-24 18:19'
updated_date: '2026-07-24 18:45'
labels:
  - customers
  - csv
  - export
  - backend
dependencies:
  - TASK-1.1
  - TASK-1.2
documentation:
  - docs/functional/exportacion-customers-csv.md
  - docs/understanding/exportacion-customers-csv-entendimiento.md
  - docs/architecture/adr/ADR-001-exportacion-customers-csv.md
  - .cursor/rules/exportacion-customers-csv.mdc
modified_files:
  - Customer-Management-ExpressJS-Backend/controllers/customerController.js
  - Customer-Management-ExpressJS-Backend/routes/customerRoutes.js
  - Customer-Management-ExpressJS-Backend/tests/customers.test.js
parent_task_id: TASK-1
priority: high
type: feature
ordinal: 3000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
## Objetivo
Exponer la exportación de customers como descarga HTTP sincrónica, reutilizando la semántica de filtros del listado y la serialización CSV.

## Alcance
Incluye:
- Endpoint de exportación de customers a CSV con los mismos query params del listado (name, minSalary, maxSalary).
- Reutilización de la normalización de filtros y de listCustomers.
- Cabeceras HTTP de CSV descargable con nombre customers-YYYY-MM-DD.csv.
- Registro de la ruta estática de exportación antes de la ruta dinámica por id.
- Tests de integración del endpoint.

Excluye:
- Cambios de UI/frontend.
- Exportaciones asíncronas o programadas.

## Testing (parte de esta tarea)
- Jest + Supertest: exportación completa, filtrada por nombre, filtrada por rango salarial, resultado vacío, caracteres especiales, Content-Type y Content-Disposition.
- Verificar que la suite existente del backend permanece en verde.

## Archivos o componentes probables
- Customer-Management-ExpressJS-Backend/routes/customer*
- Customer-Management-ExpressJS-Backend/controllers/customer*
- Customer-Management-ExpressJS-Backend/services/customer*
- Módulo de serialización CSV entregado por la subtarea de serialización
- Normalización de filtros entregada por la subtarea de filtros
- Customer-Management-ExpressJS-Backend/tests/customers*

## Dependencias
- TASK-1.1: aporta la normalización compartida de filtros.
- TASK-1.2: aporta la serialización CSV de customers.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Sin filtros, el CSV contiene todos los customers existentes
- [x] #2 Con filtro por nombre, solo contiene customers coincidentes
- [x] #3 Con rango salarial, solo contiene customers dentro del rango
- [x] #4 Sin coincidencias, el CSV contiene solo la cabecera
- [x] #5 La respuesta usa Content-Type correspondiente a CSV en UTF-8
- [x] #6 La respuesta indica descarga como attachment con filename customers-YYYY-MM-DD.csv
- [x] #7 La ruta de exportación no se confunde con el detalle por id
- [x] #8 No altera datos existentes y no depende del seed
- [x] #9 Tests Jest/Supertest cubren exportación completa, filtrada (nombre y rango), vacía, caracteres especiales y cabeceras HTTP
- [x] #10 Los tests existentes del backend siguen en verde
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Registrar GET /export antes de /:id.
2. Handler exportCsv: filtros, listCustomers, CSV, headers Content-Type y Content-Disposition (fecha local).
3. Tests Supertest: completa, nombre, rango, vacía, especiales, headers, no confusión con /:id.
4. npm test; marcar Done.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Inicio: 2026-07-24
Enfoque: GET /customers/export reutilizando buildCustomerFilters + listCustomers + customersToCsv; fecha local del servidor.
Estado: en progreso.

Finalización 2026-07-24: endpoint GET /customers/export operativo; fecha local; tests Supertest OK; npm test 25 passed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
## Summary
Exposed `GET /customers/export` (registered before `/:id`) that reuses `buildCustomerFilters` + `listCustomers` + `customersToCsv`, returning UTF-8 CSV with attachment filename using the server local date.

## Files
- Updated: Customer-Management-ExpressJS-Backend/controllers/customerController.js
- Updated: Customer-Management-ExpressJS-Backend/routes/customerRoutes.js
- Updated: Customer-Management-ExpressJS-Backend/tests/customers.test.js

## Tests
`npm test`: 25 passed — full export, name filter, salary range, empty header-only, special chars, Content-Type/Disposition, route not treated as id, no mutation.
<!-- SECTION:FINAL_SUMMARY:END -->
