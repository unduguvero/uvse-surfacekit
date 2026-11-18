# @uvse/eslint-config

Private flat ESLint configurations for the UVSE SurfaceKit repository. Config packages are internal infrastructure, **not** published consumer dependencies.

Exports:
- `@uvse/eslint-config/base` — base rules and repository ignores
- `@uvse/eslint-config/react-internal` — React library and hooks rules
- `@uvse/eslint-config/next-js` — optional Next.js-specific rules for consumer fixtures

The exact dependency cohort is managed in the root `pnpm-workspace.yaml` catalog. Some React ESLint plugins may need an explicit, narrowly scoped peer exception while their metadata catches up with ESLint 10. Avoid blanket peer-dependency exclusions.

Run `pnpm lint` after changes. GitHub Actions is currently unavailable for this account, so locally recorded lint, type, unit, consumer and Storybook results form the manual review evidence until that changes.
