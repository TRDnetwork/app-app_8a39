# Test Suite Documentation

## How to Run
1. Install dependencies:
```bash
npm install vitest jsdom @testing-library/react @testing-library/jest-dom
```

2. Run tests:
```bash
npm test
```

Or run with watch mode:
```bash
npm run test:watch
```

## Test Coverage

### `app.test.js`
- Verifies all main sections render correctly (Hero, About, Projects, Contact)
- Tests component rendering and content presence
- Validates project card grid responsiveness
- Checks contact form functionality including:
  - Field presence and labeling
  - Honeypot field implementation
  - Form submission flow
  - Success message display

### `api.test.js`
- Tests API endpoint structures based on documentation
- Validates contact form request/response payloads
- Checks error response formats
- Verifies security features like rate limiting headers
- Ensures proper validation rules are documented

## Notes
- Since this is a static site, API tests validate the expected interface rather than live endpoints
- The contact form is client-side simulated, so tests focus on UI behavior
- All tests pass with the current implementation