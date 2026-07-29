---
version: alpha
name: Customer Management CRM
description: >-
  Contrato visual del backoffice unificado (vanilla HTML/JS + Bootstrap 5.3).
  Tokens derivados de la UI canónica en index.html/app.js. Sin Tailwind.
  Legacy add/search/update/deleteCustomer.html queda fuera del baseline canónico.
colors:
  primary: "#0d6efd"
  secondary: "#6c757d"
  tertiary: "#198754"
  success: "#198754"
  danger: "#dc3545"
  warning: "#ffc107"
  info: "#0dcaf0"
  neutral: "#6c757d"
  surface: "#f8f9fa"
  surface-raised: "#ffffff"
  surface-subtle: "#cfe2ff"
  on-primary: "#ffffff"
  on-success: "#ffffff"
  on-danger: "#ffffff"
  on-secondary: "#ffffff"
  on-info: "#000000"
  on-surface: "#212529"
  on-surface-muted: "#6c757d"
  table-header: "#f8f9fa"
typography:
  page-title:
    fontFamily: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif
    fontSize: 1.75rem
    fontWeight: 500
    lineHeight: 1.2
  section-title:
    fontFamily: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif
    fontSize: 1.25rem
    fontWeight: 500
    lineHeight: 1.2
  modal-title:
    fontFamily: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif
    fontSize: 1.25rem
    fontWeight: 500
    lineHeight: 1.2
  body:
    fontFamily: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.5
  navbar-brand:
    fontFamily: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Liberation Sans", Arial, sans-serif
    fontSize: 1.25rem
    fontWeight: 500
    lineHeight: 1.2
spacing:
  xs: 0.25rem
  sm: 0.5rem
  md: 1rem
  lg: 1.5rem
  xl: 2rem
  page-y: 1rem
  grid-gap: 1rem
  control-gap: 0.5rem
  field-stack: 1rem
  field-stack-tight: 0.5rem
  empty-y: 1.5rem
  sticky-offset: 1rem
rounded:
  sm: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  pill: 50rem
components:
  navbar:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.navbar-brand}"
    padding: 0.5rem
  page:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    padding: 1rem
  card-panel:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 0px
  feedback-success:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-success}"
    rounded: "{rounded.md}"
    padding: 1rem
  feedback-warning:
    backgroundColor: "{colors.warning}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 1rem
  feedback-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-danger}"
    rounded: "{rounded.md}"
    padding: 1rem
  feedback-info:
    backgroundColor: "{colors.info}"
    textColor: "{colors.on-info}"
    rounded: "{rounded.md}"
    padding: 1rem
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 0.375rem
    height: 31px
  button-success:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-success}"
    rounded: "{rounded.md}"
    padding: 0.375rem
    height: 31px
  button-secondary-outline:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.neutral}"
    rounded: "{rounded.md}"
    padding: 0.375rem
    height: 31px
  button-primary-outline:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: 0.375rem
    height: 31px
  button-danger-outline:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.danger}"
    rounded: "{rounded.md}"
    padding: 0.375rem
    height: 31px
  button-modal-success:
    backgroundColor: "{colors.success}"
    textColor: "{colors.on-success}"
    rounded: "{rounded.md}"
    padding: 0.375rem
    height: 38px
  button-modal-cancel:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.secondary}"
    rounded: "{rounded.md}"
    padding: 0.375rem
    height: 38px
  input-compact:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    height: 31px
    padding: 0.25rem
  input-comfortable:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: 38px
    padding: 0.375rem
  table-header:
    backgroundColor: "{colors.table-header}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-sm}"
  table-row-selected:
    backgroundColor: "{colors.surface-subtle}"
    textColor: "{colors.on-surface}"
  list-item-meta:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface-muted}"
    typography: "{typography.meta}"
    padding: 0.75rem
---

# DESIGN.md — Customer Management Native Frontend

Contrato visual compartido para personas, agentes de IA y herramientas
`@google/design.md`. Fuente canónica de UI: `index.html` + `app.js`
(backoffice unificado). Bootstrap 5.3 es el kit visual; no se usa Tailwind.

Leyenda de decisión en este documento:

