import { test, expect } from '@playwright/test';
import { CustomersPage } from '../pages/CustomersPage';
import { clearCustomersViaApi, createCustomerViaApi, uniqueCustomer } from '../fixtures/test-data';

test.describe('Panel de interactions', () => {
  let customersPage: CustomersPage;

  test.beforeEach(async ({ page }) => {
    await clearCustomersViaApi();
    customersPage = new CustomersPage(page);
  });

  test('disabled: formulario deshabilitado sin customer seleccionado', async () => {
    await customersPage.goto();

    await expect(customersPage.interactionFieldset).toHaveAttribute('disabled', '');
    await expect(customersPage.interactionDescription).toBeDisabled();
    await expect(customersPage.addInteractionButton).toBeDisabled();
    await expect(customersPage.selectedCustomerLabel).toHaveText(
      'Seleccioná un customer en la tabla'
    );
    await customersPage.expectInteractionState('empty', 'Sin customer seleccionado');
    await expect(customersPage.interactionsList).toHaveAttribute('aria-busy', 'false');
  });

  test('empty: customer sin interactions muestra estado vacío y habilita el form', async () => {
    const customer = await createCustomerViaApi(uniqueCustomer());
    await customersPage.goto();

    await customersPage.selectCustomerByName(customer.name);

    await expect(customersPage.selectedCustomerLabel).toContainText(customer.name);
    await expect(customersPage.interactionFieldset).not.toHaveAttribute('disabled');
    await expect(customersPage.interactionDescription).toBeEnabled();
    await customersPage.expectInteractionState('empty', 'Sin interactions todavía');
    await expect(customersPage.interactionsList).toHaveAttribute('aria-busy', 'false');
  });

  test('loading: muestra estado loading y aria-busy durante la carga', async ({ page }) => {
    const customer = await createCustomerViaApi(uniqueCustomer());

    await page.route('**/customers/*/interactions', async (route) => {
      if (route.request().method() !== 'GET') {
        await route.continue();
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 400));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify([]),
      });
    });

    await customersPage.goto();
    const selectPromise = customersPage.selectCustomerByName(customer.name);

    await customersPage.expectInteractionState('loading', 'Cargando interactions…');
    await expect(customersPage.interactionsList).toHaveAttribute('aria-busy', 'true');

    await selectPromise;
    await customersPage.expectInteractionState('empty', 'Sin interactions todavía');
    await expect(customersPage.interactionsList).toHaveAttribute('aria-busy', 'false');
  });

  test('error: fallo al listar interactions muestra estado error y alert danger', async ({
    page,
  }) => {
    const customer = await createCustomerViaApi(uniqueCustomer());

    await page.route('**/customers/*/interactions', async (route) => {
      if (route.request().method() !== 'GET') {
        await route.continue();
        return;
      }
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Error simulado interactions' }),
      });
    });

    await customersPage.goto();
    await customersPage.selectCustomerByName(customer.name);

    await customersPage.expectInteractionState('error', 'Error simulado interactions');
    await customersPage.expectFeedback('Error simulado interactions', 'danger');
    await expect(customersPage.interactionsList).toHaveAttribute('aria-busy', 'false');
  });

  test('success: agregar interaction muestra alert success y el nuevo item', async () => {
    const customer = await createCustomerViaApi(uniqueCustomer());
    await customersPage.goto();
    await customersPage.selectCustomerByName(customer.name);
    await customersPage.expectInteractionState('empty', 'Sin interactions todavía');

    const description = `Seguimiento E2E ${Date.now()}`;
    await customersPage.addInteraction(description);

    await customersPage.expectFeedback('Interaction agregada.', 'success');
    await expect(customersPage.interactionsList.locator('.interaction-item')).toContainText(
      description
    );
    await expect(customersPage.interactionDescription).toHaveValue('');
    await expect(customersPage.interactionDescription).toBeEnabled();
  });

  test('error POST: fallo al crear interaction muestra alert danger', async ({ page }) => {
    const customer = await createCustomerViaApi(uniqueCustomer());
    await customersPage.goto();
    await customersPage.selectCustomerByName(customer.name);

    await page.route('**/customers/*/interactions', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({ message: 'Error al crear interaction' }),
        });
        return;
      }
      await route.continue();
    });

    await customersPage.addInteraction(`Falla E2E ${Date.now()}`);
    await customersPage.expectFeedback('Error al crear interaction', 'danger');
  });

  test.describe('Responsive', () => {
    test('desktop: panel sticky junto a la tabla', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 800 });
      await customersPage.goto();

      const panelBox = await customersPage.interactionsPanel.boundingBox();
      const tableBox = await customersPage.customersSection.boundingBox();
      expect(panelBox).not.toBeNull();
      expect(tableBox).not.toBeNull();

      // Side-by-side: panel starts to the right of the table section.
      expect(panelBox!.x).toBeGreaterThan(tableBox!.x + tableBox!.width / 2);

      await expect(customersPage.interactionsPanel).toHaveCSS('position', 'sticky');
    });

    test('tablet: panel estático debajo de la tabla', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 });
      await customersPage.goto();

      const panelBox = await customersPage.interactionsPanel.boundingBox();
      const tableBox = await customersPage.customersSection.boundingBox();
      expect(panelBox).not.toBeNull();
      expect(tableBox).not.toBeNull();

      expect(panelBox!.y).toBeGreaterThan(tableBox!.y + tableBox!.height / 2);
      // Bootstrap .card uses position:relative; sticky must not apply below lg.
      await expect(customersPage.interactionsPanel).not.toHaveCSS('position', 'sticky');

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
    });

    test('mobile: panel full width debajo de la tabla sin overflow global', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await customersPage.goto();

      const panelBox = await customersPage.interactionsPanel.boundingBox();
      const columnBox = await customersPage.interactionsColumn.boundingBox();
      const tableBox = await customersPage.customersSection.boundingBox();
      expect(panelBox).not.toBeNull();
      expect(columnBox).not.toBeNull();
      expect(tableBox).not.toBeNull();

      expect(panelBox!.y).toBeGreaterThan(tableBox!.y + tableBox!.height / 2);
      // Panel fills the column content box (column includes Bootstrap gutter padding).
      expect(panelBox!.width).toBeGreaterThan(columnBox!.width * 0.9);
      expect(columnBox!.width).toBeGreaterThan(300);
      await expect(customersPage.interactionsPanel).not.toHaveCSS('position', 'sticky');

      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 1);
    });
  });
});
