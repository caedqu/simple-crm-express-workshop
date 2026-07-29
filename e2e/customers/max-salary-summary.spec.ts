import { test, expect } from '@playwright/test';
import { CustomersPage } from '../pages/CustomersPage';
import {
  clearCustomersViaApi,
  createCustomerViaApi,
  uniqueCustomer,
} from '../fixtures/test-data';

test.describe('Tarjeta salario máximo', () => {
  let customersPage: CustomersPage;

  test.beforeEach(async ({ page }) => {
    await clearCustomersViaApi();
    customersPage = new CustomersPage(page);
    await customersPage.goto();
  });

  test('S01: lista vacía muestra Sin datos', async () => {
    await expect(customersPage.tableBody).toContainText('No hay customers');
    await customersPage.expectMaxSalarySummary('Sin datos');
  });

  test('S02: muestra el salario máximo entre varios customers', async () => {
    await createCustomerViaApi(uniqueCustomer({ name: 'Low Salary', salary: 12000 }));
    await createCustomerViaApi(uniqueCustomer({ name: 'Mid Salary', salary: 45000 }));
    await createCustomerViaApi(uniqueCustomer({ name: 'High Salary', salary: 88000 }));
    await customersPage.goto();

    await expect(customersPage.rowByName('High Salary')).toBeVisible();
    await customersPage.expectMaxSalarySummary(88000);
  });

  test('S03: el máximo se recalcula al filtrar', async () => {
    await createCustomerViaApi(uniqueCustomer({ name: 'Filter Low', salary: 15000 }));
    await createCustomerViaApi(uniqueCustomer({ name: 'Filter Mid', salary: 40000 }));
    await createCustomerViaApi(uniqueCustomer({ name: 'Filter High', salary: 90000 }));
    await customersPage.goto();

    await customersPage.expectMaxSalarySummary(90000);

    await customersPage.applyFilters({ minSalary: 10000, maxSalary: 50000 });
    await expect(customersPage.rowByName('Filter Mid')).toBeVisible();
    await customersPage.expectCustomerNotInTable('Filter High');
    await customersPage.expectMaxSalarySummary(40000);

    await customersPage.clearSearchButton.click();
    await expect(customersPage.rowByName('Filter High')).toBeVisible();
    await customersPage.expectMaxSalarySummary(90000);
  });
});
