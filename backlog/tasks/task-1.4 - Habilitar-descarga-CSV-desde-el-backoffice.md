---
id: TASK-1.4
title: Habilitar descarga CSV desde el backoffice
status: Done
assignee:
  - Carlos
created_date: '2026-07-24 18:19'
updated_date: '2026-07-24 19:20'
labels:
  - customers
  - csv
  - export
  - frontend
dependencies:
  - TASK-1.3
documentation:
  - docs/functional/exportacion-customers-csv.md
  - docs/understanding/exportacion-customers-csv-entendimiento.md
  - docs/architecture/adr/ADR-001-exportacion-customers-csv.md
  - .cursor/rules/exportacion-customers-csv.mdc
modified_files:
  - Customer-Management-Native-Frontend/index.html
  - Customer-Management-Native-Frontend/app.js
  - e2e/pages/CustomersPage.ts
  - e2e/fixtures/test-data.ts
  - e2e/customers/export-customers.spec.ts
parent_task_id: TASK-1
priority: high
type: feature
ordinal: 4000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
## Objetivo
Permitir que el operador descargue el CSV desde el backoffice aplicando los filtros activos de la lista, dejando la generación del archivo en la API.

## Alcance
Incluye:
- Acción «Exportar CSV» en la vista de customers.
- Envío de filtros activos al endpoint de exportación.
- Descarga iniciada por el navegador (sin generar CSV en el cliente).
- Test e2e Playwright de la descarga.

Excluye:
- Cambios de lógica de serialización o filtros en backend (ya cubiertos por subtareas previas).
- Exportaciones programadas o por correo.

## Testing (parte de esta tarea)
- Playwright: descarga desde el backoffice con al menos un escenario con filtros activos; validar que se obtiene un CSV usable.
- Verificar que los tests existentes siguen en verde.

## Archivos o componentes probables
- Customer-Management-Native-Frontend/index.html
- Customer-Management-Native-Frontend/app.js
- e2e/customers/**

## Dependencias
- TASK-1.3: aporta el endpoint GET de exportación CSV consumido por el frontend.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Existe la acción Exportar CSV en la vista de customers
- [x] #2 Al exportar se envían los filtros activos (name, minSalary, maxSalary) al endpoint de exportación
- [x] #3 El navegador descarga el archivo; el CSV no se genera en el cliente
- [x] #4 Test Playwright cubre la descarga desde el backoffice con filtros activos y valida un CSV usable
- [x] #5 Los tests existentes siguen en verde
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1) Backlog: In Progress + plan/notas antes de código.
2) index.html: inputs minSalary/maxSalary + botón Exportar CSV (data-testid).
3) app.js: helper único de filtros (name, minSalary, maxSalary) con URLSearchParams; reusar en list y export; limpiar los tres; descarga vía <a> temporal a GET /customers/export (sin fetch/blob/CSV en cliente).
4) CustomersPage + export-customers.spec.ts: seed vía API, filtros activos, download event, CSV usable y query con los tres params.
5) Validar: npm run test:e2e + npm test backend; marcar Done con evidencia.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Inicio: 2026-07-24
Enfoque: filtros salariales en UI + export nativo del navegador reutilizando query del listado.
Decisiones: agregar inputs min/max salary; descarga con <a> a API_BASE/customers/export (sin generar CSV en cliente).
Estado: en progreso.

Finalización 2026-07-24: UI con min/max salary + Exportar CSV; helper buildFilterQuery compartido; descarga vía <a> a /customers/export.
Evidencia AC: #1 botón visible (data-testid btn-export-csv); #2 URL de download incluye name/minSalary/maxSalary; #3 sin fetch/blob/CSV en cliente; #4 X01 Playwright OK; #5 backend 25 passed + e2e 16 passed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
## Summary
Enabled CSV download from the backoffice with active list filters (`name`, `minSalary`, `maxSalary`). The UI builds a shared query for listing and export, and triggers a native browser download against `GET /customers/export` without generating CSV on the client.

## Files
- Updated: Customer-Management-Native-Frontend/index.html
- Updated: Customer-Management-Native-Frontend/app.js
- Updated: e2e/pages/CustomersPage.ts
- Updated: e2e/fixtures/test-data.ts
- Added: e2e/customers/export-customers.spec.ts

## Tests
- Backend `npm test`: 25 passed
- `npm run test:e2e`: 16 passed (incl. X01 export with name+salary filters and usable CSV)
<!-- SECTION:FINAL_SUMMARY:END -->
