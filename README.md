# Blogger BDD Automation

End-to-end **API** and **UI** tests for a blogging application using Cucumber (BDD) with Playwright.

## Tech Stack

- Node.js / TypeScript
- Cucumber (`@cucumber/cucumber`)
- Playwright (`@playwright/test`) — request API for backend tests, browser API for UI tests
- TS runtime with `tsx`
- `cross-env` for cross-platform environment variables

## Project Structure

```text
blogger-playwright/
├── cucumber.js                           # Cucumber profiles (default, api, ui)
├── tsconfig.json
├── package.json
├── reports/
│   ├── cucumber-report.html              # Combined report
│   ├── api-report.html                   # API-only report
│   └── ui-report.html                    # UI-only report
└── tests/cucumber/
    ├── support/                          # Shared configuration
    │   ├── config.ts                     # Endpoints, headers, test users
    │   └── environments/
    │       ├── index.ts                  # Environment loader
    │       ├── dev.ts                    # Dev URLs (localhost)
    │       └── prod.ts                   # Prod URLs
    ├── api/                              # API / backend tests
    │   ├── features/
    │   │   ├── auth.feature
    │   │   ├── blogs.feature
    │   │   ├── comments.feature
    │   │   └── user-profile.feature
    │   ├── step-definitions/
    │   │   ├── auth.steps.ts
    │   │   ├── blogs.steps.ts
    │   │   ├── comments.steps.ts
    │   │   └── user-profile.steps.ts
    │   └── support/
    │       ├── world.ts                  # BloggerWorld (API request contexts)
    │       └── hooks.ts                  # API lifecycle hooks
    └── ui/                               # UI / browser tests
        ├── features/
        │   ├── auth-ui.feature
        │   ├── blog-list-ui.feature
        │   ├── blog-detail-ui.feature
        │   ├── blog-crud-ui.feature
        │   ├── user-profile-ui.feature
        │   └── navigation-ui.feature
        ├── step-definitions/
        │   ├── auth-ui.steps.ts
        │   ├── blog-list-ui.steps.ts
        │   ├── blog-detail-ui.steps.ts
        │   ├── blog-crud-ui.steps.ts
        │   ├── user-profile-ui.steps.ts
        │   └── navigation-ui.steps.ts
        └── support/
            ├── world.ts                  # BloggerUIWorld (Playwright browser)
            └── hooks.ts                  # Browser launch/close lifecycle
```

## What Is Covered

### API Tests (`tests/cucumber/api/`)

| Feature | Scenarios |
|---------|-----------|
| Authentication | Sign-up, sign-in, refresh token negative cases |
| Blogs | CRUD lifecycle, listing, search, pagination, validation |
| Comments | Create/read/delete, embedded comments, validation |
| User Profile | Read, update, auth/validation scenarios |

### UI Tests (`tests/cucumber/ui/`)

| Feature | Scenarios |
|---------|-----------|
| Authentication | Register, login, logout, validation errors, guard redirects |
| Blog Listing | View list, blog cards, pagination, search |
| Blog Detail | View post, comments, add comment, navigation |
| Blog CRUD | Create, edit, delete posts, route guard protection |
| User Profile | View/update profile, route guard protection |
| Navigation | Navbar states (guest/logged-in), 404 page |

## Configuration

### Environment Profiles

URLs are configured per environment in `tests/cucumber/support/environments/`:

| Environment | API URL | UI URL |
|-------------|---------|--------|
| `dev` (default) | `http://localhost:8081` | `http://localhost:4200` |
| `prod` | `https://api.blogger.example.com` | `https://blogger.example.com` |

Set the target environment via `TEST_ENV`:

```bash
TEST_ENV=prod npm run test:api
```

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `TEST_ENV` | Environment profile (`dev` / `prod`) | `dev` |
| `API_BASE_URL` | Override API base URL | from environment |
| `UI_BASE_URL` | Override UI base URL | from environment |
| `HEADLESS` | Run browser headed (`false` to show) | `true` |

## Installation

```bash
npm install
npx playwright install chromium
```

## Run Tests

### All Tests

```bash
npm test
```

### API Tests Only

```bash
npm run test:api                   # API tests (dev)
npm run test:api:dev               # API tests (explicit dev)
npm run test:api:prod              # API tests (prod)
```

### UI Tests Only

```bash
npm run test:ui                    # UI tests (dev, headless)
npm run test:ui:dev                # UI tests (explicit dev)
npm run test:ui:prod               # UI tests (prod)
npm run test:ui:headed             # UI tests with visible browser
```

### By Tag

```bash
# API tags
npm run test:bdd:auth
npm run test:bdd:blogs
npm run test:bdd:comments
npm run test:bdd:profile
npm run test:bdd:negative
npm run test:bdd:crud

# UI tags
npm run test:ui:auth
npm run test:ui:blogs
npm run test:ui:profile
npm run test:ui:nav
```

## Reports

| Report | Path |
|--------|------|
| Combined | `reports/cucumber-report.html` |
| API only | `reports/api-report.html` |
| UI only | `reports/ui-report.html` |

## How Context Is Managed

### API Tests — `BloggerWorld`

Defined in `tests/cucumber/api/support/world.ts`. Stores:
- API request contexts (unauthenticated and authenticated)
- Latest response, JWT tokens, user details
- Entity IDs (blog/comment) for chaining and cleanup

Hooks (`api/support/hooks.ts`):
- `Before`: creates unauthenticated API context
- `After`: deletes created blogs and disposes contexts

### UI Tests — `BloggerUIWorld`

Defined in `tests/cucumber/ui/support/world.ts`. Stores:
- Playwright browser, context, and page instances
- Auth state and test user details

Hooks (`ui/support/hooks.ts`):
- `Before`: launches Chromium browser
- `After`: closes browser and context

## Prerequisites

- Backend API running at the configured API URL
- Angular UI running at the configured UI URL (for UI tests)
- Chromium installed via `npx playwright install chromium`
