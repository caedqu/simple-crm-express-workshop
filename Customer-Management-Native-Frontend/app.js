(() => {
  'use strict';

  // Solo corre en el backoffice unificado (index.html).
  if (!document.getElementById('tblCustomerBody') || !document.getElementById('customerModal')) {
    return;
  }

  const state = {
    customers: [],
    selectedId: null,
    editingId: null,
  };

  const els = {
    feedback: document.getElementById('feedback'),
    tbody: document.getElementById('tblCustomerBody'),
    searchForm: document.getElementById('searchForm'),
    searchName: document.getElementById('searchName'),
    searchMinSalary: document.getElementById('searchMinSalary'),
    searchMaxSalary: document.getElementById('searchMaxSalary'),
    btnClearSearch: document.getElementById('btnClearSearch'),
    btnExportCsv: document.getElementById('btnExportCsv'),
    btnOpenCreate: document.getElementById('btnOpenCreate'),
    maxSalarySummary: document.getElementById('maxSalarySummary'),
    customerModal: document.getElementById('customerModal'),
    customerForm: document.getElementById('customerForm'),
    customerModalTitle: document.getElementById('customerModalTitle'),
    customerId: document.getElementById('customerId'),
    customerName: document.getElementById('customerName'),
    customerAddress: document.getElementById('customerAddress'),
    customerSalary: document.getElementById('customerSalary'),
    selectedCustomerLabel: document.getElementById('selectedCustomerLabel'),
    interactionForm: document.getElementById('interactionForm'),
    interactionFieldset: document.getElementById('interactionFieldset'),
    interactionDescription: document.getElementById('interactionDescription'),
    interactionDate: document.getElementById('interactionDate'),
    interactionsList: document.getElementById('interactionsList'),
  };

  const customerModal = bootstrap.Modal.getOrCreateInstance(els.customerModal);

  // --- API helpers ---

  async function api(path, options = {}) {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });

    let body = null;
    const text = await response.text();
    if (text) {
      try {
        body = JSON.parse(text);
      } catch {
        body = { message: text };
      }
    }

    if (!response.ok) {
      const message = (body && body.message) || `Error HTTP ${response.status}`;
      throw new Error(message);
    }

    return body;
  }

  function readActiveFilters() {
    return {
      name: els.searchName.value.trim(),
      minSalary: els.searchMinSalary.value.trim(),
      maxSalary: els.searchMaxSalary.value.trim(),
    };
  }

  function buildFilterQuery(filters = readActiveFilters()) {
    const params = new URLSearchParams();
    if (filters.name) params.set('name', filters.name);
    if (filters.minSalary) params.set('minSalary', filters.minSalary);
    if (filters.maxSalary) params.set('maxSalary', filters.maxSalary);
    const query = params.toString();
    return query ? `?${query}` : '';
  }

  const customersApi = {
    list: (filters) => api(`/customers${buildFilterQuery(filters)}`),
    create: (payload) => api('/customers', { method: 'POST', body: JSON.stringify(payload) }),
    update: (id, payload) => api(`/customers/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
    remove: (id) => api(`/customers/${id}`, { method: 'DELETE' }),
  };

  const interactionsApi = {
    list: (customerId) => api(`/customers/${customerId}/interactions`),
    create: (customerId, payload) =>
      api(`/customers/${customerId}/interactions`, {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
  };

  // --- UI helpers ---

  function showFeedback(message, type = 'success') {
    els.feedback.textContent = message;
    els.feedback.className = `crm-feedback alert alert-${type}`;
  }

  function clearFeedback() {
    els.feedback.textContent = '';
    els.feedback.className = 'crm-feedback alert d-none';
  }

  function setInteractionsBusy(isBusy) {
    els.interactionsList.setAttribute('aria-busy', isBusy ? 'true' : 'false');
  }

  function createInteractionStateItem(message, state) {
    const li = document.createElement('li');
    li.className = `list-group-item interaction-state interaction-state--${state} small`;
    if (state === 'empty' || state === 'loading') {
      li.classList.add('text-muted');
    } else if (state === 'error') {
      li.classList.add('text-danger');
    }
    li.textContent = message;
    return li;
  }

  function formatSalary(value) {
    const num = Number(value);
    if (Number.isNaN(num)) return String(value);
    return num.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  function getMaxSalary(customers) {
    let max = null;
    for (const customer of customers) {
      const salary = Number(customer.salary);
      if (Number.isNaN(salary)) continue;
      if (max === null || salary > max) {
        max = salary;
      }
    }
    return max;
  }

  function renderMaxSalarySummary() {
    const max = getMaxSalary(state.customers);
    if (max === null) {
      els.maxSalarySummary.textContent = 'Sin datos';
      els.maxSalarySummary.classList.add('text-muted');
      return;
    }
    els.maxSalarySummary.textContent = formatSalary(max);
    els.maxSalarySummary.classList.remove('text-muted');
  }

  function emptyRow(message, colspan) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = colspan;
    td.className = 'text-center text-muted py-4';
    td.textContent = message;
    tr.appendChild(td);
    return tr;
  }

  // --- Customers table ---

  function renderCustomers() {
    els.tbody.replaceChildren();
    renderMaxSalarySummary();

    if (!state.customers.length) {
      els.tbody.appendChild(emptyRow('No hay customers', 5));
      return;
    }

    for (const customer of state.customers) {
      const tr = document.createElement('tr');
      tr.className = 'customer-row';
      tr.dataset.id = String(customer.id);
      tr.setAttribute('data-testid', `customer-row-${customer.id}`);
      if (state.selectedId === customer.id) {
        tr.classList.add('table-active');
      }

      const cells = [customer.id, customer.name, customer.address, formatSalary(customer.salary)];
      for (const value of cells) {
        const td = document.createElement('td');
        td.textContent = String(value);
        tr.appendChild(td);
      }

      const actionsTd = document.createElement('td');
      actionsTd.className = 'text-end text-nowrap';

      const btnEdit = document.createElement('button');
      btnEdit.type = 'button';
      btnEdit.className = 'btn btn-sm btn-outline-primary me-1';
      btnEdit.textContent = 'Editar';
      btnEdit.dataset.action = 'edit';

      const btnDelete = document.createElement('button');
      btnDelete.type = 'button';
      btnDelete.className = 'btn btn-sm btn-outline-danger';
      btnDelete.textContent = 'Eliminar';
      btnDelete.dataset.action = 'delete';

      actionsTd.append(btnEdit, btnDelete);
      tr.appendChild(actionsTd);
      els.tbody.appendChild(tr);
    }
  }

  async function loadCustomers(filters = readActiveFilters()) {
    try {
      state.customers = await customersApi.list(filters);
      renderCustomers();

      if (state.selectedId && !state.customers.some((c) => c.id === state.selectedId)) {
        clearSelection();
      }
    } catch (error) {
      els.tbody.replaceChildren(emptyRow('Error al cargar customers', 5));
      showFeedback(error.message, 'danger');
    }
  }

  function exportCustomersCsv() {
    const link = document.createElement('a');
    link.href = `${API_BASE}/customers/export${buildFilterQuery()}`;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function openCreateModal() {
    state.editingId = null;
    els.customerModalTitle.textContent = 'Nuevo customer';
    els.customerForm.reset();
    els.customerId.value = '';
    clearFeedback();
  }

  function openEditModal(customer) {
    state.editingId = customer.id;
    els.customerModalTitle.textContent = `Editar customer #${customer.id}`;
    els.customerId.value = String(customer.id);
    els.customerName.value = customer.name;
    els.customerAddress.value = customer.address;
    els.customerSalary.value = String(customer.salary);
    clearFeedback();
    customerModal.show();
  }

  async function saveCustomer(event) {
    event.preventDefault();

    const payload = {
      name: els.customerName.value.trim(),
      address: els.customerAddress.value.trim(),
      salary: Number(els.customerSalary.value),
    };

    if (!payload.name || !payload.address || Number.isNaN(payload.salary)) {
      showFeedback('Completá name, address y salary válidos.', 'warning');
      return;
    }

    try {
      if (state.editingId == null) {
        await customersApi.create(payload);
        showFeedback('Customer creado correctamente.');
      } else {
        await customersApi.update(state.editingId, payload);
        showFeedback(`Customer #${state.editingId} actualizado.`);
      }
      customerModal.hide();
      await loadCustomers();
    } catch (error) {
      showFeedback(error.message, 'danger');
    }
  }

  async function deleteCustomer(customer) {
    const confirmed = window.confirm(
      `¿Eliminar customer #${customer.id} (${customer.name})?\nTambién se borrarán sus interactions.`
    );
    if (!confirmed) return;

    try {
      await customersApi.remove(customer.id);
      if (state.selectedId === customer.id) {
        clearSelection();
      }
      showFeedback(`Customer #${customer.id} eliminado.`);
      await loadCustomers();
    } catch (error) {
      showFeedback(error.message, 'danger');
    }
  }

  // --- Selection & interactions ---

  function clearSelection() {
    state.selectedId = null;
    els.selectedCustomerLabel.textContent = 'Seleccioná un customer en la tabla';
    els.interactionFieldset.disabled = true;
    els.interactionForm.reset();
    setInteractionsBusy(false);
    els.interactionsList.replaceChildren(
      createInteractionStateItem('Sin customer seleccionado', 'empty')
    );
    renderCustomers();
  }

  async function selectCustomer(customer) {
    state.selectedId = customer.id;
    els.selectedCustomerLabel.textContent = `#${customer.id} — ${customer.name}`;
    els.interactionFieldset.disabled = false;
    els.interactionDate.value = new Date().toISOString().slice(0, 10);
    renderCustomers();
    await loadInteractions(customer.id);
  }

  function renderInteractions(interactions) {
    els.interactionsList.replaceChildren();

    if (!interactions.length) {
      els.interactionsList.appendChild(
        createInteractionStateItem('Sin interactions todavía', 'empty')
      );
      return;
    }

    for (const item of interactions) {
      const li = document.createElement('li');
      li.className = 'list-group-item interaction-item';

      const date = document.createElement('div');
      date.className = 'interaction-item__meta small text-muted';
      date.textContent = item.interaction_date;

      const desc = document.createElement('div');
      desc.textContent = item.description;

      li.append(date, desc);
      els.interactionsList.appendChild(li);
    }
  }

  async function loadInteractions(customerId) {
    setInteractionsBusy(true);
    els.interactionsList.replaceChildren(
      createInteractionStateItem('Cargando interactions…', 'loading')
    );

    try {
      const interactions = await interactionsApi.list(customerId);
      renderInteractions(interactions);
    } catch (error) {
      els.interactionsList.replaceChildren(
        createInteractionStateItem(error.message, 'error')
      );
      showFeedback(error.message, 'danger');
    } finally {
      setInteractionsBusy(false);
    }
  }

  async function saveInteraction(event) {
    event.preventDefault();
    if (state.selectedId == null) return;

    const payload = {
      description: els.interactionDescription.value.trim(),
      interactionDate: els.interactionDate.value,
    };

    if (!payload.description || !payload.interactionDate) {
      showFeedback('Completá descripción y fecha de la interaction.', 'warning');
      return;
    }

    try {
      await interactionsApi.create(state.selectedId, payload);
      els.interactionDescription.value = '';
      els.interactionDate.value = new Date().toISOString().slice(0, 10);
      showFeedback('Interaction agregada.');
      await loadInteractions(state.selectedId);
    } catch (error) {
      showFeedback(error.message, 'danger');
    }
  }

  // --- Event wiring ---

  els.tbody.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    const row = event.target.closest('tr[data-id]');
    if (!row) return;

    const id = Number(row.dataset.id);
    const customer = state.customers.find((c) => c.id === id);
    if (!customer) return;

    if (button) {
      event.stopPropagation();
      if (button.dataset.action === 'edit') {
        openEditModal(customer);
      } else if (button.dataset.action === 'delete') {
        deleteCustomer(customer);
      }
      return;
    }

    selectCustomer(customer);
  });

  els.searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    loadCustomers();
  });

  els.btnClearSearch.addEventListener('click', () => {
    els.searchName.value = '';
    els.searchMinSalary.value = '';
    els.searchMaxSalary.value = '';
    loadCustomers();
  });

  els.btnExportCsv.addEventListener('click', exportCustomersCsv);
  els.btnOpenCreate.addEventListener('click', openCreateModal);
  els.customerForm.addEventListener('submit', saveCustomer);
  els.interactionForm.addEventListener('submit', saveInteraction);

  els.customerModal.addEventListener('hidden.bs.modal', () => {
    state.editingId = null;
    els.customerForm.reset();
  });

  // --- Boot ---

  loadCustomers();
})();
