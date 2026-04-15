# Prompts Used for LLM-Driven Migration to Page Object Model

This document records the prompts used with **Claude (Opus)** to migrate legacy Playwright test scripts into the **Page Object Model (POM)** design pattern.

---

## Prompt 1 — Element Identification

> **Goal:** Have the AI analyze the legacy scripts and identify all UI elements and their selectors.

```
I have the following legacy Playwright test script for the Login page on
"The Internet" HerokuApp (https://the-internet.herokuapp.com/login).
The script uses hardcoded selectors. Please analyze it and list every
UI element, its current selector, and whether the selector is fragile
or robust. Suggest improvements.

<legacy code pasted here>
```

### AI Response Summary

The AI identified these elements in the login script:

| Element          | Current Selector              | Fragile? | Suggestion                    |
|------------------|-------------------------------|----------|-------------------------------|
| Username input   | `#username`                   | No       | ID selector is stable         |
| Password input   | `#password`                   | No       | ID selector is stable         |
| Submit button    | `button[type="submit"]`       | Medium   | Could use `getByRole('button')` |
| Flash message    | `#flash`                      | No       | ID selector is stable         |
| Subheader        | `.subheader`                  | Medium   | Class could change            |
| Logout button    | `a[href="/logout"]`           | No       | Attribute selector is stable  |

This same analysis was repeated for each of the 5 legacy scripts (Checkboxes, Dropdown, Drag and Drop, Add/Remove Elements).

---

## Prompt 2 — Page Object Class Generation

> **Goal:** Generate a Page Object class for each page under test.

```
Based on the element analysis above, generate a Page Object Model class
in JavaScript for the Login page. Requirements:
- Constructor receives a Playwright `page` object
- All selectors are encapsulated as locator properties in the constructor
- Expose action methods: navigate(), login(username, password), logout()
- Expose getter methods for assertion targets (flash message, subheader)
- Use module.exports for CommonJS compatibility
```

### AI Response Summary

The AI generated `LoginPage.js` with:
- Locators defined once in the constructor
- `navigate()` using relative path with `baseURL`
- `login(username, password)` composing fill + click
- `logout()` clicking the logout link
- Locator properties exposed for assertions in test files

The same prompt pattern was adapted for each page:
- **CheckboxesPage** — `navigate()`, `toggleCheckbox(index)`, `checkAll()`, `getCheckboxCount()`
- **DropdownPage** — `navigate()`, `selectOption(value)`, `getSelectedValue()`, `getDefaultSelectedOption()`
- **DragAndDropPage** — `navigate()`, `dragAToB()`, column header locators
- **AddRemoveElementsPage** — `navigate()`, `addElement()`, `addElements(count)`, `removeFirstElement()`

---

## Prompt 3 — Test Script Refactoring

> **Goal:** Refactor the legacy test scripts to use the generated Page Object classes.

```
Now refactor the legacy login test script to use the LoginPage class.
Requirements:
- Import the LoginPage from '../pages/LoginPage'
- Use test.describe() to group related tests
- Use test.beforeEach() to instantiate the page object and navigate
- Replace all hardcoded selectors with page object methods/properties
- Keep the EXACT same assertions and test behavior
- Use Playwright's expect() for all assertions
```

### AI Response Summary

The AI produced a clean refactored test that:
- Groups tests under `test.describe('Login Page', ...)`
- Creates the page object in `beforeEach`
- Replaces `page.locator('#username').fill(...)` with `loginPage.login(...)`
- Keeps all original assertions intact using page object locators

---

## Prompt 4 — Validation & Cross-Check

> **Goal:** Verify behavioral equivalence between legacy and refactored tests.

```
Compare the legacy login test script and the refactored version side by side.
Confirm that:
1. Every test case in the legacy script has a corresponding test in the refactored version
2. Every assertion is preserved (same expected text, same element)
3. No test behavior was added or removed
List any discrepancies.
```

### AI Response Summary

The AI confirmed:
- All 3 login test cases preserved (valid login + logout, invalid username, invalid password)
- All assertions identical (same expected text, same elements)
- No behavioral changes — only structural improvements (selector encapsulation, method extraction)
- Same pattern confirmed across all 5 test files (11 total test cases)

---

## Summary

| Step             | Prompt Purpose                          | Files Produced                    |
|------------------|-----------------------------------------|-----------------------------------|
| Identification   | Analyze selectors, find fragile ones    | (analysis only)                   |
| Generation       | Create Page Object classes              | 5 files in `refactored/pages/`    |
| Refactoring      | Rewrite tests using POM                 | 5 files in `refactored/tests/`    |
| Validation       | Confirm behavioral equivalence          | 11/11 tests pass in both versions |