- **Conservar** — ya es consistente en la UI canónica; no cambiar sin motivo.
- **Normalizar** — documentar/fijar el patrón existente para evitar deriva.
- **Mejora recomendada** — propuesta alineada al análisis aprobado; no implementada.
- **Pendiente de aprobación** — requiere OK explícito antes de aplicar en código.

## Overview

### Propósito

Definir el look & feel del CRM de gestión de customers e interactions como
backoffice denso, profesional y predecible. La UI debe priorizar escaneo de
tabla, filtros rápidos, selección de fila y panel contextual de interactions,
sin rediseñar la aplicación ni alterar endpoints o comportamiento funcional.

### Principios visuales

1. **Bootstrap primero** — maquetar con componentes y utilidades del kit.
2. **CSS propio mínimo** — solo tokens y excepciones que Bootstrap no cubre
   (p. ej. sticky del panel, highlight de fila, `prefers-reduced-motion`).
3. **Una composición de backoffice** — navbar + feedback + grid
   customers/interactions; no reinventar shell por pantalla.
4. **Jerarquía por semántica Bootstrap** — color y variante de botón comunican
   intención (crear, neutro, destructivo), no decoración.
5. **Accesibilidad mínima obligatoria** — un `h1` por vista, labels, foco
   visible, `aria-live` en feedback, tablas con `th scope="col"`, DOM seguro.
6. **Motion sobria** — respetar `prefers-reduced-motion`.

### Relación con Bootstrap

- **Conservar:** Bootstrap 5.3.x vía CDN (CSS + bundle JS).
- **Conservar:** utilidades (`bg-light`, `g-3`, `gap-2`, `btn-sm`,
  `form-control-sm`, `shadow-sm`, `table-hover`, etc.).
- **Normalizar:** los tokens de este archivo mapean a variables/clases
  Bootstrap existentes (`primary` → `bg-primary` / `btn-primary`, etc.).
- **No hacer:** introducir Tailwind u otro kit visual; no migrar a frameworks
  de UI (React/Vue) salvo petición explícita.
- **Fuera de baseline canónico:** páginas legacy
  (`addCustomer.html`, `searchCustomer.html`, `updateCustomer.html`,
  `deleteCustomer.html`) con navbar `#e3f2fd`, h1 de color por pantalla y
  `onclick` inline. No son referencia visual.

## Colors

Paleta = defaults semánticos de Bootstrap 5.3 usados en el backoffice.

| Token | Hex | Uso semántico |
|-------|-----|---------------|
| `primary` | `#0d6efd` | Navbar, énfasis, outline Editar, submit de interaction, export outline |
| `secondary` | `#6c757d` | Acciones neutras outline (Buscar, Limpiar, Cancelar), texto muted |
| `tertiary` / `success` | `#198754` | Crear customer, Guardar en modal |
| `danger` | `#dc3545` | Eliminar (outline en fila), alert error |
| `warning` | `#ffc107` | Feedback de validación; texto sobre warning = `on-surface` (no blanco) |
| `surface` | `#f8f9fa` | Fondo de página (`body.bg-light`), thead |
| `surface-raised` | `#ffffff` | Cards, modal, inputs |
| `surface-subtle` | `#cfe2ff` | Fila seleccionada (`--bs-primary-bg-subtle`) |
| `on-surface` | `#212529` | Texto principal |
| `on-surface-muted` | `#6c757d` | Metadatos, empty states, subtítulos |

**Conservar:** navbar `bg-primary` dark; página `bg-light`; selección con
`--bs-primary-bg-subtle`.

**Normalizar:** mapa primary / success / danger / secondary outline documentado
arriba.

**Contraste WCAG AA (texto normal ≥ 4.5:1):**

- `on-primary` / `on-success` / `on-danger` sobre sus fondos: ~4.5:1 (límite AA).
- `on-surface` sobre `surface` / `surface-raised`: pasa holgadamente.
- `on-surface-muted` sobre blanco: ~4.69:1; sobre `surface`: ~4.45:1 (usar con
  cuidado en tamaños pequeños).
- **No usar** texto blanco sobre `warning` (~1.63:1). Usar `on-surface`.
- `info` / `on-info`: reserva Bootstrap (`alert-info`); no usado hoy en el
  backoffice canónico. Texto oscuro sobre info por contraste.

**Mejora recomendada:** unificar idioma de labels (hoy mixto ES/EN) hacia
español coherente con el copy del backoffice.

