# ZF-2 test gap analysis

Only `test/loginValidation.test.ts` runs in the repository's `pnpm test` command. Its five passing cases meaningfully cover required-field messages, the provided malformed email example, trimming, password length, and missing password categories. It does not exercise the React form or browser behavior.

| Behavior / criteria | Existing test | Gap | Test to add |
|---|---|---|---|
| Initial labels, fields, input types and no errors (AC1–AC2) | None | Input type, visible labels, masked password and initial state can break without failing tests. | Render `App` and assert labels, email/password input types, button and absence of errors. |
| Submit combinations, no-toast failure, correction (AC3–AC4, AC8–AC10) | Helper cases only | No test proves both validators run, errors are placed under the right fields, toast is withheld, or corrections clear errors. | Submit empty and individually invalid forms, assert exact field-level messages and no toast; correct and resubmit, then assert errors disappear. |
| Success toast and timeout (AC11–AC12) | None | Neither toast creation nor its 3-second timeout is guarded. | Submit valid values with fake timers; assert exact toast text before 3 seconds and absence at/after 3 seconds. |
| No network/API request (AC13–AC14) | None | Current code contains no request, but a future call could be added without a failing test. | Spy on fetch/request APIs and assert no calls on valid and invalid submits. |
| Responsive use at specified sizes (AC15–AC16) | None | CSS is not verified at the required mobile, tablet and desktop viewports. | Add browser viewport checks at 375×812, 768×1024 and 1280×800 for visible controls and no horizontal scrolling. |
| Invalid email syntax | `AC4: invalid email format is reported` tests `abc@` | `a@b..com` passes the current expression, so the existing example misses a malformed-domain case. | Add malformed-domain cases such as `a@b..com` and assert the exact invalid-email message. |
