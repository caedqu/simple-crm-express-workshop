(function () {
  "use strict";

  const state = {
    selectedCustomerId: null,
    selectedCustomerName: null,
    editing: false,
  };

  const els = {
    alertArea: document.getElementById("alert-area"),
    formCustomer: document.getElementById("form-customer"),
    customerId: document.getElementById("customer-id"),
    customerName: document.getElementById("customer-name"),
    customerAddress: document.getElementById("customer-address"),
    customerSalary: document.getElementById("customer-salary"),
    btnSaveCustomer: document.getElementById("btn-save-customer"),
    btnResetCustomer: document.getElementById("btn-reset-customer"),
    btnRefreshCustomers: document.getElementById("btn-refresh-customers"),
    customersTbody: document.getElementById("customers-tbody"),
    selectedCustomerLabel: document.getElementById("selected-customer-label"),
    interactionsEmpty: document.getElementById("interactions-empty"),
    interactionsPanel: document.getElementById("interactions-panel"),
    interactionsTbody: document.getElementById("interactions-tbody"),
    formInteraction: document.getElementById("form-interaction"),
    interactionDate: document.getElementById("interaction-date"),
    interactionDescription: document.getElementById("interaction-description"),
    btnAddInteraction: document.getElementById("btn-add-interaction"),
  };

  function showAlert(message, type = "info") {
    els.alertArea.replaceChildren();
    const alert = document.createElement("div");
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.setAttribute("role", "alert");
    alert.textContent = message;

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn-close";
    closeBtn.setAttribute("data-bs-dismiss", "alert");
    closeBtn.setAttribute("aria-label", "Close");
    alert.appendChild(closeBtn);

    els.alertArea.appendChild(alert);
  }

  function clearAlert() {
    els.alertArea.replaceChildren();
  }

  function setBusy(button, busy) {
    if (!button) return;
    button.disabled = busy;
  }

  async function api(path, options = {}) {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options,
    });

    let data = null;
    const text = await response.text();
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { message: text };
      }
    }

    if (!response.ok) {
      const message = (data && data.message) || `Request failed (${response.status})`;
      const error = new Error(message);
      error.status = response.status;
      throw error;
    }

    return data;
  }

  function resetCustomerForm() {
    state.editing = false;
    els.formCustomer.reset();
    els.customerId.value = "";
    els.btnSaveCustomer.textContent = "Add Customer";
  }

  function fillCustomerForm(customer) {
    state.editing = true;
    els.customerId.value = customer.id;
    els.customerName.value = customer.name;
    els.customerAddress.value = customer.address;
    els.customerSalary.value = customer.salary;
    els.btnSaveCustomer.textContent = "Update Customer";
  }

  function renderEmptyRow(tbody, colspan, message) {
    tbody.replaceChildren();
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = colspan;
    td.className = "text-center text-muted py-3";
    td.textContent = message;
    tr.appendChild(td);
    tbody.appendChild(tr);
  }

  function createActionButton(label, className, onClick) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `btn btn-sm ${className}`;
    btn.textContent = label;
    btn.addEventListener("click", onClick);
    return btn;
  }

  function renderCustomers(customers) {
    els.customersTbody.replaceChildren();

    if (!customers.length) {
      renderEmptyRow(els.customersTbody, 5, "No customers yet.");
      return;
    }

    customers.forEach((customer) => {
      const tr = document.createElement("tr");
      if (state.selectedCustomerId === customer.id) {
        tr.classList.add("table-active");
      }

      const cells = [customer.id, customer.name, customer.address, customer.salary];
      cells.forEach((value) => {
        const td = document.createElement("td");
        td.textContent = value;
        tr.appendChild(td);
      });

      const actionsTd = document.createElement("td");
      const actions = document.createElement("div");
      actions.className = "d-flex flex-wrap gap-1";

      actions.appendChild(
        createActionButton("Select", "btn-outline-primary", () => selectCustomer(customer))
      );
      actions.appendChild(
        createActionButton("Edit", "btn-outline-secondary", () => {
          fillCustomerForm(customer);
          selectCustomer(customer);
        })
      );
      actions.appendChild(
        createActionButton("Delete", "btn-outline-danger", () => deleteCustomer(customer))
      );

      actionsTd.appendChild(actions);
      tr.appendChild(actionsTd);
      els.customersTbody.appendChild(tr);
    });
  }

  async function loadCustomers() {
    renderEmptyRow(els.customersTbody, 5, "Loading…");
    try {
      const customers = await api("/customers");
      renderCustomers(customers);
    } catch (error) {
      renderEmptyRow(els.customersTbody, 5, "Failed to load customers.");
      showAlert(error.message, "danger");
    }
  }

  function renderInteractions(interactions) {
    els.interactionsTbody.replaceChildren();

    if (!interactions.length) {
      renderEmptyRow(els.interactionsTbody, 3, "No interactions yet.");
      return;
    }

    interactions.forEach((interaction) => {
      const tr = document.createElement("tr");
      [interaction.id, interaction.interaction_date, interaction.description].forEach((value) => {
        const td = document.createElement("td");
        td.textContent = value ?? "";
        tr.appendChild(td);
      });
      els.interactionsTbody.appendChild(tr);
    });
  }

  async function loadInteractions(customerId) {
    renderEmptyRow(els.interactionsTbody, 3, "Loading…");
    try {
      const interactions = await api(`/customers/${customerId}/interactions`);
      renderInteractions(interactions);
    } catch (error) {
      renderEmptyRow(els.interactionsTbody, 3, "Failed to load interactions.");
      showAlert(error.message, "danger");
    }
  }

  function showInteractionsPanel(show) {
    els.interactionsEmpty.classList.toggle("d-none", show);
    els.interactionsPanel.classList.toggle("d-none", !show);
  }

  async function selectCustomer(customer) {
    state.selectedCustomerId = customer.id;
    state.selectedCustomerName = customer.name;
    els.selectedCustomerLabel.textContent = `#${customer.id} — ${customer.name}`;
    showInteractionsPanel(true);
    els.formInteraction.reset();
    if (!els.interactionDate.value) {
      els.interactionDate.valueAsDate = new Date();
    }
    await loadCustomers();
    await loadInteractions(customer.id);
  }

  function clearSelection() {
    state.selectedCustomerId = null;
    state.selectedCustomerName = null;
    els.selectedCustomerLabel.textContent = "Select a customer to view interactions";
    showInteractionsPanel(false);
    els.interactionsTbody.replaceChildren();
  }

  async function saveCustomer(event) {
    event.preventDefault();
    clearAlert();

    const payload = {
      name: els.customerName.value.trim(),
      address: els.customerAddress.value.trim(),
      salary: Number(els.customerSalary.value),
    };

    if (!payload.name || !payload.address || Number.isNaN(payload.salary)) {
      showAlert("Name, address and salary are required.", "warning");
      return;
    }

    const id = els.customerId.value;
    const isUpdate = Boolean(id);

    setBusy(els.btnSaveCustomer, true);
    try {
      const customer = isUpdate
        ? await api(`/customers/${id}`, { method: "PUT", body: JSON.stringify(payload) })
        : await api("/customers", { method: "POST", body: JSON.stringify(payload) });

      showAlert(isUpdate ? "Customer updated." : "Customer created.", "success");
      resetCustomerForm();
      await loadCustomers();

      if (state.selectedCustomerId === customer.id) {
        await selectCustomer(customer);
      }
    } catch (error) {
      showAlert(error.message, "danger");
    } finally {
      setBusy(els.btnSaveCustomer, false);
    }
  }

  async function deleteCustomer(customer) {
    const confirmed = window.confirm(
      `Delete customer #${customer.id} (${customer.name})? This also removes their interactions.`
    );
    if (!confirmed) return;

    clearAlert();
    try {
      await api(`/customers/${customer.id}`, { method: "DELETE" });
      showAlert("Customer deleted.", "success");

      if (state.editing && els.customerId.value === String(customer.id)) {
        resetCustomerForm();
      }
      if (state.selectedCustomerId === customer.id) {
        clearSelection();
      }
      await loadCustomers();
    } catch (error) {
      showAlert(error.message, "danger");
    }
  }

  async function saveInteraction(event) {
    event.preventDefault();
    clearAlert();

    if (!state.selectedCustomerId) {
      showAlert("Select a customer first.", "warning");
      return;
    }

    const payload = {
      description: els.interactionDescription.value.trim(),
      interactionDate: els.interactionDate.value,
    };

    if (!payload.description || !payload.interactionDate) {
      showAlert("Date and description are required.", "warning");
      return;
    }

    setBusy(els.btnAddInteraction, true);
    try {
      await api(`/customers/${state.selectedCustomerId}/interactions`, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      showAlert("Interaction added.", "success");
      els.formInteraction.reset();
      els.interactionDate.valueAsDate = new Date();
      await loadInteractions(state.selectedCustomerId);
    } catch (error) {
      showAlert(error.message, "danger");
    } finally {
      setBusy(els.btnAddInteraction, false);
    }
  }

  function bindEvents() {
    els.formCustomer.addEventListener("submit", saveCustomer);
    els.formInteraction.addEventListener("submit", saveInteraction);
    els.btnResetCustomer.addEventListener("click", () => {
      resetCustomerForm();
      clearAlert();
    });
    els.btnRefreshCustomers.addEventListener("click", () => {
      clearAlert();
      loadCustomers();
    });
  }

  bindEvents();
  resetCustomerForm();
  loadCustomers();
})();
