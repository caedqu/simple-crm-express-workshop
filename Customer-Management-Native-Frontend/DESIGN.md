# DESIGN.md — Backoffice Customer Management

Guía breve y aplicable para mantener consistencia visual y de interacción.
**Referencia canónica: `index.html` + `app.js`.** Las páginas legacy
(`addCustomer`, `searchCustomer`, `updateCustomer`, `deleteCustomer`) deben
migrar a estos patrones o eliminarse.

> Stack real: **Bootstrap 5.3.5** (CDN). No mezclar con otros kits CSS.
> Idioma de UI: **español** (`<html lang="es">` siempre).

---

## 1. Colores

Usar variables/utilidades Bootstrap; **prohibido** el hex inline
(`style="background-color:#..."`).

| Uso | Clase |
|---|---|
| Navbar / marca | `bg-primary` + `data-bs-theme="dark"` |
| Acción primaria de página | `btn-primary` |
| Crear / Guardar | `btn-success` |
| Editar / secundaria | `btn-outline-primary` / `btn-outline-secondary` |
| Eliminar | `btn-outline-danger` (en tabla) / `btn-danger` (confirmación) |
| Feedback | `alert-success` · `alert-danger` · `alert-warning` |

- El color **comunica semántica**, no decora. Nada de encabezados con
  `bg-warning`/`bg-info`/`bg-black` como banner.
- No usar `text-white` sobre `bg-warning` (contraste insuficiente).

## 2. Tipografía

- Un solo `<h1>` por vista (`h1.h3`); subsecciones con `h2.h5`.
- Texto auxiliar: `.small` + `.text-muted`. Sin banners de color como títulos.
- Labels de formulario: **`form-label`** (layout vertical). Evitar
  `col-form-label`/layout horizontal salvo necesidad real.

## 3. Spacing

- Maquetar solo con utilidades: `py-3`, `g-3`, `gap-2`, `mb-2/mb-3`.
- **Prohibido** `<br>` / `<hr>` para separar bloques.
- Sin clases sobrantes ni utilidades sin efecto
  (p. ej. `align-items-lg-center` en un botón).

## 4. Controles (inputs)

- Densidad **compacta y uniforme**: `form-control-sm` en toolbars/paneles.
- `type` correcto: `search` para búsqueda, `number` (`min`, `step`) para montos,
  `date` para fechas.
- Añadir `autocomplete` cuando aplique (`name`, `street-address`).
- **El `<label>` debe describir el campo real.** No rotular Address como "Email"
  ni Salary como "Phone".
- Todo input asociado a un `<label>` (visible o `visually-hidden`).

## 5. Botones

- Siempre `type="button"` salvo el submit real del `<form>`.
- Tamaño `btn-sm` en toolbars y acciones de fila.
- **Sin `onclick` inline**: wire-up con `addEventListener` (ver `app.js`).
- IDs **únicos** por documento; no reutilizar (`btnAddCustomer`, `button-addon`).

## 6. Paneles

- Contenedores en `card shadow-sm` con `card-header`/`card-body`.
- Paneles laterales de apoyo: `sticky` con scroll propio
  (ver `#interactionsPanel`).

## 7. Tablas

- `table table-hover align-middle`, `thead.table-light`, `<th scope="col">`.
- Envolver siempre en `.table-responsive`.
- Incluir `<caption>` y `data-testid` en tabla, filas y celdas de acción.
- Columna de acciones alineada a la derecha (`text-end text-nowrap`).
- Poblar por JS; no dejar `<table>` vacías dependiendo de scripts ajenos.

## 8. Estados vacíos y deshabilitados

- **Cargando:** fila/ítem placeholder ("Cargando…").
- **Vacío:** mensaje claro ("No hay customers", "Sin interactions todavía").
- **Error:** mostrar en `#feedback` (`alert-danger`), nunca solo en consola.
- Deshabilitar **grupos** con `<fieldset disabled>` cuando no hay contexto
  (p. ej. sin customer seleccionado). Evitar `alert()` del navegador.

## 9. Responsive

- Mobile-first. Grid `col-12` → `col-lg-*` / `col-xl-*`.
- Toolbars con `d-flex flex-wrap gap-2`.
- Ocultar texto accesorio en pantallas chicas (`d-none d-md-inline`).
- Tablas siempre dentro de `.table-responsive`.

## 10. Accesibilidad

- `<html lang="es">`.
- Feedback con `role="status"` + `aria-live="polite"`.
- Secciones con `aria-labelledby` apuntando al heading.
- Labels ocultos con `.visually-hidden` cuando no hay espacio visual.
- Foco visible; respetar `@media (prefers-reduced-motion: reduce)`.
- Contraste AA en texto sobre color.
- Renderizar datos de API con `textContent`/`createElement` (nunca `innerHTML`
  sin escapar).

---

## Checklist de PR (frontend)

- [ ] Sin hex inline ni `<br>`/`<hr>` de layout.
- [ ] Color con semántica correcta; contraste AA.
- [ ] Un `<h1>`; labels correctos y asociados.
- [ ] `type="button"` + `addEventListener` (sin `onclick`).
- [ ] IDs únicos; `data-testid` en elementos interactivos/tabla.
- [ ] Estados carga/vacío/error cubiertos; feedback vía `#feedback`.
- [ ] Tabla en `.table-responsive` con `scope="col"` y `<caption>`.
- [ ] `lang="es"`, `aria-live`, foco visible, `prefers-reduced-motion`.
