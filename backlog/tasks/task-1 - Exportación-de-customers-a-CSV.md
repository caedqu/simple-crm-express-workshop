---
id: TASK-1
title: Exportación de customers a CSV
status: Done
assignee: []
created_date: '2026-07-24 18:19'
updated_date: '2026-07-24 19:20'
labels:
  - customers
  - csv
  - export
dependencies: []
documentation:
  - docs/functional/exportacion-customers-csv.md
  - docs/understanding/exportacion-customers-csv-entendimiento.md
  - docs/architecture/adr/ADR-001-exportacion-customers-csv.md
  - .cursor/rules/exportacion-customers-csv.mdc
modified_files:
  - Customer-Management-ExpressJS-Backend/utils/buildCustomerFilters.js
  - Customer-Management-ExpressJS-Backend/utils/customersToCsv.js
  - Customer-Management-ExpressJS-Backend/controllers/customerController.js
  - Customer-Management-ExpressJS-Backend/routes/customerRoutes.js
  - Customer-Management-ExpressJS-Backend/tests/customers.test.js
  - Customer-Management-ExpressJS-Backend/tests/customersToCsv.test.js
  - Customer-Management-ExpressJS-Backend/package.json
  - Customer-Management-ExpressJS-Backend/package-lock.json
priority: high
type: feature
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
## Objetivo
Permitir que un operador del backoffice descargue la lista de customers en CSV, aplicando los mismos filtros opcionales del listado (nombre, salario mínimo y salario máximo).

## Alcance
Incluye la serialización CSV, la unificación de filtros, el endpoint de exportación y la descarga desde el backoffice, con pruebas en cada subtarea.

Excluye: exportaciones programadas, procesamiento en segundo plano, XLSX, envío por correo y exportación de interactions.

## Subtareas
- TASK-1.1 — Unificar normalización de filtros de customers (paralela)
- TASK-1.2 — Serializar customers a CSV (paralela)
- TASK-1.3 — Exponer exportación CSV de customers (deps: TASK-1.1, TASK-1.2)
- TASK-1.4 — Habilitar descarga CSV desde el backoffice (deps: TASK-1.3)

## Notas
Respetar ADR-001. No implementar esta tarea padre directamente: ejecutar las subtareas según dependencias.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 El operador puede exportar customers a CSV desde el backoffice respetando los filtros activos
- [x] #2 Sin resultados, el CSV contiene solo la cabecera
- [x] #3 Valores con comas, comillas o saltos de línea se exportan correctamente
- [x] #4 La respuesta se descarga como attachment con nombre customers-YYYY-MM-DD.csv
- [x] #5 Todas las subtareas están completas y los tests relevantes en verde
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Alcance: TASK-1.1 + 1.2 + 1.3 (backend). TASK-1.4 fuera de alcance. Padre permanece In Progress.

Fecha filename: zona horaria local del servidor.

0) Backlog: In Progress + plan/notas antes de código.
1) TASK-1.1: Extraer buildCustomerFilters.js; reusar en list; tests de filtros name/rango.
2) TASK-1.2: Instalar csv-stringify; customersToCsv.js; tests unitarios (vacía, datos, especiales).
3) TASK-1.3: GET /customers/export antes de /:id; headers CSV+attachment; tests Supertest.
4) Cerrar 1.1–1.3 Done; padre In Progress con 1.4 pendiente.

Validación: npm test en Customer-Management-ExpressJS-Backend tras cada subtarea.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Inicio: 2026-07-24
Enfoque: backend only (1.1, 1.2, 1.3); no frontend / TASK-1.4.
Decisiones: fecha del CSV con zona horaria local del servidor; helper utils/buildCustomerFilters.js; serialización con csv-stringify en utils/customersToCsv.js.
Estado: en progreso.

Backend 2026-07-24: TASK-1.1, 1.2 y 1.3 Done. Endpoint GET /customers/export listo. TASK-1.4 (frontend) pendiente. AC padre #1 y #5 no cerrados. Suite backend: npm test → 25 passed. Padre permanece In Progress.

TASK-1.4 Done (2026-07-24): descarga CSV desde backoffice con filtros activos; e2e X01 + suite completa en verde. Todas las subtareas 1.1–1.4 completas.
<!-- SECTION:NOTES:END -->
