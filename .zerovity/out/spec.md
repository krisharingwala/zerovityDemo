# ZF-2 [fe]: login detail
Status: Draft

## 1. Problem and outcome
Users need a frontend login form that identifies invalid email and password input before any authentication attempt. The outcome is a responsive form with field-level validation and a success toast for valid input; no credentials are sent to a backend.

## 2. Scope
- In scope: login form, client-side email and password validation, inline errors, success toast, responsive layout.
- Out of scope: authentication/API integration, session or token handling, redirects, forgot-password or sign-up flows, and a password visibility toggle.

## 3. Requirements
- R1. The login page must display labeled Email and Password fields and a Submit button, with no validation errors on initial load. Email must use an email input; Password must use a masked password input.
- R2. Email validation must treat an empty or whitespace-only value as required, trim leading and trailing whitespace before format validation, and reject values that do not satisfy email input syntax.
- R3. Password validation must require a non-empty value of at least 8 characters containing at least one uppercase letter, one lowercase letter, one digit, and one special character.
- R4. On Submit, the form must validate both fields and show each applicable validation error directly below its field in red; a failed submission must not show a success toast.
- R5. After a user corrects invalid input and submits again, the corresponding validation errors must disappear.
- R6. When both fields pass validation, the page must show `Login successful!` in a toast that automatically disappears 3 seconds after it appears.
- R7. Submitting the form must not make a network/API request.
- R8. The login page must remain usable at mobile, tablet, and desktop viewport sizes.

## 4. Acceptance criteria
- AC1 (R1) Given the login page has loaded, when the user views it, then visible Email and Password labels, their fields, and a Submit button appear with no validation errors. Check: manual: 1. Load the page. 2. Verify each listed element is visible and no validation message is displayed.
- AC2 (R1) Given the login page has loaded, when the user enters `user@example.com` and `Abcdef1!`, then the email value is readable, the password characters are masked, and the Submit button is available. Check: manual: 1. Enter both values. 2. Verify the email remains readable and the password is obscured.
- AC3 (R2, R4) Given the form is empty, when the user clicks Submit, then `Email is required.` and `Password is required.` appear below their respective fields in red and no toast appears. Check: manual: 1. Load the page. 2. Click Submit. 3. Verify both exact messages and the absence of a toast.
- AC4 (R2, R4) Given Email contains `abc@` and Password contains `Abcdef1!`, when the user clicks Submit, then `Please enter a valid email address.` appears below Email and no success toast appears. Check: manual: 1. Enter the specified values. 2. Click Submit. 3. Verify the exact email error and no toast.
- AC5 (R2) Given Email contains ` user@example.com ` and Password contains `Abcdef1!`, when the user clicks Submit, then no email validation error appears. Given Email contains only spaces, when the user clicks Submit, then `Email is required.` appears. Check: manual: 1. Submit each specified value with the valid password. 2. Verify the respective email-error outcome.
- AC6 (R3, R4) Given Password contains `Abcdef1!` (8 characters), when the user clicks Submit with a valid email, then no minimum-length or composition error appears below Password. Given Password contains `Abc1!xy` (7 characters), when the user clicks Submit with a valid email, then `Password must be at least 8 characters.` appears below Password. Check: manual: 1. Submit each value with `user@example.com`. 2. Verify the respective password-error outcome.
- AC7 (R3, R4) Given a valid email and a Password missing exactly one required character category, when the user clicks Submit, then a red message below Password identifies the missing category. Check: manual: 1. Submit each password in this set with `user@example.com`: `abcdefgh1!` (uppercase), `ABCDEFGH1!` (lowercase), `Abcdefgh!` (digit), and `Abcdefg1` (special character). 2. Verify each message identifies the corresponding missing category.
- AC8 (R4) Given Email is invalid and Password is valid, when the user clicks Submit, then only the Email validation error is shown and no success toast appears. Check: manual: 1. Enter `abc@` and `Abcdef1!`. 2. Submit and verify the field-specific error and absence of a toast.
- AC9 (R4) Given Email is valid and Password is empty, when the user clicks Submit, then only `Password is required.` is shown below Password and no success toast appears. Check: manual: 1. Enter `user@example.com`. 2. Submit and verify the field-specific error and absence of a toast.
- AC10 (R5) Given validation errors are visible, when the user replaces the invalid values with `user@example.com` and `Abcdef1!` and clicks Submit again, then the validation errors disappear. Check: manual: 1. Submit an empty form. 2. Enter the specified valid values and submit again. 3. Verify no validation messages remain.
- AC11 (R6) Given Email is `user@example.com` and Password is `Abcdef1!`, when the user clicks Submit, then a toast with the exact text `Login successful!` appears and no validation errors are visible. Check: manual: 1. Enter the specified values. 2. Submit and verify the toast text and absence of errors.
- AC12 (R6) Given the success toast has appeared, when 3 seconds elapse, then the toast is no longer visible. Check: manual: 1. Submit valid values. 2. Start timing when the toast appears. 3. Verify it disappears after 3 seconds.
- AC13 (R7) Given valid values are entered, when the user clicks Submit, then no network/API request is issued. Check: log check: 1. Clear the browser Network panel. 2. Submit valid values. 3. Verify no request is added.
- AC14 (R7) Given invalid values are entered, when the user clicks Submit, then no network/API request is issued. Check: log check: 1. Clear the browser Network panel. 2. Submit an empty form. 3. Verify no request is added.
- AC15 (R8) Given the page is viewed at 375×812 and 768×1024, when the form is displayed, then both fields and Submit remain visible and usable without horizontal page scrolling. Check: screenshot: capture each viewport and verify the stated layout.
- AC16 (R8) Given the page is viewed at 1280×800, when the form is displayed, then both fields and Submit remain visible and usable without horizontal page scrolling. Check: screenshot: capture the viewport and verify the stated layout.

## 5. Technical design
The existing React entry component is `src/App.tsx`; implement the form and client-side state there. Update `src/App.css` and, if needed for page-wide responsive behavior, `src/index.css`. Keep validation and toast state in the frontend; do not add persistence, API calls, authentication, session state, or routing. Preserve the specified custom email error instead of allowing native browser validation UI to replace it. A composition error must identify the missing character category or categories; the ticket does not prescribe its exact wording. No test runner or test files are currently present, so the planned checks above use browser/manual verification.

## 6. Risks and open points
- The ticket gives no literal copy for password composition errors. The acceptance criterion requires the message to identify the missing category; exact phrasing is left to implementation.

## 7. Traceability
| Requirement | Acceptance criteria | Planned check |
|---|---|---|
| R1 | AC1–AC2 | Manual form and input-type checks |
| R2 | AC3–AC5 | Manual required, format, and whitespace checks |
| R3 | AC6–AC7 | Manual length-boundary and composition checks |
| R4 | AC3–AC4, AC6–AC9 | Manual field-level error and no-toast checks |
| R5 | AC10 | Manual correction and resubmission |
| R6 | AC11–AC12 | Manual success-toast and 3-second dismissal |
| R7 | AC13–AC14 | Browser Network panel log check |
| R8 | AC15–AC16 | Screenshots at specified viewports |