**Pendiente de aprobación:** alinear “Guardar” modal (`success`) con “Agregar
interaction” (`primary`) bajo una sola regla de primario afirmativo.

No hay gradientes en la UI canónica; si se necesitaran, documentarlos en
Markdown o CSS propio (no como tokens de color de esta spec).

## Typography

Stack del sistema Bootstrap (sin fuentes custom).

| Token | Rol | Clase / patrón actual |
|-------|-----|------------------------|
| `page-title` | Título de vista (`h1.h3`) | Customers |
| `section-title` | Título de panel (`h2.h5`) | Interactions |
| `modal-title` | Título de modal (`fs-5`) | Nuevo / Editar customer |
| `body` | Texto e inputs cómodos | modal, list items |
| `body-sm` | Controles compactos | toolbar, panel form |
| `label` | Labels visibles | modal y interaction form |
| `meta` | `.small.text-muted` | subtítulo panel, fechas, empty |
| `navbar-brand` | Brand en navbar | Customer Management |

**Conservar:** un solo `h1` por vista; headings de sección como `h2`.

**Normalizar:** escala page → section → body/meta; no introducir tipografías
display ni stacks ajenos a Bootstrap.

## Layout

### Spacing

Escala derivada de utilidades Bootstrap usadas en `index.html`:

| Token | Valor | Uso actual |
|-------|-------|------------|
| `xs` | `0.25rem` | micro (equivalente spacer 1) |
| `sm` / `control-gap` | `0.5rem` | `gap-2` entre controles |
| `md` / `page-y` / `grid-gap` / `field-stack` | `1rem` | `py-3`, `g-3`, `mb-3` |
| `lg` / `empty-y` | `1.5rem` | empty/loading `py-4` |
| `xl` | `2rem` | aire mayor (reserva) |
| `sticky-offset` | `1rem` | `top` del panel interactions |

**Conservar:** `main.container-fluid.py-3`, `row.g-3`, toolbar `gap-2`.

### Estructura de página

**Conservar:**

1. Header / navbar full width.
2. `#feedback` alert al inicio de `main`.
3. Grid: customers `col-12 col-lg-7 col-xl-8` + interactions
   `col-12 col-lg-5 col-xl-4`.
4. Customers: toolbar (título + filtros + acciones) → card con tabla.
5. Interactions: card sticky con header, form y list-group.

**Normalizar:** sticky del panel
`top: 1rem; max-height: calc(100vh - 2rem); overflow-y: auto` como excepción
CSS documentada (no token de elevación).

### Responsive

**Conservar:** stack vertical bajo `lg` (tabla arriba, panel abajo); subtitle
navbar `d-none d-md-inline`; toolbar `flex-wrap`.

**Mejora recomendada:** documentar/evitar overflow horizontal de filtros en
mobile (`min-width` / `flex-grow` en inputs de búsqueda).

**Pendiente de aprobación:** desactivar o suavizar sticky en viewport estrecho.

## Elevation & Depth

**Conservar:** jerarquía por capas tonales + sombra ligera Bootstrap:

- Página: `surface` (`bg-light`).
- Contenido: cards `surface-raised` con `shadow-sm`.
- Separación interna: `card-header`, `border-bottom` del form, `list-group-flush`.
- Modal: elevación nativa Bootstrap.

No se usan sombras multi-capa ni glow. La profundidad no depende de degradados.

**Normalizar:** `shadow-sm` como única elevación de paneles/tablas.

## Shapes

Radios = defaults Bootstrap 5.3:

| Token | Valor | Uso |
|-------|-------|-----|
| `sm` | `0.25rem` | controles sm / radius-sm |
| `md` | `0.375rem` | botones, inputs, cards, modal (`--bs-border-radius`) |
| `lg` | `0.5rem` | reserva Bootstrap lg |
| `pill` | `50rem` | no usado en baseline; no introducir pills decorativas |

**Conservar:** bordes y radius del kit; no inventar radius custom.

**Normalizar:** cards y controles comparten `rounded.md` implícito de Bootstrap.

## Components

### Jerarquía de acciones

