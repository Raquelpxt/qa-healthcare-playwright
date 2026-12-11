# HealthCare+ Appointment Booking — Business Rules QA Portfolio (Playwright)

End-to-end test automation portfolio built with **Playwright (TypeScript)**, **Page Object Model (POM)**, and **GitHub Actions CI/CD**, focused on validating **real-world healthcare business rules**, **boundary values**, **conditional UI logic**, and **requirements traceability**.

---

## Business Rules & Acceptance Criteria

### `BR01` — Patient Health Number Validation
- **Rule:** The Patient Health Number is mandatory and must contain exactly **9 numeric digits**.
- **Acceptance Criteria (Gherkin):**
  ```gherkin
  Scenario: Reject invalid health number lengths or non-numeric characters
    Given the patient opens the HealthCare+ Appointment Booking portal
    When the patient enters a Health Number with 8 digits, 10 digits, letters, or empty
    And submits the appointment form
    Then the system displays "Health Number must contain exactly 9 numeric digits."
    And the appointment confirmation card remains hidden
  ```

### `BR02` — Minor Patient Legal Guardian Rule
- **Rule:** If the patient age is **under 18** (`age < 18`), the **Legal Guardian Contact** field becomes visible and mandatory. For adults (`age >= 18`), the field remains hidden and optional.

### `BR03` — Specialty & Age Eligibility (Pediatrics)
- **Rule:** The **Pediatrics** specialty is restricted to patients **under 18 years old**. Adult patients (`age >= 18`) attempting to book Pediatrics must be blocked with an eligibility error.

### `BR04` — Co-payment Fee & Exemption Calculation
- **Rule:** Base co-payment fees are **€7.00** (General Practice / Pediatrics) and **€15.00** (Cardiology). The fee automatically drops to **€0.00** if any exemption applies:
  - Patient under 18 (`age < 18`)
  - Senior patient (`age >= 65`)
  - Valid Fee Exemption Certificate checked

### `BR05` — GDPR Clinical Consent & Confirmation
- **Rule:** Submission requires a valid appointment date and explicit **GDPR clinical data consent**. Upon valid submission, a booking reference (`APT-XXXXXX`) and full booking summary are displayed.

---

## Requirements Traceability Matrix

| Business Rule | QA Test Technique Applied | Boundary / Cases Covered | Automated Spec File |
| :--- | :--- | :--- | :--- |
| **`BR01`** | Equivalence Partitioning & Boundary Value Analysis | `8` digits (rejected) vs `9` digits (accepted) | [`tests/br01-health-number.spec.ts`](tests/br01-health-number.spec.ts) |
| **`BR02`** | Conditional UI Testing & Boundary Values | Age `17` (visible + required) vs `18` (hidden) | [`tests/br02-br03-age-eligibility.spec.ts`](tests/br02-br03-age-eligibility.spec.ts) |
| **`BR03`** | Cross-Field Rule Validation & Boundary Values | Pediatrics at age `17` (allowed) vs `18` (blocked) | [`tests/br02-br03-age-eligibility.spec.ts`](tests/br02-br03-age-eligibility.spec.ts) |
| **`BR04`** | State Calculation & Boundary Value Analysis | `€7.00`, `€15.00`, ages `17`/`18` and `64`/`65`, exemption checkbox | [`tests/br04-fee-calculation.spec.ts`](tests/br04-fee-calculation.spec.ts) |
| **`BR05`** | Negative Validation & End-to-End Happy Path | Unchecked GDPR, empty date, valid booking confirmation | [`tests/br05-booking-confirmation.spec.ts`](tests/br05-booking-confirmation.spec.ts) |

---

## Project Architecture

```text
├── app/
│   ├── index.html                           # Self-contained HealthCare+ web portal
│   └── server.js                            # Lightweight static Node.js server
├── pages/
│   └── AppointmentPage.ts                   # Page Object Model (locators + reusable actions)
├── tests/
│   ├── br01-health-number.spec.ts           # BR01 test suite
│   ├── br02-br03-age-eligibility.spec.ts    # BR02 & BR03 test suite
│   ├── br04-fee-calculation.spec.ts         # BR04 test suite
│   └── br05-booking-confirmation.spec.ts    # BR05 test suite
├── docs/
│   └── bug-report-example.md                # Sample structured QA bug report
├── .github/workflows/playwright.yml         # CI/CD pipeline (push, PR, manual dispatch)
└── playwright.config.ts                     # Auto-starts webServer + trace on first retry
```

---

## How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright browsers (first time only)
npx playwright install

# 3. Run the entire test suite (auto-starts local portal via webServer)
npm test

# 4. Run in interactive UI Mode
npm run test:ui

# 5. Open the HTML report
npm run report
```

## CI/CD Pipeline (GitHub Actions)
Every push, pull request, or manual `Run workflow` trigger executes the full Playwright suite on Ubuntu (`ubuntu-latest`) and uploads the `playwright-report` artifact (including failure screenshots and traces) for 30 days.
