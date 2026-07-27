/**
 * Normalize customer list/export query params into repository filters.
 * Preserves existing list semantics: name when truthy; salary range only when both present.
 */
function buildCustomerFilters(query = {}) {
  const filters = {};

  if (query.name) {
    filters.name = query.name;
  }

  if (query.minSalary != null && query.maxSalary != null) {
    filters.minSalary = Number(query.minSalary);
    filters.maxSalary = Number(query.maxSalary);
  }

  return filters;
}

module.exports = { buildCustomerFilters };
