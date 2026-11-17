# UVSE SurfaceKit outstanding acceptance gates

## Imported in this feature branch

- [x] Upstream 61 components and 12 patterns with source and unit tests.
- [x] Root and package manifests, scripts, styles, TS/ESLint configs.
- [x] Next.js/Vite clean-consumer test fixtures.
- [x] 73 component/pattern Storybook stories, neutral introduction and theme decorator.
- [x] LICENSE, NOTICE and THIRD_PARTY_NOTICES preserved.
- [x] Package namespace changed to `@uvse/surfacekit`.

## Pending independent verification

- [ ] Install using frozen lockfile.
- [ ] Run `pnpm contract:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:components` and `pnpm build`.
- [ ] Run `pnpm test:consumers` against clean Next.js 16/Vite 8 installed tarball consumers.
- [ ] Run `pnpm build-storybook` and `pnpm test:storybook`.
- [ ] Approve keyboard/focus, accessibility, responsive and visual baseline behavior.
- [ ] Implement and verify an Astro/Starlight consumer before claiming Astro support.
- [ ] Review UVSE color/tokens and app-independent branding.
- [ ] Run dependency audit, license checks and determine whether a private immutable release can be published.
- [ ] Confirm GitHub Actions is enabled/configured: feature branch attempts currently have zero jobs and `startup_failure`.
- [ ] Conduct independent review and approve merge into `uvse-surfacekit/main`.
- [ ] Test actual downstream integration only after separate authorization; this branch does not modify `uvse` or `uvse-web`.

**Current state:** Imported and committed to feature branch; acceptance unverified.
