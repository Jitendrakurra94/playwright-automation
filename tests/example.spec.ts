import { test, expect } from './fixtures';


test('has title', async ({ authenticatedPage }) => {
  // Page is already logged in (see fixture)
  await expect(authenticatedPage).toHaveTitle(/Playwright/);
});


test('get started link', async ({ authenticatedPage }) => {
  // Click the get started link.
  await authenticatedPage.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(authenticatedPage.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
