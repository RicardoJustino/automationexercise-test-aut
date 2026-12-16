// fixtures/auth.fixture.ts
import { test as base, expect } from '@playwright/test';
import {
  createTestUserViaApi,
  deleteTestUserViaApi,
  TestUser,
} from '../test-data/users.factory';

type AuthFixtures = {
  testUser: TestUser;
};

export const authTest = base.extend<AuthFixtures>({
  testUser: async ({ request }, use) => {
    const user = await createTestUserViaApi(request);
    await use(user);
    await deleteTestUserViaApi(request, user);
  },
});

export { expect };