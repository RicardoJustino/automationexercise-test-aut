// pages/components/HeaderComponent.ts
import { expect, Locator, Page } from '@playwright/test';

export class HeaderComponent {
  readonly page: Page;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoutLink = page.getByRole('link', { name: /logout/i });
  }

  async expectLoggedInAs(userName: string): Promise<void> {
    await expect(this.page.getByText(`Logged in as ${userName}`)).toBeVisible();
  }

  async clickLogout(): Promise<void> {
    await this.logoutLink.click();
  }
}