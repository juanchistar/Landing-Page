# Project Rules — BlockMaker Landing Page

## Git & Deployment Workflow

- **Direct to `main`**: All changes must be applied and pushed directly to the `main` branch (`origin/main`), unless the user explicitly asks to create a new branch or a Pull Request.
- **Pre-commit Build Check**: Before committing and pushing, always run `npm run build` (using `npm.cmd run build` in Windows PowerShell if `npm.ps1` is blocked by execution policy) to verify that the project compiles without errors.