| Intención | Patrón actual | Decisión |
|-----------|---------------|----------|
| Crear / guardar customer | `btn-success` (+ `btn-sm` en toolbar) | Conservar |
| Agregar interaction | `btn-primary btn-sm w-100` | Conservar (ver pendiente de alineación con success) |
| Neutras (Buscar, Limpiar, Cancelar) | `btn-outline-secondary` | Conservar |
| Exportar CSV | `btn-outline-primary btn-sm` | Conservar |
| Editar fila | `btn-outline-primary btn-sm` | Conservar |
| Eliminar fila | `btn-outline-danger btn-sm` | Conservar |

Una acción afirmativa principal visible por zona (toolbar create; panel add;
modal save). No competir con múltiples `btn-success` + `btn-primary` sólidos
en el mismo bloque.

### Botones

**Conservar:**

- Compactos (`btn-sm`, altura ~31px) en toolbar, tabla y panel.
- Cómodos (default, altura ~38px) en footer del modal.
- `type="button"` / `type="submit"` explícitos; sin handlers inline en la UI
  canónica.

**Mejora recomendada:** estado loading en submits (`disabled` + spinner
Bootstrap) sin cambiar el contrato de API.

**Pendiente de aprobación:** reemplazar `window.confirm` de delete por modal
Bootstrap de confirmación destructiva.

### Formularios

**Conservar:**

- Modal customer: labels visibles + `form-control` comfortable; `required`;
  validación JS de name/address/salary.
- Panel interaction: `fieldset` disabled sin selección; `form-control-sm`;
  descripción + fecha.
- Filtros: labels `visually-hidden` + placeholders; `role="search"`.

**Normalizar:** dos densidades — compact (toolbar/panel) y comfortable (modal).

**Mejora recomendada:** errores de campo con `aria-invalid` además del alert
global.

### Paneles y tarjetas

**Conservar:**

- Card `shadow-sm` envolviendo tabla.
- Card `shadow-sm` `#interactionsPanel` sticky.
- Header panel `bg-white` + `h2` + subtítulo muted del customer seleccionado.
- Form en `card-body.border-bottom`; lista en `list-group-flush`.

### Tablas

**Conservar:**

- `table table-hover mb-0 align-middle`.
- `thead.table-light`; `th scope="col"`; acciones `text-end`.
- Caption orientativa de selección.
- Filas `.customer-row` clickeables; seleccionada `.table-active` +
  `--bs-primary-bg-subtle`.
- Acciones Editar/Eliminar con `stopPropagation` para no seleccionar al
  actionar.
- Empty/loading/error vía celda `text-center text-muted py-4` (error de carga
  también dispara feedback danger).

**Mejora recomendada:** soporte teclado / `aria-selected` en filas
seleccionables.

### Feedback y listas

**Conservar:** `#feedback` con `role="status"` y `aria-live="polite"`;
clases `alert alert-{success|warning|danger}`.

**Conservar:** items de interactions con fecha `small text-muted` + descripción;
empty/loading muted; error de lista `text-danger`.

### Estados

| Estado | Comportamiento canónico | Decisión |
|--------|-------------------------|----------|
| default | Controles Bootstrap; fieldset interactions disabled hasta selección | Conservar |
| hover | `table-hover`, botones outline Bootstrap | Conservar |
| focus | Anillo/focus Bootstrap; no anular | Conservar |
| disabled | `fieldset[disabled]` en interaction form | Conservar |
| loading | Copy “Cargando…” / “Cargando interactions…” en tabla o lista | Conservar; mejorar con loading en botones (recomendado) |
| empty | “No hay customers”, “Sin interactions…”, “Sin customer seleccionado” | Conservar |
| error | Alert danger + mensaje en tabla/lista | Conservar |
| success | Alert success tras create/update/delete/add interaction | Conservar |

### Tamaños de control (tokens de componente)

- Compact: `input-compact`, `button-primary` / `button-success` / outlines →
  altura `31px` (`*-sm`).
- Comfortable: `input-comfortable`, `button-modal-*` → altura `38px`.

## Do's and Don'ts

### Buenas prácticas (Do)

- Do usar Bootstrap como única base visual y mapear tokens a sus semánticas.
- Do mantener el shell canónico (navbar primary, `bg-light`, grid 7–8 / 5–4).
- Do preferir `textContent` / `createElement` para datos de API.
- Do conservar un `h1`, labels asociados, `th scope="col"` y feedback
  `aria-live="polite"`.
