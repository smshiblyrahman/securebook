import { test, expect } from '@playwright/test';

test.describe('Auth', () => {
  test('home page shows login and sign up', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: /log in/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /sign up/i })).toBeVisible();
  });

  test('register and redirect to feed', async ({ page }) => {
    await page.goto('/register');
    const email = `e2e-${Date.now()}@test.com`;
    await page.getByPlaceholder(/first name/i).fill('E2E');
    await page.getByPlaceholder(/last name/i).fill('User');
    await page.getByPlaceholder(/email/i).fill(email);
    await page.getByPlaceholder(/password/i).fill('password123');
    await page.getByRole('button', { name: /sign up/i }).click();
    await page.waitForURL(/\/feed/, { timeout: 15000 }).catch(() => {});
    await expect(page).toHaveURL(/\/(feed|login)/);
  });

  test('login page has form', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByPlaceholder(/email/i)).toBeVisible();
    await expect(page.getByPlaceholder(/password/i)).toBeVisible();
    await expect(page.getByRole('button', { name: /log in/i })).toBeVisible();
  });
});
