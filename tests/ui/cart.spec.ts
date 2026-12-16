import { test, expect } from '@playwright/test';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';

test.describe('Cart - Add & Manage Items', () => {
  test('deve adicionar um produto ao carrinho e exibi-lo na tela de carrinho', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const productName = 'Blue Top';

    await productsPage.goto();
    await productsPage.addProductToCart(productName, true);

    await expect(page).toHaveURL(/\/view_cart$/);
    await cartPage.expectProductInCart(productName, '1');
  });

  test('deve buscar produto e adicionar item encontrado ao carrinho', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.goto();
    await productsPage.searchProduct('Men Tshirt');
    await productsPage.addProductToCart('Men Tshirt', true);

    await cartPage.expectProductInCart('Men Tshirt', '1');
  });

  test('deve remover item do carrinho e exibir estado vazio', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const productName = 'Sleeveless Dress';

    await productsPage.goto();
    await productsPage.addProductToCart(productName, true);
    await cartPage.expectProductInCart(productName, '1');

    await cartPage.removeProduct(productName);
    await cartPage.expectCartEmpty();
  });
});