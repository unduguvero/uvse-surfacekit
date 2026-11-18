# Local verification and manual release approval

GitHub Actions is currently unavailable for account reasons. **Do not treat missing remote CI as a package defect or a reason to make unrelated repository changes.** Until GitHub Actions returns, use explicit local acceptance evidence and reviewed commits.

## Baseline already observed on the original merged foundation

- Component contracts: 61 components, 12 patterns, 73 Storybook module stories.
- Component unit tests: 212 passed.
- Clean installed-tarball Next.js and Vite tests: 12 passed.
- Storybook browser/a11y tests: 306 passed.
- Package build, TypeScript and ESLint: passed.
- Storybook production build: passed.

The preceding baseline observations were supplied from the original feature branch before the current dependency upgrades. Newer evidence from 2026-11-18 confirms **306/306 Storybook tests** on the maintenance branch and **five passing Astro/Starlight checks**. The full refreshed dependency/consumer and release gate remains pending.

## Acceptance on the maintenance branch

```bash
corepack enable
corepack pnpm install --no-frozen-lockfile
corepack pnpm install --frozen-lockfile
corepack pnpm browsers:install # downloads the version-matched Chromium/headless shell
corepack pnpm contract:check
corepack pnpm verify:ci
corepack pnpm build-storybook
corepack pnpm test:storybook
corepack pnpm test:astro
corepack pnpm check:production-licenses
corepack pnpm check:attributions
git diff --check
```

Also review responsive Storybook screens, keyboard navigation, focus restoration, token overrides, dark mode and color contrast. Investigate React console warnings rather than hiding them.

Record the resulting commit, package versions and test summaries in a pull request. The Astro/Starlight fixture **did pass locally on 2026-11-18**, with five checks covering SSR, unobstructed sidebar layout, React hydration, semantic themes and Dialog portal behavior. Repeat it after changes. After the full suite is green, the follow-up PR can be merged manually; no GitHub Actions workaround is required.

## Playwright browser installation after upgrades

Playwright downloads browser binaries independently of `pnpm install`. An upgraded `@playwright/test` may require a different Chromium headless-shell build. If clean-consumer or Storybook browser tests show `browserType.launch: Executable doesn't exist`, run `corepack pnpm browsers:install` first, then repeat the tests. This installs the Chromium version matched to the current package. Do **not** weaken SSR diagnostics or delete failing assertions to work around a missing browser executable. On Ubuntu, if the browser reports missing system libraries, install the documented Linux dependencies separately using `corepack pnpm exec playwright install-deps chromium` with appropriate system permissions.
