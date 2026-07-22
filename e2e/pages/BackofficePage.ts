import { type Locator, type Page, expect } from '@playwright/test';

export type CustomerFormData = {
  name?: string;
  address?: string;
  salary?: string | number;
};

/**
 * Page Object del backoffice unificado (index.html).
 * Selectores alineados al DOM actual (#customer-name, #alert-area, etc.).
 */
export class BackofficePage {
  readonly page: Page;
  readonly form: Locator;
  readonly nameInput: Locator;
  readonly addressInput: Locator;
  readonly salaryInput: Locator;
  readonly saveButton: Locator;
  readonly resetButton: Locator;
  readonly alertArea: Locator;
  readonly customersTbody: Locator;

  constructor(page: Page) {
    this.page = page;
    this.form = page.locator('#form-customer');
    this.nameInput = page.locator('#customer-name');
    this.addressInput = page.locator('#customer-address');
    this.salaryInput = page.locator('#customer-salary');
    this.saveButton = page.locator('#btn-save-customer');
    this.resetButton = page.locator('#btn-reset-customer');
    this.alertArea = page.locator('#alert-area');
    this.customersTbody = page.locator('#customers-tbody');
  }

  async goto() {
    await this.page.goto('/index.html');
    await this.waitForCustomersTableReady();
  }

  async waitForCustomersTableReady() {
    await expect(this.customersTbody).not.toContainText('Loading…');
  }

  async fillCustomerForm({ name, address, salary }: CustomerFormData) {
    if (name !== undefined) {
      await this.nameInput.fill(name);
    }
    if (address !== undefined) {
      await this.addressInput.fill(address);
    }
    if (salary !== undefined) {
      await this.salaryInput.fill(String(salary));
    }
  }

  async submitCustomerForm() {
    await this.saveButton.click();
  }

  async createCustomer(data: Required<CustomerFormData>) {
    await this.fillCustomerForm(data);
    await this.submitCustomerForm();
  }

  alertMessage() {
    return this.alertArea.locator('[role="alert"]');
  }

  customerRowByName(name: string) {
    return this.customersTbody.locator('tr').filter({ hasText: name });
  }

  async expectAlertText(text: string | RegExp) {
    await expect(this.alertMessage()).toContainText(text);
  }

  async expectCustomerInTable(name: string, address: string, salary: string | number) {
    const row = this.customerRowByName(name);
    await expect(row).toBeVisible();
    await expect(row).toContainText(address);
    await expect(row).toContainText(String(salary));
  }

  async expectFieldInvalid(input: Locator) {
    await expect(input).toHaveJSProperty('validity.valid', false);
  }
}
