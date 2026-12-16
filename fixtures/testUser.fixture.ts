import { test as base, expect } from '@playwright/test';

export interface TestUser {
  name: string;
  email: string;
  password: string;
}

type CustomFixtures = {
  testUser: TestUser;
};

export const test = base.extend<CustomFixtures>({
  testUser: async ({ request }, use) => {
    const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    const user: TestUser = {
      name: `QA Portfolio ${uniqueSuffix}`,
      email: `qa.portfolio.${uniqueSuffix}@example.com`,
      password: 'Password!2026',
    };

    // Setup: cria a conta via API antes de executar o teste de UI
    const createResponse = await request.post('/api/createAccount', {
      form: {
        name: user.name,
        email: user.email,
        password: user.password,
        title: 'Mr',
        birth_date: '27',
        birth_month: '02',
        birth_year: '1980',
        firstname: 'QA',
        lastname: 'Portfolio',
        company: 'QA Engineering',
        address1: 'Rua Exemplo, 100',
        address2: 'Sala 10',
        country: 'United States',
        zipcode: '10001',
        state: 'New York',
        city: 'New York',
        mobile_number: '5511999990000',
      },
    });

    expect(createResponse.status()).toBe(200);
    const createBody = await createResponse.json();
    expect(createBody.responseCode).toBe(201);

    // Entrega o usuário isolado para o teste
    await use(user);

    // Teardown: exclui a conta via API ao final (mesmo se o teste falhar)
    try {
      const deleteResponse = await request.delete('/api/deleteAccount', {
        form: {
          email: user.email,
          password: user.password,
        },
      });

      if (!deleteResponse.ok()) {
        console.warn(
          `[teardown] Falha ao remover usuário ${user.email}: HTTP ${deleteResponse.status()}`
        );
      }
    } catch (error) {
      console.warn(`[teardown] Erro de rede ao remover usuário ${user.email}:`, error);
    }
  },
});

export { expect };