import { expect, Locator, Page } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginHeading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly invalidCredentialsMessage: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginHeading = page.getByRole('heading', { name: /login to your account/i });
    this.emailInput = page.locator('[data-qa="login-email"]');
    this.passwordInput = page.locator('[data-qa="login-password"]');
    this.loginButton = page.locator('[data-qa="login-button"]');
    this.invalidCredentialsMessage = page.getByText('Your email or password is incorrect!');
    this.logoutLink = page.getByRole('link', { name: /logout/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
    await expect(this.loginHeading).toBeVisible();
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
    await expect(this.loginHeading).toBeVisible();
  }

  async expectLoggedInAs(userName: string): Promise<void> {
    await expect(this.page.getByText(`Logged in as ${userName}`)).toBeVisible();
  }

  async expectInvalidCredentialsError(): Promise<void> {
    await expect(this.invalidCredentialsMessage).toBeVisible();
  }
}