import { expect, Locator, Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly subscriptionHeading: Locator;
  readonly subscriptionEmailInput: Locator;
  readonly subscribeButton: Locator;
  readonly subscriptionSuccessAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.subscriptionHeading = page.getByRole('heading', { name: /subscription/i });
    this.subscriptionEmailInput = page.locator('#susbscribe_email');
    this.subscribeButton = page.locator('#subscribe');
    this.subscriptionSuccessAlert = page.locator('#success-subscribe .alert-success');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async scrollToSubscription(): Promise<void> {
    await this.subscriptionHeading.scrollIntoViewIfNeeded();
    await expect(this.subscriptionHeading).toBeVisible();
  }

  async subscribeToNewsletter(email: string): Promise<void> {
    await this.scrollToSubscription();
    await this.subscriptionEmailInput.fill(email);
    await this.subscribeButton.click();
  }

  async expectSubscriptionSuccess(): Promise<void> {
    await expect(this.subscriptionSuccessAlert).toBeVisible();
    await expect(this.subscriptionSuccessAlert).toHaveText(
      'You have been successfully subscribed!'
    );
  }
}