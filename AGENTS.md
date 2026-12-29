Repository Agent Instructions

This repository is a static website built with Vite, plain CSS, and vanilla JavaScript (with JSDoc), deployed to GitHub Pages.

Project Structure

• index.html — Main HTML entry point (keep asset paths relative, e.g., ./src/js/main.js).
• src/css/ — Plain CSS stylesheets using CSS custom properties (variables.css, main.css).
• src/js/ — Modular ES6 JavaScript files with full JSDoc type annotations (@param, @returns, @typedef).
• tests/unit/ — Vitest unit and JSDOM tests (*.test.js).
• tests/e2e/ — Playwright end-to-end browser and layout tests (*.spec.js).
• docs/specs/ — Feature specifications (SPEC.md at root for overall site spec).

Standard Commands

• Install dependencies: npm install
• Run unit tests (single pass): npm run test:unit
• Run E2E tests (headless, auto-starts preview server): npm run test:e2e
• Run all tests: npm test
• Production build: npm run build

Development Rules

1. Spec First: Never write tests or source code until SPEC.md (or a feature spec in docs/specs/) is written and approved by the user.
2. Tests Second: Write failing Vitest and Playwright tests covering all spec acceptance criteria before modifying index.html, src/css/, or src/js/.
3. GitHub Pages Safety: Never use root-relative paths starting with / (such as /assets/logo.png or /src/main.js). Always use relative paths (./) so the site works under https://<user>.github.io/<repo>/.
4. No Blocking Servers: Never run npm run dev or npm run preview directly in the terminal. Playwright manages the server automatically during npm run test:e2e.
