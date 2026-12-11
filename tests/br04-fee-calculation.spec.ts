import { test, expect } from '@playwright/test';
import { AppointmentPage } from '../pages/AppointmentPage';

test.describe('BR04 - Co-payment Fee and Exemption Calculation', () => {
  let appointmentPage: AppointmentPage;

  test.beforeEach(async ({ page }) => {
    appointmentPage = new AppointmentPage(page);
    await appointmentPage.goto();
  });

  test('[BR04] applies standard €7.00 fee for General Practice adult without exemption', async () => {
    await appointmentPage.fillBooking({ age: '18', specialty: 'general', hasExemption: false });

    await expect(appointmentPage.totalFee).toHaveText('€7.00');
    await expect(appointmentPage.exemptionBadge).toBeHidden();
  });

  test('[BR04] applies €15.00 fee for Cardiology adult at senior boundary age 64', async () => {
    await appointmentPage.fillBooking({ age: '64', specialty: 'cardiology', hasExemption: false });

    await expect(appointmentPage.totalFee).toHaveText('€15.00');
    await expect(appointmentPage.exemptionBadge).toBeHidden();
  });

  test('[BR04] applies €0.00 fee exemption at senior boundary age 65', async () => {
    await appointmentPage.fillBooking({ age: '65', specialty: 'cardiology', hasExemption: false });

    await expect(appointmentPage.totalFee).toHaveText('€0.00');
    await expect(appointmentPage.exemptionBadge).toHaveText('Fee Exemption Applied: Senior (65+)');
  });

  test('[BR04] applies €0.00 fee exemption for minor at boundary age 17', async () => {
    await appointmentPage.fillBooking({
      age: '17',
      specialty: 'cardiology',
      guardianContact: 'parent@example.com',
    });

    await expect(appointmentPage.totalFee).toHaveText('€0.00');
    await expect(appointmentPage.exemptionBadge).toHaveText('Fee Exemption Applied: Under 18');
  });

  test('[BR04] applies €0.00 fee when Valid Fee Exemption Certificate is checked', async () => {
    await appointmentPage.fillBooking({ age: '40', specialty: 'cardiology', hasExemption: true });

    await expect(appointmentPage.totalFee).toHaveText('€0.00');
    await expect(appointmentPage.exemptionBadge).toHaveText(
      'Fee Exemption Applied: Exemption Certificate',
    );
  });
});
