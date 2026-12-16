import { expect, Locator, Page } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchedProductsHeading: Locator;
  readonly cartModal: Locator;
  readonly viewCartLinkInModal: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsHeading = page.getByRole('heading', { name: /searched products/i });
    this.cartModal = page.locator('#cartModal');
    this.viewCartLinkInModal = this.cartModal.getByRole('link', { name: /view cart/i });
    this.continueShoppingButton = this.cartModal.getByRole('button', {
      name: /continue shopping/i,
    });
  }

  async goto(): Promise<void> {
    await this.page.goto('/products');
    await expect(this.searchInput).toBeVisible();
  }

  async searchProduct(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await expect(this.searchedProductsHeading).toBeVisible();
  }

  private getProductCard(productName: string): Locator {
    return this.page
      .locator('.features_items .product-image-wrapper')
      .filter({ hasText: productName })
      .first();
  }

  async addProductToCart(productName: string, goToCart = false): Promise<void> {
    const card = this.getProductCard(productName);
    await card.scrollIntoViewIfNeeded();
    await card.hover();

    // Em alguns viewports o botão visível fica dentro de .product-overlay ou .single-products
    const addToCartBtn = card.locator('.product-overlay a.add-to-cart').first();
    if (await addToCartBtn.isVisible()) {
      await addToCartBtn.click();
    } else {
      await card.locator('.productinfo a.add-to-cart').first().click();
    }

    await expect(this.cartModal).toBeVisible();

    if (goToCart) {
      await this.viewCartLinkInModal.click();
    } else {
      await this.continueShoppingButton.click();
      await expect(this.cartModal).toBeHidden();
    }
  }
}