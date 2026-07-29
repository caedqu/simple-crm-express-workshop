---
id: TASK-2
title: Aplicar sistema visual CSS a la sección Customers
status: Done
assignee:
  - AI Agent
created_date: '2026-07-29 14:19'
updated_date: '2026-07-29 14:23'
labels: []
dependencies: []
documentation:
  - Customer-Management-Native-Frontend/DESIGN.md
  - .cursor/rules/frontend-best-practices.mdc
modified_files:
  - Customer-Management-Native-Frontend/index.html
  - Customer-Management-Native-Frontend/css/design-tokens.css
  - Customer-Management-Native-Frontend/css/components.css
  - Customer-Management-Native-Frontend/css/app.css
priority: medium
type: enhancement
ordinal: 5000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Introducir la estructura CSS aprobada (tokens, componentes y ajustes de página) sobre Bootstrap 5.3 y aplicarla inicialmente solo a la sección Customers del backoffice canónico. Mantener intactos JavaScript, endpoints, comportamiento, panel de interactions y páginas legacy.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Existen design-tokens.css, components.css y app.css con responsabilidades separadas según DESIGN.md.
- [x] #2 index.html carga los tres CSS después de Bootstrap.
- [x] #3 Solo la sección Customers adopta reglas visuales propias en esta etapa; interactions y páginas legacy conservan su implementación actual.
- [x] #4 Las clases y utilidades Bootstrap existentes se reutilizan sin introducir Tailwind ni utilidades propias redundantes.
- [x] #5 La selección de filas y todos los estados renderizados por app.js mantienen su apariencia y comportamiento sin modificar JavaScript ni endpoints.
- [x] #6 El CSS inline ya migrado para la sección Customers se elimina de index.html; el CSS inline fuera del piloto permanece sin duplicación.
- [x] #7 Las validaciones estáticas y funcionales disponibles finalizan correctamente.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Crear `Customer-Management-Native-Frontend/css/design-tokens.css` con todos los tokens aprobados, sin sobrescribir globalmente variables Bootstrap durante el piloto.
2. Crear `components.css` con reglas reutilizables acotadas por `.customers-section` para toolbar/filtros, botones, tarjeta, formulario de búsqueda, tabla y estados ya emitidos por `app.js`.
3. Crear `app.css` con el ajuste específico de fila seleccionable/activa de Customers.
4. En `index.html`, cargar los CSS tras Bootstrap, agregar `.customers-section` al section canónico y retirar del `<style>` solo las reglas de `.customer-row`; conservar inline el sticky de interactions y reduced-motion, que quedan fuera del piloto.
5. Verificar que `app.js`, endpoints, panel interactions y HTML legacy no cambien; ejecutar validaciones disponibles y revisar lints.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Inicio: 2026-07-29.
Enfoque: piloto limitado a la sección Customers, representativa por incluir toolbar, filtros, acciones, tarjeta, tabla y estados.
Decisiones iniciales: los tokens se declaran globalmente pero no se mapean aún a `--bs-*`, para evitar afectar secciones fuera del piloto; las reglas de componentes se scopean bajo `.customers-section`; sticky/reduced-motion permanecen inline mientras estén fuera de esta etapa.
Estado: en progreso.

Implementación completada el 2026-07-29. Se crearon 55 tokens `--crm-*`. Para preservar el alcance piloto no se remapearon variables Bootstrap globales; `components.css` queda acotado por `.customers-section`. Se migraron únicamente cursor/highlight de filas; sticky de interactions y reduced-motion permanecen inline fuera de esta etapa.

Validación: ReadLints sin errores; `git diff --check` correcto; script estático confirmó links, archivos, tokens definidos y ausencia de cambios en app.js/config.js/backend; Playwright ejecutó 16/16 tests correctamente en Chromium. La primera ejecución no pudo iniciar por sandbox y la segunda detectó Chromium ausente; tras instalar el browser requerido, la suite pasó completa.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
## Resumen

Se introdujo la base del sistema visual aprobado en tres capas CSS y se aplicó exclusivamente a la sección Customers. Los tokens cubren colores semánticos, tipografía, spacing, radios, bordes, sombra, alturas de controles y ancho máximo. Los componentes del piloto reutilizan Bootstrap para filtros, acciones, tarjeta, tabla y estados; `app.css` contiene el cursor y highlight específicos de las filas.

`index.html` carga las tres hojas tras Bootstrap y conserva intactos el panel de interactions, su sticky inline y el reduced-motion existente. No se modificaron JavaScript, endpoints ni páginas legacy.

## Validación

- Lints: sin errores.
- `git diff --check`: correcto.
- Checks estáticos de alcance/tokens: correctos (55 tokens definidos, todos los usados resueltos).
- Playwright: 16/16 tests pasaron en Chromium.

## Riesgo / siguiente etapa

Los tokens no sobrescriben todavía variables Bootstrap globales para evitar afectar zonas fuera del piloto. La adopción por interactions, modal y feedback queda para una etapa posterior aprobada por separado.
<!-- SECTION:FINAL_SUMMARY:END -->
