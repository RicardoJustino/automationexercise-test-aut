import { APIRequestContext, expect } from '@playwright/test';

export interface TestUser {
  name: string;
  email: string;
  password: string;
}

export function buildTestUser(): TestUser {
  const uniqueSuffix = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  return {
    name: `QA Portfolio ${uniqueSuffix}`,
    email: `qa.portfolio.${uniqueSuffix}@example.com`,
    password: 'Password!2026',
  };
}

export async function createTestUserViaApi(
  request: APIRequestContext,
  user: TestUser = buildTestUser()
): Promise<TestUser> {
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

  return user;
}

export async function deleteTestUserViaApi(
  request: APIRequestContext,
  user: TestUser
): Promise<void> {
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
}