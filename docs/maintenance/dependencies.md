# Dependency refresh and reproducibility

The project uses one root pnpm workspace catalog to keep React, Storybook, Vite, Vitest, Tailwind, and shared tooling aligned.

## Verified stable version targets (18 November 2026)

| Cohort | Target |
| --- | --- |
| React and React DOM | `19.3.1` |
| Base UI React | `1.9.0` (native disabled buttons for Accordion/Collapsible) |
| Storybook core, React-Vite, a11y and Vitest addon | `10.6.7` |
| Vite | `8.3.8` |
| Vitest, browser-playwright and coverage-v8 | `5.1.0` |
| pnpm | `12.21.0` |
| TypeScript (compatibility pin) | `6.0.3`; typescript-eslint 8.73.0 has peer range `<6.1.0` |
| Astro isolated consumer | `7.4.12` |
| @astrojs/react isolated consumer | `7.1.9` |
| @astrojs/starlight isolated consumer | `0.43.1` |

The root catalog and package-manager version have been **staged** on this branch. The existing lockfile still describes the previous versions, so frozen installation is intentionally blocked until a networked workstation regenerates `pnpm-lock.yaml` and commits it.

## Refresh every catalog-managed package

From the maintenance branch on the workstation:

```bash
corepack enable
corepack pnpm install --no-frozen-lockfile
corepack pnpm deps:outdated
corepack pnpm deps:refresh
```

`deps:refresh` uses `pnpm up -r --latest` to resolve current stable dist-tags, while a targeted TypeScript `6.0.3` workspace override prevents the unsupported TypeScript 7 major upgrade. It then regenerates the lockfile, asserts the compiler version, verifies peer compatibility, checks a frozen reinstall, and runs all package and framework consumers. Remove the override only when typescript-eslint officially declares TypeScript 7 compatibility and the complete suite passes. A failed check must be repaired before the lockfile is committed. **No force flags or broad peer-override workarounds are allowed.**

Review `pnpm-workspace.yaml`, package manifests, the lockfile, `pnpm peers check`, supply-chain policy exemptions and the release notes of any major upgrades. Do not auto-upgrade from an untrusted registry mirror.

```bash
git diff --check
git diff --stat
git add pnpm-workspace.yaml pnpm-lock.yaml package.json apps/storybook/package.json
git commit -m "chore(deps): refresh stable workspace catalog and lockfile"
git push origin feat/astro-compat-package-refresh-20261118
```

The `git add` arguments are a minimum: include any other package manifests actually changed by pnpm before committing. Do not merge while the lockfile is inconsistent.

## Why this step remains local

This assistant can commit source changes via the connected GitHub repository, but it cannot run pnpm/npm against private repository contents on your Ubuntu workstation or regenerate an authenticated lockfile in that environment. The dependency refresh is therefore a **real staged version update, not yet a completed verified installation**.

## Base UI 1.9 disabled trigger transition

Native Accordion and Collapsible trigger buttons now use the standard HTML `disabled` attribute rather than requiring `aria-disabled="true"`. Tests assert `.toBeDisabled()` and the accordion trigger retains native, `data-disabled`, and legacy ARIA styling selectors. Modal scroll-restoration tests wait for cleanup after React unmount without mutating global styles. Verify all three regressions on the refreshed dependency installation before merging PR #2.

## Browser binary synchronization

The version of `@playwright/test` in the refreshed workspace dictates which Chromium headless-shell binary is required. `pnpm install` installs JavaScript packages, not the Playwright browsers. The refresh script now runs `pnpm browsers:install` immediately after dependency/lockfile validation and before SSR, Next/Vite, Storybook and Astro tests. If you change Playwright manually, rerun the browser installation prior to consumer tests.
