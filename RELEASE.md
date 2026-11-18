# UVSE SurfaceKit release checklist

There is **no automatically approved publication**. GitHub Actions is intentionally non-blocking because of an unresolved account-level configuration issue.

## Local acceptance

- [ ] `corepack pnpm install --frozen-lockfile` succeeds after any dependency bump
- [ ] `corepack pnpm contract:check`, `lint`, `typecheck`, component tests and package build pass
- [ ] Clean Next.js/Vite tarball consumers pass
- [ ] Storybook static build and browser/accessibility suite pass
- [ ] Astro/Starlight tarball fixture passes, including SSR/hydration/portals/theme behavior
- [ ] Check accessibility and keyboard interactions manually at mobile, tablet and desktop widths
- [ ] Review dependency audit, peer versions and provenance; preserve LICENSE, NOTICE and THIRD_PARTY_NOTICES
- [ ] Use `pnpm licenses:propose` to inspect every production dependency addition/removal and any new composite license expression; explicitly review and approve the canonical license policy, then regenerate notices with `pnpm generate:attributions` and rerun both legal checks
- [ ] Review and freeze the exact package tarball and SHA-256 digest, release notes and rollback instructions
- [ ] Approve the release and downstream integration explicitly

Do not publish on a feature branch. Avoid editing any other repository during these checks. See `docs/maintenance/verification.md` and `docs/maintenance/dependencies.md`.
