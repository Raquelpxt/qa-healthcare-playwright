import { test, expect } from '@playwright/test';

test.describe('BR02 & BR03 - Age Eligibility and Pediatrics Rules', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('[BR02] shows and requires Legal Guardian Contact for minor at boundary age 17', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Patient Full Name' }).fill('Joao Costa');
    await page.getByRole('textbox', { name: 'Health Number (9 digits)' }).fill('123456789');
    await page.getByRole('spinbutton', { name: 'Patient Age' }).fill('17');

    await expect(page.getByLabel('Legal Guardian Contact')).toBeVisible();

    await page.getByRole('textbox', { name: 'Appointment Date' }).fill('2026-12-26');
    await page.getByRole('checkbox', { name: 'I accept the GDPR clinical' }).check();
    await page.getByRole('button', { name: 'Confirm Appointment' }).click();

    await expect(page.getByRole('alert')).toHaveText(
      'Legal Guardian Contact is required for patients under 18.',
    );
  });

  test('[BR02] hides Legal Guardian Contact and allows booking at boundary age 18', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Patient Full Name' }).fill('Ana Lopes');
    await page.getByRole('textbox', { name: 'Health Number (9 digits)' }).fill('123456789');
    await page.getByRole('spinbutton', { name: 'Patient Age' }).fill('18');

    await expect(page.getByLabel('Legal Guardian Contact')).toBeHidden();

    await page.getByRole('textbox', { name: 'Appointment Date' }).fill('2026-12-26');
    await page.getByRole('checkbox', { name: 'I accept the GDPR clinical' }).check();
    await page.getByRole('button', { name: 'Confirm Appointment' }).click();

    await expect(page.getByRole('heading', { name: 'Appointment Confirmed' })).toBeVisible();
  });

  test('[BR03] allows Pediatrics booking for minor at boundary age 17 with guardian', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Patient Full Name' }).fill('Joao Costa');
    await page.getByRole('textbox', { name: 'Health Number (9 digits)' }).fill('123456789');
    await page.getByRole('spinbutton', { name: 'Patient Age' }).fill('17');
    await page.getByLabel('Legal Guardian Contact').fill('guardian@example.com');
    await page.getByLabel('Medical Specialty').selectOption('pediatrics');
    await page.getByRole('textbox', { name: 'Appointment Date' }).fill('2026-12-26');
    await page.getByRole('checkbox', { name: 'I accept the GDPR clinical' }).check();
    await page.getByRole('button', { name: 'Confirm Appointment' }).click();

    await expect(page.getByTestId('confirmation-card')).toContainText('Pediatrics');
  });

  test('[BR03] blocks Pediatrics booking for adult at boundary age 18', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Patient Full Name' }).fill('Ana Lopes');
    await page.getByRole('textbox', { name: 'Health Number (9 digits)' }).fill('123456789');
    await page.getByRole('spinbutton', { name: 'Patient Age' }).fill('18');
    await page.getByLabel('Medical Specialty').selectOption('pediatrics');
    await page.getByRole('textbox', { name: 'Appointment Date' }).fill('2026-12-26');
    await page.getByRole('checkbox', { name: 'I accept the GDPR clinical' }).check();
    await page.getByRole('button', { name: 'Confirm Appointment' }).click();

    await expect(page.getByText('Pediatrics appointments are')).toBeVisible();
  });
});
