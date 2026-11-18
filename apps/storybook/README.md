# UVSE SurfaceKit Storybook

The standalone Storybook workspace at `apps/storybook` contains **73 component/pattern stories**, plus a UVSE-specific introduction. It imports the compiled `@uvse/surfacekit` package and uses browser-backed accessibility and interaction tests.

```bash
corepack pnpm install --frozen-lockfile
corepack pnpm storybook
corepack pnpm build-storybook
corepack pnpm test:storybook
```

Use the toolbar to compare light and dark themes and manually review responsive behavior, focus handling, animations and portal placement.

A new local run on the 2026-11-18 maintenance branch passed **306/306 Storybook tests** following the dependency and accessibility updates. After subsequent framework or dependency changes, rerun the suite. The full Storybook build may emit non-blocking bundler warnings about large chunks and Next.js-style `use client` directives; investigate actual consumer behavior rather than hiding warnings.

Do not embed a platform login, secrets or organization data in Storybook examples.
