# Portfolio Pro Test Suite

## How to Run
1. Install dependencies: `npm install vitest jsdom @testing-library/react @testing-library/jest-dom supertest`
2. Run tests: `npm test` or `npx vitest`

## Test Coverage

### `app.test.js`
- Verifies the hero section displays the correct name and role
- Confirms the about section renders with proper content
- Checks that all three project cards show titles and descriptions
- Tests contact form validation for empty/invalid submissions
- Validates success message appears after simulated form submission

### `api.test.js`
- Tests the `/api/contact` endpoint with valid and invalid payloads
- Verifies validation error responses (400 status)
- Confirms successful email submission response (200 status)
- Tests server error handling when email service fails (500 status)
- Validates the health check endpoint returns correct status

Note: The API tests use mocked versions of Resend and express-validator to isolate functionality.