import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';
import { CustomersPage } from '../pages/CustomersPage';
import {
  clearCustomersViaApi,
  createCustomerViaApi,
  uniqueCustomer,
} from '../fixtures/test-data';

test.describe('Exportar customers CSV', () => {
  let customersPage: CustomersPage;

  test.beforeEach(async ({ page }) => {
    await clearCustomersViaApi();
    customersPage = new CustomersPage(page);
    await customersPage.goto();
  });

  test('X01: descarga CSV con filtros activos name, minSalary y maxSalary', async ({ page }) => {
    const stamp = Date.now();
    const matching = uniqueCustomer({
      name: `Export Match ${stamp}`,
      address: 'Calle Filtrada 1',
      salary: 55000,
    });
    const outsideName = uniqueCustomer({
      name: `Other Name ${stamp}`,
      address: 'Calle Fuera Nombre',
      salary: 55000,
    });
    const outsideSalary = uniqueCustomer({
      name: `Export Match Low ${stamp}`,
      address: 'Calle Fuera Rango',
      salary: 20000,
    });

    const created = await createCustomerViaApi(matching);
    await createCustomerViaApi(outsideName);
    await createCustomerViaApi(outsideSalary);

    const filters = {
      name: 'Export Match',
      minSalary: 50000,
      maxSalary: 60000,
    };
    await customersPage.applyFilters(filters);
    await customersPage.expectCustomerInTable(matching);
    await customersPage.expectCustomerNotInTable(outsideName.name);
    await customersPage.expectCustomerNotInTable(outsideSalary.name);

    const downloadPromise = page.waitForEvent('download');
    await customersPage.exportCsv();
    const download = await downloadPromise;

    expect(download.suggestedFilename()).toMatch(/^customers-\d{4}-\d{2}-\d{2}\.csv$/);

    const exportUrl = new URL(download.url());
    expect(exportUrl.pathname).toBe('/customers/export');
    expect(exportUrl.searchParams.get('name')).toBe(filters.name);
    expect(exportUrl.searchParams.get('minSalary')).toBe(String(filters.minSalary));
    expect(exportUrl.searchParams.get('maxSalary')).toBe(String(filters.maxSalary));

    const downloadPath = await download.path();
    expect(downloadPath).toBeTruthy();
    const csv = await readFile(downloadPath!, 'utf8');

    const lines = csv.trimEnd().split(/\r?\n/);
    expect(lines[0]).toBe('id,name,address,salary');
    expect(lines).toHaveLength(2);
    expect(lines[1]).toContain(String(created.id));
    expect(lines[1]).toContain(matching.name);
    expect(lines[1]).toContain(matching.address);
    expect(lines[1]).toContain(String(matching.salary));
    expect(csv).not.toContain(outsideName.name);
    expect(csv).not.toContain(outsideSalary.address);
  });
});
