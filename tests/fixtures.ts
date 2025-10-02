
// Example: Custom fixture for authenticated page
import { test as baseTest, expect, Page } from '@playwright/test';

// Example: Custom fixture for authenticated page
type Fixtures = {
  authenticatedPage: Page;
};

export const test = baseTest.extend<Fixtures>({
  authenticatedPage: async (
    { page }: { page: Page },
    use: (page: Page) => Promise<void>
  ) => {
    // Example login logic (replace with your app's login)
    await page.goto('https://playwright.dev/');
    // await page.fill('input[name="username"]', 'user');
    // await page.fill('input[name="password"]', 'pass');
    // await page.click('button[type="submit"]');
    await use(page);
  },
});

export { expect } from '@playwright/test';
