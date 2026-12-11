import { test, expect } from '@playwright/test';

test.describe('BR01 - Patient Health Number Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('[BR01] rejects health number with 8 digits', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Patient Full Name' }).fill('Maria Silva');
    await page.getByRole('textbox', { name: 'Health Number (9 digits)' }).fill('12345678');
    await page.getByRole('spinbutton', { name: 'Patient Age' }).fill('34');
    await page.getByRole('textbox', { name: 'Appointment Date' }).fill('2027-01-02');
    await page.getByRole('checkbox', { name: 'I accept the GDPR clinical' }).check();
    await page.getByRole('button', { name: 'Confirm Appointment' }).click();
    await expect(page.getByText('Health Number must contain')).toBeVisible();
  });

  test('[BR01] accepts valid 9-digit health number', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Patient Full Name' }).fill('Maria Silva');
    await page.getByRole('textbox', { name: 'Health Number (9 digits)' }).fill('123456789');
    await page.getByRole('spinbutton', { name: 'Patient Age' }).fill('34');
    await page.getByRole('textbox', { name: 'Appointment Date' }).fill('2026-12-31');
    await page.getByRole('checkbox', { name: 'I accept the GDPR clinical' }).check();
    await page.getByRole('button', { name: 'Confirm Appointment' }).click();
    await expect(page.getByRole('heading', { name: 'Appointment Confirmed' })).toBeVisible();
  });
});
