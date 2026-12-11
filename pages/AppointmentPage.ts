import { type Locator, type Page } from '@playwright/test';

export type SpecialtyOption = 'general' | 'cardiology' | 'pediatrics';

export interface BookingInput {
  fullName?: string;
  healthNumber?: string;
  age?: string;
  specialty?: SpecialtyOption;
  appointmentDate?: string;
  guardianContact?: string;
  hasExemption?: boolean;
  gdprConsent?: boolean;
}

/**
 * Page Object Model for the HealthCare+ Appointment Booking portal.
 */
export class AppointmentPage {
  readonly page: Page;
  readonly fullNameInput: Locator;
  readonly healthNumberInput: Locator;
  readonly ageInput: Locator;
  readonly specialtySelect: Locator;
  readonly appointmentDateInput: Locator;
  readonly guardianContactInput: Locator;
  readonly exemptionCheckbox: Locator;
  readonly gdprCheckbox: Locator;
  readonly submitButton: Locator;
  readonly errorAlert: Locator;
  readonly totalFee: Locator;
  readonly exemptionBadge: Locator;
  readonly confirmationCard: Locator;
  readonly bookingRef: Locator;

  constructor(page: Page) {
    this.page = page;
    this.fullNameInput = page.getByLabel('Patient Full Name');
    this.healthNumberInput = page.getByLabel('Health Number (9 digits)');
    this.ageInput = page.getByLabel('Patient Age');
    this.specialtySelect = page.getByLabel('Medical Specialty');
    this.appointmentDateInput = page.getByLabel('Appointment Date');
    this.guardianContactInput = page.getByLabel('Legal Guardian Contact');
    this.exemptionCheckbox = page.getByLabel('Valid Fee Exemption Certificate');
    this.gdprCheckbox = page.getByLabel('I accept the GDPR clinical data processing policy');
    this.submitButton = page.getByRole('button', { name: 'Confirm Appointment' });
    this.errorAlert = page.getByRole('alert');
    this.totalFee = page.getByTestId('total-fee');
    this.exemptionBadge = page.getByTestId('exemption-badge');
    this.confirmationCard = page.getByTestId('confirmation-card');
    this.bookingRef = page.getByTestId('booking-ref');
  }

  /**
   * Navigates to the appointment booking portal using baseURL.
   */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Populates the booking form with valid adult defaults, overriding any fields provided.
   */
  async fillBooking(overrides: BookingInput = {}) {
    const data: Required<BookingInput> = {
      fullName: 'Maria Silva',
      healthNumber: '123456789',
      age: '34',
      specialty: 'general',
      appointmentDate: '2026-12-20',
      guardianContact: '',
      hasExemption: false,
      gdprConsent: true,
      ...overrides,
    };

    await this.fullNameInput.fill(data.fullName);
    await this.healthNumberInput.fill(data.healthNumber);
    await this.ageInput.fill(data.age);
    await this.specialtySelect.selectOption(data.specialty);
    await this.appointmentDateInput.fill(data.appointmentDate);

    if (data.guardianContact) {
      await this.guardianContactInput.fill(data.guardianContact);
    }

    if (data.hasExemption) {
      await this.exemptionCheckbox.check();
    } else {
      await this.exemptionCheckbox.uncheck();
    }

    if (data.gdprConsent) {
      await this.gdprCheckbox.check();
    } else {
      await this.gdprCheckbox.uncheck();
    }
  }

  /**
   * Submits the booking form.
   */
  async submit() {
    await this.submitButton.click();
  }

  /**
   * Fills the booking form and submits it in one action.
   */
  async submitBooking(overrides: BookingInput = {}) {
    await this.fillBooking(overrides);
    await this.submit();
  }
}