- Do validar en cliente antes de enviar (campos requeridos y números coherentes).
- Do respetar `prefers-reduced-motion`.
- Do documentar excepciones CSS (sticky, fila activa) sin duplicar el kit.
- Do distinguir en PRs: conservar vs normalizar vs mejora vs pendiente.

### Prácticas a evitar (Don't)

- Don't introducir Tailwind ni mezclar otro kit CSS/JS visual con Bootstrap.
- Don't reintroducir patrones legacy (`onclick` inline, `alert()` nativo,
  navbar `#e3f2fd`, h1 de color distinto por página) en la UI canónica.
- Don't usar `innerHTML` con datos de API sin escapar.
- Don't poner texto blanco sobre `warning`.
- Don't inventar radius, sombras multi-capa, pills decorativas o gradientes
  sin necesidad.
- Don't alterar endpoints ni comportamiento funcional “por estética”.
- Don't tratar páginas legacy como fuente de verdad visual.
- Don't implementar mejoras marcadas **Pendiente de aprobación** sin OK.

## Accessibility

**Conservar (baseline):**

- `lang` de documento en la vista canónica (`es`).
- Un `h1` por vista; headings de sección `h2`.
- Labels (visibles o `visually-hidden`) asociados a controles.
- Tabla con `scope="col"`; caption descriptiva.
- Feedback con `role="status"` + `aria-live="polite"`.
- Modal con `aria-labelledby` y `btn-close` con `aria-label`.
- Foco visible del kit; no remover outline. Anillo de foco Bootstrap
  (`--bs-focus-ring-color`, aprox. `#86b7fe`) no se modela como token YAML
  porque la spec de componentes no admite `borderColor` / `outline` normativos.
- `prefers-reduced-motion` desactiva transitions custom.

**Mejora recomendada:**

- Confirmación destructiva accesible (modal) en lugar de `window.confirm`.
- `aria-invalid` / mensajes por campo en validación.
- Navegación por teclado en filas seleccionables.

**Pendiente de aprobación:** alcance de i18n (ES completo vs bilingual labels).

## Validation Checklist

Usar antes de mergear cambios de UI en el frontend canónico:

- [ ] Solo Bootstrap + CSS propio mínimo; sin Tailwind ni otro kit.
- [ ] No se modificaron endpoints ni contratos funcionales por estilo.
- [ ] Navbar / layout grid / cards `shadow-sm` respetan el baseline.
- [ ] Jerarquía de botones coincide con la matriz de acciones.
- [ ] Densidad correcta: `*-sm` en toolbar/tabla/panel; default en modal.
- [ ] Empty / loading / error / success visibles y con copy coherente.
- [ ] Feedback usa alert + `aria-live`; sin `alert()` nativo en flujos canónicos.
- [ ] Labels, un `h1`, `th scope="col"`, foco visible.
- [ ] Contraste AA en pares texto/fondo usados (cuidado con warning y muted).
- [ ] `prefers-reduced-motion` sigue respetado.
- [ ] Tokens YAML referenciados (`{colors.*}`, `{typography.*}`, `{rounded.*}`)
      resuelven a tokens definidos.
- [ ] Mejoras “pendientes de aprobación” no se implementaron sin OK explícito.
- [ ] Páginas legacy no se usaron como referencia visual del cambio.

## Decision log (resumen)

| Tema | Estado |
|------|--------|
| Bootstrap 5.3 como kit | Conservar |
| Shell navbar primary + bg-light + grid | Conservar |
| Cards shadow-sm, tabla hover, panel sticky | Conservar |
| Modal CRUD customer | Conservar |
| Feedback alert aria-live | Conservar |
| Mapa semántico primary/success/danger/secondary | Normalizar |
| Dos densidades de control (sm vs default) | Normalizar |
| Tokens en CSS propio compartido | Mejora recomendada (aún no crear CSS) |
| Loading en botones | Mejora recomendada |
| Modal confirm delete | Pendiente de aprobación |
| Unificar success vs primary en submits afirmativos | Pendiente de aprobación |
| i18n labels ES | Pendiente de aprobación |
| Alinear visualmente páginas legacy | Pendiente de aprobación / fuera de baseline |
