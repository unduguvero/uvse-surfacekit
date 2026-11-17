# Migration provenance

- Source repository: `miannilisso/surfacekit` (private)
- Pinned source commit: `db22aad33810fb8e1f3448ffbaeea5d50b6de491`
- Destination repository: `miannilisso/uvse-surfacekit`
- Destination branch: `feat/adopt-surfacekit-foundation-20261118`
- Adopted package: `@nwl/surfacekit` → `@uvse/surfacekit`
- Internal lint/tsconfig packages: `@nwl/*` → `@uvse/*`
- License: Apache-2.0; retain upstream and dependency notices
- Migration approach: reviewed Git object import of text-only, package-focused source. No git history rewrite and no mutation of the source repository.

## Initial scope

Packages, build scripts, colocated tests, TS/ESLint configs, CSS tokens, source notices and Next/Vite consumer fixtures. The original upstream marketing/demo app and binary assets are deliberately excluded in this phase.

## Mandatory validation

Install with frozen lockfile; run lint, typecheck, unit tests, package build, tarball validation, installed-tarball consumer checks, accessibility and visual gates before publication. No release, publish or main-branch merge is authorized by this migration.
