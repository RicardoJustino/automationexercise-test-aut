import { test, expect } from '@playwright/test';

test('deve carregar a página inicial do Automation Exercise', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Automation Exercise/);
});