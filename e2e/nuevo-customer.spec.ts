import { test, expect } from '@playwright/test';
import { BackofficePage } from './pages/BackofficePage';

/**
 * Plan E2E — Nuevo Customer
 *
 * 1. Happy path: datos válidos → alert "Customer created." + fila en tabla
 * 2. Campos vacíos (HTML5 required): name / address / salary → form no envía
 * 3. Solo espacios en name/address (pasa HTML5, falla JS trim) → warning en alert
 * 4. Salario inválido (negativo, min=0) → HTML5 rangeUnderflow, form no envía
 */

test.describe('Nuevo Customer', () => {
  let backoffice: BackofficePage;

  test.beforeEach(async ({ page }) => {
    backoffice = new BackofficePage(page);
    await backoffice.goto();
  });

  test('crea un customer con datos válidos y lo muestra en la tabla', async () => {
    const unique = Date.now();
    const customer = {
      name: `E2E Customer ${unique}`,
      address: `Calle Test ${unique}`,
      salary: 55000,
    };

    await backoffice.createCustomer(customer);

    await backoffice.expectAlertText('Customer created.');
    await backoffice.expectCustomerInTable(customer.name, customer.address, customer.salary);
  });

  test('no envía el formulario si el nombre está vacío', async () => {
    await backoffice.fillCustomerForm({
      address: 'Av. Siempre Viva 742',
      salary: 40000,
    });
    await backoffice.submitCustomerForm();

    await backoffice.expectFieldInvalid(backoffice.nameInput);
    await expect(backoffice.alertMessage()).toHaveCount(0);
  });

  test('no envía el formulario si la dirección está vacía', async () => {
    await backoffice.fillCustomerForm({
      name: 'Sin Dirección',
      salary: 40000,
    });
    await backoffice.submitCustomerForm();

    await backoffice.expectFieldInvalid(backoffice.addressInput);
    await expect(backoffice.alertMessage()).toHaveCount(0);
  });

  test('no envía el formulario si el salario está vacío', async () => {
    await backoffice.fillCustomerForm({
      name: 'Sin Salario',
      address: 'Calle Falsa 123',
    });
    await backoffice.submitCustomerForm();

    await backoffice.expectFieldInvalid(backoffice.salaryInput);
    await expect(backoffice.alertMessage()).toHaveCount(0);
  });

  test('muestra warning si name y address son solo espacios', async () => {
    await backoffice.fillCustomerForm({
      name: '   ',
      address: '   ',
      salary: 30000,
    });
    await backoffice.submitCustomerForm();

    await backoffice.expectAlertText('Name, address and salary are required.');
  });

  test('no envía el formulario si el salario es negativo', async () => {
    await backoffice.fillCustomerForm({
      name: 'Salario Negativo',
      address: 'Calle Negativa 1',
      salary: -100,
    });
    await backoffice.submitCustomerForm();

    await backoffice.expectFieldInvalid(backoffice.salaryInput);
    await expect(backoffice.alertMessage()).toHaveCount(0);
  });
});
