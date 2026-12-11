import { test, expect } from '@playwright/test';
import { AppointmentPage } from '../pages/AppointmentPage';

test.describe('BR05 - GDPR Consent and Appointment Confirmation', () => {
  let appointmentPage: AppointmentPage;

  test.beforeEach(async ({ page }) => {
    appointmentPage = new AppointmentPage(page);
    await appointmentPage.goto();
  });

  test('[BR05] blocks submission when GDPR clinical consent is unchecked', async () => {
    await appointmentPage.submitBooking({ gdprConsent: false });

    await expect(appointmentPage.errorAlert).toHaveText(
      'GDPR clinical data consent is required to confirm booking.',
    );
    await expect(appointmentPage.confirmationCard).toBeHidden();
  });

  test('[BR05] blocks submission when appointment date is empty', async () => {
    await appointmentPage.submitBooking({ appointmentDate: '' });

    await expect(appointmentPage.errorAlert).toHaveText('Appointment Date is required.');
    await expect(appointmentPage.confirmationCard).toBeHidden();
  });

  test('[BR05] generates booking reference and confirmation summary for valid submission', async () => {
    await appointmentPage.submitBooking({
      fullName: 'Joao Mendes',
      healthNumber: '555444333',
      age: '65',
      specialty: 'cardiology',
      appointmentDate: '2026-12-22',
      gdprConsent: true,
    });

    await expect(appointmentPage.errorAlert).toBeHidden();
    await expect(appointmentPage.confirmationCard).toBeVisible();
    await expect(appointmentPage.bookingRef).toHaveText(/^APT-\d{4}01$/);
    await expect(appointmentPage.confirmationCard).toContainText('Joao Mendes');
    await expect(appointmentPage.confirmationCard).toContainText('555444333');
    await expect(appointmentPage.confirmationCard).toContainText('Cardiology');
    await expect(appointmentPage.confirmationCard).toContainText('€0.00');
  });
});
