# UVSE SurfaceKit

UVSE SurfaceKit is an independent, reusable **React web component and enterprise-pattern library** for the Undugu Vero Social Ecosystem. Its published package identity is `@uvse/surfacekit`; the repository is `miannilisso/uvse-surfacekit`.

## Migration status

This feature branch imports the source for **61 components and 12 enterprise patterns** from the private upstream `miannilisso/surfacekit` repository at commit `db22aad33810fb8e1f3448ffbaeea5d50b6de491`. It also brings over colocated unit tests, reusable styles, build scripts, license notices, and the clean Next.js/Vite consumer fixtures. Source-derived counts are not acceptance results. **Build, test, browser and consumer verification is pending until CI runs.**

The upstream Next.js marketing/showcase application, Storybook demo application, binary font/image assets and visual-snapshot baselines have **not** been copied in this first package-focused migration. No Astro compatibility is claimed until a standalone Astro/Starlight consumer has been created and verified.

## Architecture and scope

- UI library: `packages/ui` (components, patterns, hooks, styles, package exports).
- Workspace lint and TypeScript configurations: `packages/eslint-config` and `packages/typescript-config`.
- Clean consumer fixtures: `tests/consumers` (React 19, Next.js 16, Vite).
- External app owners supply routing, authentication, tenants, role permissions, finance, data fetching and secrets. UI-level permission gates are only presentation affordances.
- The mobile design system remains `uvse-nativekit`; this browser React package is not a React Native library.

**Explicit scope:** Only this repository is being changed. `uvse`, `uvse-web`, `uvse-api`, and other repositories are unchanged.

## Local development

Use Node 24 and pnpm 12.9.1. From this repository root:

```bash
corepack enable
corepack pnpm install --frozen-lockfile
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm test:components
corepack pnpm build
corepack pnpm pack:ui
```

Clean, installed-tarball Next.js/Vite SSR/hydration checks (requires Playwright Chromium installed):

```bash
corepack pnpm exec playwright install chromium
corepack pnpm test:consumers
```

`pnpm verify:ci` covers the package gates plus installed-tarball consumers. Before merging, validate the actual CI results on this branch and inspect package exports. The upstream project had a more extensive Storybook/visual pipeline; the UVSE version needs an explicitly restored showcase before claiming parity for those gates.

## Storybook visual review

The migration also ports the 73 component/pattern stories and theme-decorator tests into `apps/storybook`. The showcase now has a separate UVSE-neutral introduction, without upstream marketing fonts/images. Run:

```bash
corepack pnpm storybook
corepack pnpm build-storybook
corepack pnpm test:storybook
```

The static build and browser accessibility stories are **not yet verified** on the target repository. A passing code import alone is not production acceptance.

## Consumer API (pending release)

```tsx
import { Button } from "@uvse/surfacekit/components/button"
import { Card } from "@uvse/surfacekit/components/card"
import "@uvse/surfacekit/globals.css"
```

Use only exported package paths. The CSS is precompiled; the consuming app owns its fonts and may override semantic tokens. Keep React and React DOM on a single compatible React 19 instance.

See `packages/ui/USAGE.md`, `docs/migration/SOURCE_PROVENANCE.md`, `docs/migration/REMAINING_GATES.md`, and `docs/history/ORIGINAL_UVSE_README.md`.

## License and attribution

The imported source is Apache-2.0 licensed. The original `LICENSE`, `NOTICE`, package NOTICE, and `THIRD_PARTY_NOTICES.md` are intentionally retained. The package namespace change does not remove upstream copyright or third-party notices.
