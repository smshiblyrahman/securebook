# Securebook E2E Tests (Playwright)

## Prerequisites

- Node.js 20+
- Frontend running on port 3001: `cd frontend && npm run dev`
- API Gateway + User/Post/Feed services running (or use Docker Compose)

## Run tests

```bash
cd tests/e2e
npm install
npx playwright install chromium
PLAYWRIGHT_BASE_URL=http://localhost:3001 npm test
```

## Options

- `npm run test:headed` – run with browser visible
- `npm run report` – open last HTML report
- `PLAYWRIGHT_BASE_URL=http://localhost:3001` – set frontend URL (default: http://localhost:3001)

## CI

In CI, set `CI=1` and ensure the app is up before running:

```bash
PLAYWRIGHT_BASE_URL=http://localhost:3001 CI=1 npm test
```
