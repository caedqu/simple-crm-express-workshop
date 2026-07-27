---
id: TASK-1.1
title: Unificar normalización de filtros de customers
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
  - Customer-Management-ExpressJS-Backend/utils/buildCustomerFilters.js
  - Customer-Management-ExpressJS-Backend/controllers/customerController.js
  - Customer-Management-ExpressJS-Backend/tests/customers.test.js
parent_task_id: TASK-1
priority: high
type: feature
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
## Objetivo
Unificar la normalización de filtros de customers para que listado y exportación compartan la misma semántica de name, minSalary y maxSalary (ADR-001).

## Alcance
Incluye:
- Extraer/reutilizar la construcción de filtros del listado en un punto compartido.
- Mantener el comportamiento actual del listado.
- Tests que aseguren la semántica de filtros.

Excluye:
- Generación CSV.
- Nuevo endpoint de exportación.
- Cambios de frontend.

## Testing (parte de esta tarea)
- Tests del listado (existentes o ampliados) para nombre y rango salarial.
- Verificar que la suite existente del backend permanece en verde.

## Archivos o componentes probables
- Customer-Management-ExpressJS-Backend/controllers/customer*
- Customer-Management-ExpressJS-Backend/services/customer*
- Posible helper compartido de normalización de query params de customers
- Customer-Management-ExpressJS-Backend/tests/customers*

## Dependencias
Ninguna. Puede ejecutarse en paralelo con la serialización CSV. Entrega la normalización compartida que consumirá el endpoint de exportación.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 La normalización de filtros name, minSalary y maxSalary del listado queda reutilizable para listado y exportación
- [x] #2 El comportamiento del listado ante filtros no cambia respecto al actual
- [x] #3 Tests del listado (existentes o ampliados) verifican filtros por nombre y rango salarial
- [x] #4 Los tests existentes del backend siguen en verde
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Crear utils/buildCustomerFilters.js con la semántica actual del listado.
2. Usar el helper en customerController.list.
3. Ampliar tests/customers.test.js: nombre, rango salarial, ambos, sin filtros.
4. npm test; marcar Done si AC verificados.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Inicio: 2026-07-24
Enfoque: extraer normalización sin cambiar semántica (name truthy; rango solo si ambos params).
Estado: en progreso.

Finalización 2026-07-24: helper buildCustomerFilters reutilizable; semántica del listado sin cambios; tests de filtros agregados; npm test OK (14 passed).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
## Summary
Extracted shared customer filter normalization into `utils/buildCustomerFilters.js` and wired it into `list`, preserving existing semantics (truthy name; salary range only when both bounds are present).

## Files
- Created: Customer-Management-ExpressJS-Backend/utils/buildCustomerFilters.js
- Updated: Customer-Management-ExpressJS-Backend/controllers/customerController.js
- Updated: Customer-Management-ExpressJS-Backend/tests/customers.test.js

## Tests
`npm test` in backend: 14 passed (filter coverage for name, salary range, combined, single-bound ignored).
<!-- SECTION:FINAL_SUMMARY:END -->
