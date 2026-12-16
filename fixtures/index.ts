// fixtures/index.ts
import { mergeTests } from '@playwright/test';
import { authTest, expect } from './auth.fixture';
import { pagesTest } from './pages.fixture';

export const test = mergeTests(authTest, pagesTest);
export { expect };