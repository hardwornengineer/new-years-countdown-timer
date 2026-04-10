# Project Conventions

## Runtime
- Use Bun as the runtime and package manager
- `bun <file>` to run scripts, `bun test` for tests, `bun install` for deps
- Use `Bun.serve()` for HTTP servers — no express
- Use `bun:sqlite` for SQLite, `Bun.file` for file I/O, `Bun.$` for shell commands

## CI / GitHub Actions
- Include a GitHub Actions workflow at `.github/workflows/ci.yml`
- CI should: install deps with `bun install`, run tests with `bun test`, build if applicable
- Use `actions/checkout@v4` and `oven-sh/setup-bun@v2`

## GitHub Pages
- If this is a static site or has a static build output, add a Pages deploy step to CI
- Use the `actions/upload-pages-artifact` and `actions/deploy-pages` actions
- Set `permissions: pages: write, id-token: write` on the deploy job

## General
- Always include a README.md describing the project
- Commit all files before finishing
