# IA-Driven Refactor: Legacy to Page Object Model

LLM-driven migration of Playwright test scripts from hardcoded selectors to the **Page Object Model (POM)** design pattern.

## Target Application

[The Internet - HerokuApp](https://the-internet.herokuapp.com) — pages tested:

- **Login** (Form Authentication)
- **Checkboxes**
- **Dropdown**
- **Drag and Drop**
- **Add/Remove Elements**

## Project Structure

```
├── legacy/                        # Original scripts with hardcoded selectors
│   ├── login.spec.js
│   ├── checkboxes.spec.js
│   ├── dropdown.spec.js
│   ├── drag-and-drop.spec.js
│   └── add-remove-elements.spec.js
├── refactored/
│   ├── pages/                     # Page Object Model classes
│   │   ├── LoginPage.js
│   │   ├── CheckboxesPage.js
│   │   ├── DropdownPage.js
│   │   ├── DragAndDropPage.js
│   │   └── AddRemoveElementsPage.js
│   └── tests/                     # Refactored test scripts
│       ├── login.spec.js
│       ├── checkboxes.spec.js
│       ├── dropdown.spec.js
│       ├── drag-and-drop.spec.js
│       └── add-remove-elements.spec.js
├── prompts.md                     # LLM prompts used during migration
├── playwright.config.js
└── package.json
```

## Setup

```bash
npm install
npx playwright install chromium
```

## Running Tests

```bash
# Run all tests (legacy + refactored)
npm test

# Run only legacy tests
npm run test:legacy

# Run only refactored (POM) tests
npm run test:refactored
```

## Tools Used

- **Framework:** Playwright
- **Language:** JavaScript
- **AI:** Claude (Anthropic)
- **IDE:** VS Code
