
# SauceDemo Login Automation – Shramii QA Assignment

## Project Overview

This project contains automated login tests for the SauceDemo website using Playwright and TypeScript.

The objective is to verify successful login and validate error handling for unsuccessful login attempts.

## Technologies Used

- TypeScript
- Playwright
- Node.js
- npm
- Visual Studio Code

## Test Scenarios

| Test ID | Scenario | Expected Result |
|---|---|---|
| AUTO001 | Standard user login | Login successful and Products page displayed |
| AUTO002 | Locked-out user login | Login rejected with locked-out error |
| AUTO003 | Invalid password | Login rejected with an error message |

## Browser Coverage

The test suite runs on:

- Chromium
- Firefox
- WebKit

Total: 9 browser-specific test executions.

## Installation

Install project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Run Tests

Run the complete test suite:

```bash
npx playwright test
```

List discovered tests:

```bash
npx playwright test --list
```

Run only the login tests:

```bash
npx playwright test tests/login.spec.ts
```

Open the HTML report:

```bash
npx playwright show-report
```

## Test Results

Latest recorded execution:

- Total tests: 9
- Passed: 9
- Failed: 0

All three login scenarios passed across Chromium, Firefox and WebKit.

## Application Under Test

https://www.saucedemo.com/

## Notes

This is an educational QA automation project prepared for the Shramii QA and Testing Assignment.

The application is a public demo website. Test credentials are used only for demonstration and testing purposes.
