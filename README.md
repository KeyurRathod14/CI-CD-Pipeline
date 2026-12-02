# Practical 9 — CI/CD Pipeline with GitHub Actions

A small calculator app with a three-stage pipeline:

**Lint → Test → Build**

Each stage is a separate GitHub Actions job. Test waits for Lint, and Build waits for Test. If Lint fails, Test and Build are skipped.

## Stages

| Stage | Command | What it checks |
| --- | --- | --- |
| Lint | `npm run lint` | ESLint (`no-unused-vars`, `eqeqeq`, `semi`) |
| Test | `npm test` | Calculator unit tests (Node test runner) |
| Build | `npm run build` | Copies `src/` into `dist/` and writes `dist/build.json` |

## Run it locally

```bash
npm install
npm run lint
npm test
npm run build
```

## What to demonstrate

Push this folder to a GitHub repository (the workflow file must be at `.github/workflows/ci.yml`). Open the **Actions** tab after each push.

### Scenario 1 — Successful pipeline

The code in this folder already passes every stage.

1. Commit and push the project as it is.
2. Open the workflow run.
3. Lint, Test, and Build all show **Passed**.

### Scenario 2 — Failed pipeline

Introduce a lint error on purpose. In `src/calculator.js`, add an unused variable inside `add`:

```js
function add(a, b) {
  const unusedResult = 0;
  return a + b;
}
```

1. Commit and push that change.
2. Lint shows **Failed** (`no-unused-vars`).
3. Test and Build show **Skipped**, because they depend on the previous job (`needs`).

### Scenario 3 — Fixed pipeline

Remove the `unusedResult` line so `add` is back to:

```js
function add(a, b) {
  return a + b;
}
```

1. Commit and push the fix.
2. Lint, Test, and Build all show **Passed** again.
