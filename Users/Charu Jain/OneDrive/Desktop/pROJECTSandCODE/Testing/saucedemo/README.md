# Playwright SauceDemo Automation Project

## Project Overview
This project automates major workflows of the SauceDemo e-commerce website using Playwright with JavaScript.

## Features Automated
- Valid Login
- Invalid Login
- Add to Cart
- Cart Validation
- Checkout Flow
- Screenshot Capture
- Assertions & Validations

## Tools & Technologies
- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)

## Project Structure

tests/
- login.spec.js
- invalidLogin.spec.js
- cart.spec.js
- checkout.spec.js
- saucedemo.spec.js

pages/
- LoginPage.js

## Run Tests

```bash
npx playwright test
```

## Run Specific Test

```bash
npx playwright test tests/cart.spec.js
```

## Author
Charu Jain
