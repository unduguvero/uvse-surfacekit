# Migration source and provenance

| Field | Value |
|---|---|
| Source repository | `miannilisso/surfacekit` |
| Source pinned commit | `db22aad33810fb8e1f3448ffbaeea5d50b6de491` |
| Destination repository | `miannilisso/uvse-surfacekit` |
| Destination feature branch | `feat/adopt-surfacekit-foundation-20261118` |
| Original package | `@nwl/surfacekit` |
| Migrated package | `@uvse/surfacekit` |
| License | Apache-2.0 |

## Imported

- The complete 252-file upstream `packages/` tree, including the package source, tests, CSS, build scripts, and shared lint/TypeScript configuration.
- All 20 files from `tests/consumers/`, retaining clean Next.js/Vite fixtures and browser checks.
- All 74 files from upstream `apps/web/stories/`, remapped to `apps/storybook/stories/`.
- Storybook theme decorator and its tests.
- Root dependency catalog, lockfile, Vitest configuration and root project tooling.
- Source license and notices.
- A new UVSE-neutral Storybook introduction, standalone Storybook configuration, CI workflow and module contracts.

## Intentionally excluded

- Upstream marketing and Next.js reference application, including assets and its application routes.
- Binary fonts, favicons, screenshots and upstream visual baselines.
- Upstream release automation and publication policies, pending UVSE review.
- Any changes to `uvse`, `uvse-web`, `uvse-api`, `uvse-nativekit` or other repositories.

The original target README was preserved as `docs/history/ORIGINAL_UVSE_README.md`. The original LICENSE and third-party notices remain intact. Renaming package imports does not transfer upstream release acceptance or establish consumer compatibility.

## Verification status

**Structural verification completed:** the destination Git tree contains all 252 upstream package files and all 20 consumer-fixture files; all 61 component and 12 pattern directories have the expected module entry, colocated test and Storybook story. Source imports were rewritten from `@nwl/` to `@uvse/`.

**Runtime verification pending:** no `pnpm install`, TypeScript, component test, Storybook build or Playwright consumer test has been executed successfully for this destination. GitHub Actions attempts on the feature branch currently terminate as `startup_failure` with zero jobs, indicating workflow execution has not begun. Investigate Actions repository/organization permissions, billing or workflow configuration before treating CI as operational.
