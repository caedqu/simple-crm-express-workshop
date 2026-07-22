import { type Locator, type Page, expect } from '@playwright/test';
import type { CustomerPayload } from '../fixtures/test-data';

export class CustomerModalPage {
  readonly page: Page;
  readonly modal: Locator;
  readonly title: Locator;
  readonly form: Locator;
  readonly nameInput: Locator;
  readonly addressInput: Locator;
  readonly salaryInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.modal = page.getByTestId('customer-modal');
    this.title = page.getByTestId('customer-modal-title');
    this.form = page.getByTestId('customer-form');
    this.nameInput = page.getByTestId('customer-name');
    this.addressInput = page.getByTestId('customer-address');
    this.salaryInput = page.getByTestId('customer-salary');
    this.saveButton = page.getByTestId('btn-save-customer');
    this.cancelButton = page.getByTestId('customer-modal-cancel');
    this.closeButton = page.getByTestId('customer-modal-close');
  }

  async expectOpen(title = 'Nuevo customer') {
    await expect(this.modal).toBeVisible();
    await expect(this.title).toHaveText(title);
  }

  async expectClosed() {
    await expect(this.modal).toBeHidden();
  }

  async fill(customer: Partial<CustomerPayload> & { name?: string; address?: string; salary?: number | string }) {
    if (customer.name !== undefined) {
      await this.nameInput.fill(customer.name);
    }
    if (customer.address !== undefined) {
      await this.addressInput.fill(customer.address);
    }
    if (customer.salary !== undefined) {
      await this.salaryInput.fill(String(customer.salary));
    }
  }

  async submit() {
    await this.saveButton.click();
  }

  async cancel() {
    await this.cancelButton.click();
  }

  async close() {
    await this.closeButton.click();
  }

  async expectFieldInvalid(field: 'name' | 'address' | 'salary') {
    const input =
      field === 'name' ? this.nameInput : field === 'address' ? this.addressInput : this.salaryInput;
    await expect(input).toHaveJSProperty('validity.valid', false);
  }
}
