import { expect, Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartRows: Locator;
  readonly emptyCartMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.emptyCartMessage = page.locator('#empty_cart');
  }

  async goto(): Promise<void> {
    await this.page.goto('/view_cart');
  }

  private getRowByProductName(productName: string): Locator {
    return this.cartRows.filter({ hasText: productName }).first();
  }

  async expectProductInCart(productName: string, expectedQuantity = '1'): Promise<void> {
    const row = this.getRowByProductName(productName);
    await expect(row).toBeVisible();
    await expect(row.locator('.cart_description h4 a')).toContainText(productName);
    await expect(row.locator('.cart_quantity button')).toHaveText(expectedQuantity);
  }

  async removeProduct(productName: string): Promise<void> {
    const row = this.getRowByProductName(productName);
    await row.locator('.cart_quantity_delete').click();
  }

  async expectCartEmpty(): Promise<void> {
    await expect(this.emptyCartMessage).toBeVisible();
  }
}