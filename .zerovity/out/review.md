# ZF-2 VERIFY review

**Recommendation: revise.** The form, state handling, composition checks, toast timer, and responsive styles match the intended behavior on inspection. Email validation accepts malformed addresses, and the tests cover only validator helpers rather than the form interactions and viewport requirements. No code-graph tools were available; review used the spec, implementation, and test files directly.

## Findings

| Rank | File / line | Finding and required fix |
|---|---|---|
| High | `src/loginValidation.ts:8` | The regex accepts malformed addresses such as `a@b..com`, so R2's format check is incomplete. Use validation that rejects consecutive dots in the domain (and other invalid domain syntax) and add a regression test for malformed addresses. |
| Medium | `test/loginValidation.test.ts:1` | The suite tests only helper return values; no test verifies rendering, submit/error/toast interactions, correction after errors, toast dismissal timing, network-free submit, or responsive viewports. Add component/browser tests for the untested ACs, including assertions for the 3-second dismissal and absence of requests. |

## Criteria status

| Criteria | Status | Evidence |
|---|---|---|
| AC1–AC2: labels, fields, button, initial state and input types | Code matches; not tested | `src/App.tsx:37-87`; no component test |
| AC3: empty values show exact errors and no toast | Validation messages tested; UI/no-toast not tested | `test/loginValidation.test.ts:5-8`; `src/App.tsx:20-35` |
| AC4: malformed email feedback | Partial; tested `abc@`, but another malformed address passes | `test/loginValidation.test.ts:10-12`; `src/loginValidation.ts:8-9` |
| AC5: email trimming and whitespace-only required error | Helper behavior tested and passes | `test/loginValidation.test.ts:14-17` |
| AC6–AC7: password length and category requirements | Helper behavior tested and passes | `test/loginValidation.test.ts:19-29` |
| AC8–AC9: independent field errors and no toast | Code appears correct; not tested | `src/App.tsx:23-35`; no form test |
| AC10: corrected input clears errors on change/resubmit | Code appears correct; not tested | `src/App.tsx:51-55,73-77`; no form test |
| AC11–AC12: success toast and 3-second dismissal | Code appears correct; not tested | `src/App.tsx:13-18,89-93`; no timer test |
| AC13–AC14: no network request | No request call is present in the form path; not tested | `src/App.tsx:20-35`; no network assertion |
| AC15–AC16: mobile, tablet and desktop usability | CSS constrains the card and page width; no viewport verification | `src/App.css:1-17,87-104`; no browser/screenshot check |

`pnpm test`, `pnpm build`, and `pnpm lint` all passed.
