# Example Bug Report — Pediatrics Adult Eligibility Bypass

**Bug ID:** `BUG-HC-014`  
**Related Business Rule:** `BR03 — Specialty & Age Eligibility`  
**Severity:** High  
**Priority:** P1  
**Environment:** HealthCare+ Portal v1.0 · Chromium (GitHub Actions CI / Ubuntu)  
**Automated Test Reference:** `[BR03] blocks Pediatrics booking for adult at boundary age 18` in `tests/br02-br03-age-eligibility.spec.ts`

---

## Summary
Adult patients aged 18 or older are allowed to submit a Pediatrics appointment when the frontend eligibility check uses `age > 18` instead of `age >= 18`.

## Preconditions
- HealthCare+ Appointment Booking portal is open (`/`).
- Patient has a valid 9-digit Health Number (`123456789`) and GDPR consent checked.

## Steps to Reproduce
1. Enter `Patient Full Name`: `Maria Silva`.
2. Enter `Health Number (9 digits)`: `123456789`.
3. Enter `Patient Age`: `18` (boundary age for adult eligibility).
4. Select `Medical Specialty`: `Pediatrics`.
5. Select a valid `Appointment Date` and check `I accept the GDPR clinical data processing policy`.
6. Click `Confirm Appointment`.

## Expected Result
- Submission is blocked.
- Alert message is displayed: `"Pediatrics appointments are restricted to patients under 18 years old."`
- Confirmation card remains hidden.

## Actual Result (when defect was detected)
- Booking succeeded and generated an `APT-...` confirmation card for an 18-year-old patient under Pediatrics.

## Evidence Attached
- Playwright HTML Report (`playwright-report/index.html`) from CI artifact.
- Trace Viewer snapshot (`trace.zip`) showing form state at submission time.
