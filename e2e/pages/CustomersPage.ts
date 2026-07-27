import { type Locator, type Page, expect } from '@playwright/test';
import { CustomerModalPage } from './CustomerModalPage';
import type { CustomerPayload } from '../fixtures/test-data';

export type CustomerFilters = {
  name?: string;
  minSalary?: number | string;
  maxSalary?: number | string;
};

export class CustomersPage {
  readonly page: Page;
  readonly feedback: Locator;
  readonly openCreateButton: Locator;
  readonly exportCsvButton: Locator;
  readonly searchButton: Locator;
  readonly clearSearchButton: Locator;
  readonly filterName: Locator;
  readonly filterMinSalary: Locator;
  readonly filterMaxSalary: Locator;
  readonly tableBody: Locator;
  readonly modal: CustomerModalPage;

  constructor(page: Page) {
    this.page = page;
    this.feedback = page.getByTestId('feedback');
    this.openCreateButton = page.getByTestId('btn-open-create');
    this.exportCsvButton = page.getByTestId('btn-export-csv');
    this.searchButton = page.getByTestId('btn-search');
    this.clearSearchButton = page.getByTestId('btn-clear-search');
    this.filterName = page.getByTestId('filter-name');
    this.filterMinSalary = page.getByTestId('filter-min-salary');
    this.filterMaxSalary = page.getByTestId('filter-max-salary');
    this.tableBody = page.getByTestId('customers-table-body');
    this.modal = new CustomerModalPage(page);
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.openCreateButton).toBeVisible();
    await expect(this.exportCsvButton).toBeVisible();
  }

  async openCreateModal() {
    await this.openCreateButton.click();
    await this.modal.expectOpen('Nuevo customer');
  }

  async applyFilters(filters: CustomerFilters) {
    if (filters.name !== undefined) {
      await this.filterName.fill(filters.name);
    }
    if (filters.minSalary !== undefined) {
      await this.filterMinSalary.fill(String(filters.minSalary));
    }
    if (filters.maxSalary !== undefined) {
      await this.filterMaxSalary.fill(String(filters.maxSalary));
    }
    await this.searchButton.click();
  }

  async exportCsv() {
    await this.exportCsvButton.click();
  }

  async expectFeedback(message: string | RegExp, variant?: 'success' | 'warning' | 'danger') {
    await expect(this.feedback).toBeVisible();
    await expect(this.feedback).toContainText(message);
    if (variant) {
      await expect(this.feedback).toHaveClass(new RegExp(`alert-${variant}`));
    }
  }

  async expectCustomerInTable(customer: Pick<CustomerPayload, 'name' | 'address'> & { salary?: number }) {
    const row = this.tableBody.locator('tr.customer-row', { hasText: customer.name });
    await expect(row).toBeVisible();
    await expect(row).toContainText(customer.address);
    if (customer.salary !== undefined) {
      // toLocaleString may add separators; assert numeric presence loosely
      const salaryText = await row.locator('td').nth(3).textContent();
      const normalized = (salaryText ?? '').replace(/[^\d.]/g, '');
      expect(Number(normalized)).toBeCloseTo(customer.salary, 2);
    }
  }

  async expectCustomerNotInTable(name: string) {
    await expect(this.tableBody.locator('tr.customer-row', { hasText: name })).toHaveCount(0);
  }

  rowByName(name: string) {
    return this.tableBody.locator('tr.customer-row', { hasText: name });
  }
}
