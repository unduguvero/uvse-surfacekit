# UVSE SurfaceKit

**UVSE SurfaceKit** is the standalone React 19 design-system library for UVSE web interfaces. This repository contains 61 reusable components, 12 application patterns, themes, package distributions, and an interactive Storybook gallery.

- **Package:** `@uvse/surfacekit`
- **Repository:** `unduguvero/uvse-surfacekit`
- **Stack:** React 19, TypeScript, Tailwind CSS v4, Base UI, Vitest and Storybook
- **Consumers:** Next.js and Vite verified locally; Astro + Starlight clean-tarball consumer verified locally on 2026-11-18
- **Boundaries:** Browser React UI only. Authentication, permissions, domain state, and finance are owned by consuming applications; React Native is managed independently.

All work here is restricted to this repository. No files in `uvse`, `uvse-web` or other repositories are modified.

## Requirements

Use Node 24.22.3 from `.nvmrc` and pnpm 12.21.0 from `package.json`. Corepack manages the required version; selecting the pin does not change the workstation default.

```bash
corepack enable
corepack pnpm install --frozen-lockfile
corepack pnpm contract:check
corepack pnpm verify:ci
```

Run the standalone gallery:

```bash
corepack pnpm storybook
# Opens Storybook on http://localhost:6006
```

## Test matrix

| Test | Command | Baseline |
| --- | --- | --- |
| Component contracts | `pnpm contract:check` | 61 components, 12 patterns, 73 stories |
| Package lint, types, unit tests and build | `pnpm verify` | Last locally confirmed: 212 tests passed |
| Next.js / Vite installed-tarball checks | `pnpm test:consumers` | Last locally confirmed: 12 tests passed |
| Storybook browser/accessibility tests | `pnpm test:storybook` | Last locally confirmed: 306 tests passed |
| Storybook production output | `pnpm build-storybook` | Last locally confirmed: passed |
| Astro 7 / Starlight isolated consumer | `pnpm test:astro` | **Passed locally 2026-11-18** (5 checks; Astro 7.4.12, Starlight 0.43.1) |
| Combined local verification | `pnpm verify:local` | Requires browser/network |

The 530-test baseline was established on the original merged foundation. On the refreshed dependency branch, Storybook passed **306/306** and the isolated Astro/Starlight fixture passed all five checks on 2026-11-18. **Next.js/Vite consumer tests, final dependency lockfile, licensing/attribution and other release checks still need complete local confirmation before merging PR #2.**

## Public imports

```tsx
import "@uvse/surfacekit/globals.css"
import { Button } from "@uvse/surfacekit/components/button"
import { Card } from "@uvse/surfacekit/components/card"
import { ResourceStatus } from "@uvse/surfacekit/patterns/resource-status"
```

Import from compiled package exports, never `packages/ui/src`. Host applications must provide one compatible React/React DOM instance and may override semantic CSS tokens for their brand.

## Workspace

```text
apps/
  storybook/             Browser component gallery and accessibility stories
packages/
  ui/                    Public component and pattern distribution
  eslint-config/         Private linting presets
  typescript-config/     Private TypeScript presets
tests/
  consumers/             Clean Next/Vite and isolated Astro/Starlight consumers
scripts/                 Contracts, license checks, package maintenance
docs/
  compatibility/         Framework-specific validation
  maintenance/           Local gates, versions and release process
```

## Dependencies and releases

A curated stable-version refresh is staged on the maintenance branch, including React, Storybook, Vite and Vitest; the lockfile must be regenerated on a networked workstation and all acceptance gates rerun before merging. See [dependency maintenance](docs/maintenance/dependencies.md).

The original upstream notices remain in `LICENSE`, `NOTICE`, `packages/ui/NOTICE` and `THIRD_PARTY_NOTICES.md`; these are legal attribution, not app branding. No immutable public package release is claimed.

## Documentation

- [UI package and distribution contract](packages/ui/README.md)
- [How to consume the UI package](packages/ui/USAGE.md)
- [Astro and Starlight compatibility](docs/compatibility/astro.md)
- [Dependency upgrades](docs/maintenance/dependencies.md)
- [Local verification and release gates](docs/maintenance/verification.md)
- [Storybook](apps/storybook/README.md)
