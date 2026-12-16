import { test, expect } from '../../fixtures'

test.describe('Authentication - Login & Logout', () => {
  test('deve realizar login com sucesso usando usuário criado via API', async ({ loginPage, testUser }) => {
    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);
    await loginPage.expectLoggedInAs(testUser.name);
  });

  test('deve realizar logout e redirecionar para a tela de login', async ({ loginPage, testUser }) => {
    await loginPage.goto();
    await loginPage.login(testUser.email, testUser.password);
    await loginPage.expectLoggedInAs(testUser.name);
    await loginPage.logout();
  });

  test('deve exibir erro ao tentar login com senha incorreta', async ({ loginPage, testUser }) => {
    await loginPage.goto();
    await loginPage.login(testUser.email, 'SenhaIncorreta!999');
    await loginPage.expectInvalidCredentialsError();
  });
});