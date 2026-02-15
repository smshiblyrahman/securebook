import { test, expect } from '@playwright/test';

test.describe('Feed', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/register');
    const email = `feed-e2e-${Date.now()}@test.com`;
    await page.getByPlaceholder(/first name/i).fill('Feed');
    await page.getByPlaceholder(/last name/i).fill('User');
    await page.getByPlaceholder(/email/i).fill(email);
    await page.getByPlaceholder(/password/i).fill('password123');
    await page.getByRole('button', { name: /sign up/i }).click();
    await page.waitForURL(/\/feed/, { timeout: 15000 });
  });

  test('feed page shows post composer', async ({ page }) => {
    await expect(page.getByPlaceholder(/mind/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /post/i })).toBeVisible();
  });

  test('can create a text post', async ({ page }) => {
    const text = `E2E post at ${Date.now()}`;
    await page.getByPlaceholder(/mind/i).fill(text);
    await page.getByRole('button', { name: /post/i }).click();
    await expect(page.getByText(text)).toBeVisible({ timeout: 10000 });
  });

  test('navigation links exist', async ({ page }) => {
    await expect(page.getByRole('link', { name: /securebook/i }).first()).toBeVisible();
    await page.goto('/feed');
    await expect(page).toHaveURL(/\/feed/);
    await page.goto('/messages');
    await expect(page).toHaveURL(/\/messages/);
    await page.goto('/profile');
    await expect(page).toHaveURL(/\/profile/);
  });
});
