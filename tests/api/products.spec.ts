import { test, expect } from '@playwright/test';

interface ProductCategory {
  usertype: {
    usertype: string;
  };
  category: string;
}

interface Product {
  id: number;
  name: string;
  price: string;
  brand: string;
  category: ProductCategory;
}

test.describe('API - Products & Search', () => {
  test('GET /api/productsList - deve retornar a lista de produtos com estrutura válida', async ({ request }) => {
    const response = await request.get('/api/productsList');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);

    const firstProduct: Product = body.products[0];
    expect(firstProduct).toEqual(
      expect.objectContaining({
        id: expect.any(Number),
        name: expect.any(String),
        price: expect.any(String),
        brand: expect.any(String),
        category: expect.objectContaining({
          category: expect.any(String),
          usertype: expect.objectContaining({
            usertype: expect.any(String),
          }),
        }),
      })
    );
  });

  test('POST /api/productsList - deve rejeitar método POST não suportado', async ({ request }) => {
    const response = await request.post('/api/productsList');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(405);
    expect(body.message).toBe('This request method is not supported.');
  });

  test('POST /api/searchProduct - deve filtrar produtos pelo termo informado', async ({ request }) => {
    const searchTerm = 'top';
    const response = await request.post('/api/searchProduct', {
      form: {
        search_product: searchTerm,
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(200);
    expect(Array.isArray(body.products)).toBe(true);
    expect(body.products.length).toBeGreaterThan(0);

    const hasMatchingTerm = body.products.some(
      (product: Product) =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.category.toLowerCase().includes(searchTerm)
    );
    expect(hasMatchingTerm).toBe(true);
  });

  test('POST /api/searchProduct - deve retornar erro 400 quando search_product não for enviado', async ({ request }) => {
    const response = await request.post('/api/searchProduct');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.responseCode).toBe(400);
    expect(body.message).toBe('Bad request, search_product parameter is missing in POST request.');
  });
});