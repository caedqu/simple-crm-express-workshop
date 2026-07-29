---
id: TASK-4
title: Mostrar tarjeta de resumen con salario máximo de customers
status: Done
assignee:
  - Cursor
created_date: '2026-07-29 15:20'
updated_date: '2026-07-29 15:23'
labels:
  - frontend
  - customers
  - ui
dependencies: []
documentation:
  - Customer-Management-Native-Frontend/DESIGN.md
  - Customer-Management-Native-Frontend/css/design-tokens.css
  - Customer-Management-Native-Frontend/css/components.css
  - .cursor/rules/frontend-best-practices.mdc
  - .cursor/rules/frontend-design.mdc
modified_files:
  - Customer-Management-Native-Frontend/index.html
  - Customer-Management-Native-Frontend/css/components.css
  - Customer-Management-Native-Frontend/app.js
  - e2e/pages/CustomersPage.ts
  - e2e/customers/max-salary-summary.spec.ts
priority: medium
type: feature
ordinal: 8000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Permitir que el operador vea de un vistazo el salario máximo entre los customers actualmente listados en el backoffice unificado, sin convertir la vista en un dashboard multi-widget.

Restricciones confirmadas:
- reutilizar el patrón de tarjeta existente (`card shadow-sm` / card-panel);
- no crear tokens nuevos salvo necesidad justificada;
- no inventar estilos;
- mantener Bootstrap;
- preservar responsive y accesibilidad;
- cubrir el comportamiento con pruebas si hace falta.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 La sección Customers muestra una tarjeta de resumen con el salario máximo de los customers actualmente listados (respeta filtros activos).
- [x] #2 La tarjeta reutiliza el patrón visual card-panel existente (`card shadow-sm`) sin tokens nuevos ni estilos inventados.
- [x] #3 Con lista vacía se muestra un estado vacío claro y accesible; con datos, el valor usa el mismo formateo de salario que la tabla.
- [x] #4 Se conserva un solo h1, labels asociados, contraste/foco y layout responsive del shell canónico.
- [x] #5 Existen pruebas Playwright que cubren vacío, valor máximo y recálculo al filtrar.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. index.html: insertar tarjeta card shadow-sm entre toolbar y tabla con label "Salario máximo", valor #maxSalarySummary y data-testid="max-salary-summary"; aria-labelledby sin romper el único h1.
2. components.css: extender selector de customers-table-card para incluir customers-summary-card (mismos --bs-card-*).
3. app.js: getMaxSalary + renderMaxSalarySummary (formatSalary o "Sin datos"); invocar desde renderCustomers; cablear els.maxSalarySummary.
4. CustomersPage: locator del resumen + helper de expectativa.
5. e2e/customers/max-salary-summary.spec.ts: vacío, máximo con varios salaries, recálculo con filtros.
6. Validar con npm run test:e2e filtrado al nuevo spec.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Inicio 2026-07-29.
Enfoque: tarjeta Bootstrap card shadow-sm entre toolbar y tabla; máximo sobre state.customers (lista filtrada); actualizar vía renderCustomers; empty = "Sin datos" + text-muted; sin CSS/tokens nuevos (solo extender selector existente).
Estado: en progreso.

Implementación completada 2026-07-29. Máximo sobre state.customers filtrados; vacío="Sin datos". Sin tokens nuevos. Playwright S01–S03: 3 passed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Added a Bootstrap summary card above the Customers table that shows the maximum salary of the currently listed (filtered) customers.

## Changes
- `index.html`: reusable `card shadow-sm` summary between toolbar and table, with accessible label and `data-testid`s.
- `components.css`: extended existing card-panel token mapping to `.customers-summary-card` (no new tokens).
- `app.js`: `getMaxSalary` + `renderMaxSalarySummary` (reuses `formatSalary`; empty state "Sin datos" + `text-muted`), invoked from `renderCustomers` so load/filter/CRUD stay in sync.

## Tests
- New `e2e/customers/max-salary-summary.spec.ts` (S01–S03): empty, max value, filter recalculation.
- `CustomersPage` helpers for the summary card.
- `npm run test:e2e -- e2e/customers/max-salary-summary.spec.ts`: 3 passed.
<!-- SECTION:FINAL_SUMMARY:END -->
