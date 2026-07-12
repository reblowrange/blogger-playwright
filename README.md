# Blogger API BDD Automation

This repository contains API automation tests for a blogging application using Cucumber (BDD) with Playwright request context.

## Tech Stack
- Node.js
- TypeScript
- Cucumber (`@cucumber/cucumber`)
- Playwright request API (`@playwright/test`)
- TS runtime with `tsx`

## Project Structure

```text
blogger-playwright/
  tests/
    cucumber/
      features/
        auth.feature
        blogs.feature
        comments.feature
        user-profile.feature
      step-definitions/
        auth.steps.ts
        blogs.steps.ts
        comments.steps.ts
        user-profile.steps.ts
      support/
        config.ts
        world.ts
        hooks.ts
  cucumber.js
  tsconfig.json
  package.json
  .env.example
  reports/
```

## What Is Covered

Feature files currently cover:
- Authentication
  - Sign-up
  - Sign-in
  - Refresh token negative cases
- Blogs
  - CRUD lifecycle
  - Search
  - Pagination
  - Validation and error handling
- Comments
  - Create/read/delete
  - Embedded comments in blog
  - Validation and negative cases
- User Profile
  - Read profile
  - Update profile
  - Auth/validation scenarios

## Configuration

Runtime config is centralized in `tests/cucumber/support/config.ts`.

Key configurable items:
- Base URL (`BASE_URL` env var fallback)
- Default headers
- Endpoint paths
- Reusable test user templates

Environment example:

```env
BASE_URL=http://localhost:8081
```

## Installation

```bash
npm install
```

## Run Tests

Run complete suite:

```bash
npm run test:bdd
```

Run by tag:

```bash
npm run test:bdd:auth
npm run test:bdd:blogs
npm run test:bdd:comments
npm run test:bdd:profile
npm run test:bdd:negative
npm run test:bdd:crud
```

## Reports

Cucumber HTML report is generated at:
- `reports/cucumber-report.html`

A backend-gap summary can be tracked in:
- `bdd-test-report.md`

## How Context Is Managed

Shared scenario state is handled by `BloggerWorld` in `tests/cucumber/support/world.ts`.

It stores:
- API contexts (unauthenticated and authenticated)
- Latest response object
- JWT token
- User details
- Entity IDs (blog/comment) for chaining and cleanup

Hooks in `tests/cucumber/support/hooks.ts`:
- `Before`: creates API context
- `After`: deletes created blogs and disposes contexts

## Notes

- Ensure backend API is running and reachable at `BASE_URL` before execution.
- Tests depend on API contracts matching endpoint behavior in `config.ts` and feature expectations.
