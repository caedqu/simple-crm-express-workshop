import { test, expect } from '@playwright/test';
import { CustomersPage } from '../pages/CustomersPage';
import { clearCustomersViaApi, uniqueCustomer } from '../fixtures/test-data';

test.describe('Nuevo customer', () => {
  let customersPage: CustomersPage;

  test.beforeEach(async ({ page }) => {
    await clearCustomersViaApi();
    customersPage = new CustomersPage(page);
    await customersPage.goto();
  });

  test.describe('Happy path', () => {
    test('C01: abre el modal de nuevo customer con campos vacíos', async () => {
      await customersPage.openCreateModal();

      await expect(customersPage.modal.nameInput).toHaveValue('');
      await expect(customersPage.modal.addressInput).toHaveValue('');
      await expect(customersPage.modal.salaryInput).toHaveValue('');
    });

    test('C02: crea un customer con datos válidos', async ({ page }) => {
      const customer = uniqueCustomer();

      await customersPage.openCreateModal();
      await customersPage.modal.fill(customer);

      const createResponse = page.waitForResponse(
        (res) => res.url().includes('/customers') && res.request().method() === 'POST'
      );
      await customersPage.modal.submit();
      const response = await createResponse;
      expect(response.status()).toBe(201);

      await customersPage.modal.expectClosed();
      await customersPage.expectFeedback('Customer creado correctamente.', 'success');
      await customersPage.expectCustomerInTable(customer);
    });

    test('C03: cancelar con datos parciales no crea customer', async ({ page }) => {
      const customer = uniqueCustomer({ name: 'No Debe Guardarse Cancel' });

      await customersPage.openCreateModal();
      await customersPage.modal.fill({ name: customer.name, address: customer.address });

      let postCount = 0;
      await page.route('**/customers', async (route) => {
        if (route.request().method() === 'POST') {
          postCount += 1;
        }
        await route.continue();
      });

      await customersPage.modal.cancel();
      await customersPage.modal.expectClosed();
      expect(postCount).toBe(0);
      await customersPage.expectCustomerNotInTable(customer.name);
    });

    test('C04: cerrar con btn-close no crea customer', async ({ page }) => {
      const customer = uniqueCustomer({ name: 'No Debe Guardarse Close' });

      await customersPage.openCreateModal();
      await customersPage.modal.fill({ name: customer.name });

      let postCount = 0;
      await page.route('**/customers', async (route) => {
        if (route.request().method() === 'POST') {
          postCount += 1;
        }
        await route.continue();
      });

      await customersPage.modal.close();
      await customersPage.modal.expectClosed();
      expect(postCount).toBe(0);
      await customersPage.expectCustomerNotInTable(customer.name);
    });
  });

  test.describe('Validaciones HTML5', () => {
    test('V01: name vacío bloquea el submit', async ({ page }) => {
      await customersPage.openCreateModal();
      await customersPage.modal.fill({
        address: 'Calle 1',
        salary: 1000,
      });

      let postCount = 0;
      await page.route('**/customers', async (route) => {
        if (route.request().method() === 'POST') postCount += 1;
        await route.continue();
      });

      await customersPage.modal.submit();
      await customersPage.modal.expectFieldInvalid('name');
      await customersPage.modal.expectOpen();
      expect(postCount).toBe(0);
    });

    test('V02: address vacío bloquea el submit', async ({ page }) => {
      await customersPage.openCreateModal();
      await customersPage.modal.fill({
        name: 'Ana',
        salary: 1000,
      });

      let postCount = 0;
      await page.route('**/customers', async (route) => {
        if (route.request().method() === 'POST') postCount += 1;
        await route.continue();
      });

      await customersPage.modal.submit();
      await customersPage.modal.expectFieldInvalid('address');
      await customersPage.modal.expectOpen();
      expect(postCount).toBe(0);
    });

    test('V03: salary vacío bloquea el submit', async ({ page }) => {
      await customersPage.openCreateModal();
      await customersPage.modal.fill({
        name: 'Ana',
        address: 'Calle 1',
      });

      let postCount = 0;
      await page.route('**/customers', async (route) => {
        if (route.request().method() === 'POST') postCount += 1;
        await route.continue();
      });

      await customersPage.modal.submit();
      await customersPage.modal.expectFieldInvalid('salary');
      await customersPage.modal.expectOpen();
      expect(postCount).toBe(0);
    });

    test('V04: salary negativo bloquea el submit', async ({ page }) => {
      await customersPage.openCreateModal();
      await customersPage.modal.fill({
        name: 'Ana',
        address: 'Calle 1',
        salary: -1,
      });

      let postCount = 0;
      await page.route('**/customers', async (route) => {
        if (route.request().method() === 'POST') postCount += 1;
        await route.continue();
      });

      await customersPage.modal.submit();
      await customersPage.modal.expectFieldInvalid('salary');
      await customersPage.modal.expectOpen();
      expect(postCount).toBe(0);
    });

    test('V05: todos vacíos no dispara POST', async ({ page }) => {
      await customersPage.openCreateModal();

      let postCount = 0;
      await page.route('**/customers', async (route) => {
        if (route.request().method() === 'POST') postCount += 1;
        await route.continue();
      });

      await customersPage.modal.submit();
      await customersPage.modal.expectOpen();
      expect(postCount).toBe(0);
    });
  });

  test.describe('Validaciones JS', () => {
    test('J01: name solo espacios muestra warning', async ({ page }) => {
      await customersPage.openCreateModal();
      await customersPage.modal.fill({
        name: '   ',
        address: 'Calle 1',
        salary: 1000,
      });

      let postCount = 0;
      await page.route('**/customers', async (route) => {
        if (route.request().method() === 'POST') postCount += 1;
        await route.continue();
      });

      await customersPage.modal.submit();
      await customersPage.expectFeedback('Completá name, address y salary válidos.', 'warning');
      await customersPage.modal.expectOpen();
      expect(postCount).toBe(0);
    });

    test('J02: address solo espacios muestra warning', async ({ page }) => {
      await customersPage.openCreateModal();
      await customersPage.modal.fill({
        name: 'Ana',
        address: '   ',
        salary: 1000,
      });

      let postCount = 0;
      await page.route('**/customers', async (route) => {
        if (route.request().method() === 'POST') postCount += 1;
        await route.continue();
      });

      await customersPage.modal.submit();
      await customersPage.expectFeedback('Completá name, address y salary válidos.', 'warning');
      await customersPage.modal.expectOpen();
      expect(postCount).toBe(0);
    });
  });

  test.describe('Edges', () => {
    test('E01: salary 0 es válido', async ({ page }) => {
      const customer = uniqueCustomer({ salary: 0 });

      await customersPage.openCreateModal();
      await customersPage.modal.fill(customer);

      const createResponse = page.waitForResponse(
        (res) => res.url().includes('/customers') && res.request().method() === 'POST'
      );
      await customersPage.modal.submit();
      expect((await createResponse).status()).toBe(201);

      await customersPage.modal.expectClosed();
      await customersPage.expectFeedback('Customer creado correctamente.', 'success');
      await customersPage.expectCustomerInTable(customer);
    });

    test('E02: salary decimal se guarda correctamente', async ({ page }) => {
      const customer = uniqueCustomer({ salary: 1234.56 });

      await customersPage.openCreateModal();
      await customersPage.modal.fill(customer);

      const createResponse = page.waitForResponse(
        (res) => res.url().includes('/customers') && res.request().method() === 'POST'
      );
      await customersPage.modal.submit();
      expect((await createResponse).status()).toBe(201);

      await customersPage.expectCustomerInTable(customer);
    });

    test('E03: name unicode / caracteres especiales', async ({ page }) => {
      const customer = uniqueCustomer({
        name: `E2E Niño & Co. — José ${Date.now()}`,
        address: 'Av. Córdoba 123º',
      });

      await customersPage.openCreateModal();
      await customersPage.modal.fill(customer);

      const createResponse = page.waitForResponse(
        (res) => res.url().includes('/customers') && res.request().method() === 'POST'
      );
      await customersPage.modal.submit();
      expect((await createResponse).status()).toBe(201);

      await customersPage.expectCustomerInTable(customer);
    });

    test('E04: error de API muestra feedback danger', async ({ page }) => {
      await customersPage.openCreateModal();
      await customersPage.modal.fill(uniqueCustomer());

      await page.route('**/customers', async (route) => {
        if (route.request().method() === 'POST') {
          await route.fulfill({
            status: 500,
            contentType: 'application/json',
            body: JSON.stringify({ message: 'Error simulado E2E' }),
          });
          return;
        }
        await route.continue();
      });

      await customersPage.modal.submit();
      await customersPage.expectFeedback('Error simulado E2E', 'danger');
      await customersPage.modal.expectOpen();
    });
  });
});
