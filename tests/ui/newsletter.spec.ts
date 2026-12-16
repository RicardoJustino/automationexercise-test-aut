import { test, expect } from '../../fixtures'

test.describe('Home - Newsletter Subscription', () => {
  test('deve assinar newsletter com sucesso usando e-mail válido', async ({ homePage }) => {
    const uniqueEmail = `qa.newsletter.${Date.now()}@example.com`;

    await homePage.goto();
    await homePage.subscribeToNewsletter(uniqueEmail);
    await homePage.expectSubscriptionSuccess();
  });

  test('não deve concluir assinatura quando o campo de e-mail estiver vazio', async ({ homePage }) => {
    await homePage.goto();
    await homePage.subscribeToNewsletter('');

    const isInputValid = await homePage.subscriptionEmailInput.evaluate(
      (input: HTMLInputElement) => input.checkValidity()
    );
    expect(isInputValid).toBe(false);
    await expect(homePage.subscriptionSuccessAlert).toBeHidden();
  });
});