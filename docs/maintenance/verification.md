# Local verification and manual release approval

GitHub Actions is currently unavailable for account reasons. **Do not treat missing remote CI as a package defect or a reason to make unrelated repository changes.** Until GitHub Actions returns, use explicit local acceptance evidence and reviewed commits.

## Baseline already observed on the original merged foundation

- Component contracts: 61 components, 12 patterns, 73 Storybook module stories.
- Component unit tests: 212 passed.
- Clean installed-tarball Next.js and Vite tests: 12 passed.
- Storybook browser/a11y tests: 306 passed.
- Package build, TypeScript and ESLint: passed.
- Storybook production build: passed.

These observations were supplied from the original feature branch before the current dependency upgrades.

## Acceptance on the maintenance branch

```bash
corepack enable
corepack pnpm install --no-frozen-lockfile
corepack pnpm install --frozen-lockfile
corepack pnpm contract:check
corepack pnpm verify:ci
corepack pnpm build-storybook
corepack pnpm test:storybook
corepack pnpm exec playwright install chromium
corepack pnpm test:astro
corepack pnpm check:production-licenses
corepack pnpm check:attributions
git diff --check
```

Also review responsive Storybook screens, keyboard navigation, focus restoration, token overrides, dark mode and color contrast. Investigate React console warnings rather than hiding them.

Record the resulting commit, package versions and test summaries in a pull request. An Astro fixture committed to the repository is **not** evidence of a passing Astro test. After the full suite is green, the follow-up PR can be merged manually; no GitHub Actions workaround is required.
