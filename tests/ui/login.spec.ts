import { test, expect } from '../../fixtures/testUser.fixture';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Authentication - Login & Logout', () => {
  test('deve realizar login com sucesso usando usuário criado via API', async ({ page, testUser }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);
    await loginPage.expectLoggedInAs(testUser.name);
  });

  test('deve realizar logout e redirecionar para a tela de login', async ({ page, testUser }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);
    await loginPage.expectLoggedInAs(testUser.name);

    await loginPage.logout();
    await expect(page).toHaveURL(/\/login$/);
  });

  test('deve exibir erro ao tentar login com senha incorreta', async ({ page, testUser }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(testUser.email, 'SenhaIncorreta!999');
    await loginPage.expectInvalidCredentialsError();
  });
});