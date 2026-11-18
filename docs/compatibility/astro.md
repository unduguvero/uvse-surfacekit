# Astro + Starlight compatibility

The isolated consumer fixture in `tests/consumers/fixtures/astro` tests a compiled, tarball-installed `@uvse/surfacekit` package in a new Astro + Starlight app. This is a **compatibility harness**, not a new documentation site for the larger platform.

## Versions staged for the fixture

- Astro `7.4.12`
- `@astrojs/react` `7.1.9`
- `@astrojs/starlight` `0.43.1`
- React and React DOM `19.3.1`
- Starlight Tailwind compatibility `@astrojs/starlight-tailwind` `5.0.0`
- Tailwind CSS + `@tailwindcss/vite` `4.3.5` (isolated fixture only)
- Starlight Content Layer collection registered in `src/content.config.ts` using `docsLoader()` and `docsSchema()`

All are exact-version dependencies in the isolated fixture to keep the acceptance reproducible. Upgrade them deliberately and re-run the suite.

## Run

From the repository root:

```bash
corepack pnpm install --frozen-lockfile
corepack pnpm exec playwright install chromium
corepack pnpm test:astro
```

The runner:
1. Builds `packages/ui` and packs the distributable.
2. Copies the Starlight fixture into an isolated temporary directory, outside the workspace.
3. Installs published framework dependencies and the packed UI tarball.
4. Loads the registered Starlight docs collection, produces a static site, and checks the generated `dist/index.html` homepage. If it is absent, the runner reports generated files and build output.
5. Starts Astro's preview server and runs Chromium.
6. Verifies the Starlight sidebar does not overlap the React island, then checks `client:load` hydration, button state, dark-theme tokens, portaled Dialog rendering, Escape dismissal and absence of browser errors.
7. Removes its temporary fixture.

Network access is required for the isolated package installation. The suite **passed locally on 2026-11-18**, reporting all five checks successful with Astro 7.4.12, @astrojs/react 7.1.9, Starlight 0.43.1 and React 19.3.1. This verifies the specified isolated fixture, not every Astro version or downstream application.

## Host-app requirements

In Astro, install `astro`, `@astrojs/react`, `react`, and `react-dom`, add the React integration to `astro.config`, and load `@uvse/surfacekit/globals.css` in your page or layout. Use `client:load`, `client:visible` or another supported Astro hydration directive for interactive React islands.

React portal content is rendered under `document.body`. Keep the semantic theme on the document root (e.g. `document.documentElement.classList.toggle("dark", true)`) so portaled content sees the same tokens.

Do not create a UVSE auth control center, public documentation deployment, or app integration in this repository.

## Coexisting with Starlight CSS

Starlight uses cascade layers for its layout and navigation, while SurfaceKit exports precompiled Tailwind v4 CSS with its own reset and utilities. Importing SurfaceKit CSS directly into a Starlight MDX page without Starlight's Tailwind compatibility layer can make the navigation sidebar cover interactive React controls. The fixture follows [Starlight's documented Tailwind setup](https://starlight.astro.build/guides/css-and-tailwind/): `@astrojs/starlight-tailwind`, the Tailwind v4 Vite plugin, and a compatibility stylesheet under `src/styles/starlight-tailwind.css` registered via `customCss`.

The original `@uvse/surfacekit/globals.css` import remains intact in the MDX page: the test still consumes the actual compiled tarball. The browser gate includes a hit-test at the center of the counter button and rejects layouts where the Starlight sidebar intercepts pointer events. Do **not** use Playwright `force: true`, hide Starlight navigation, or disable pointer events to bypass a genuine layout regression. The compatibility implementation passed `pnpm test:astro` locally on 2026-11-18; repeat that check after dependency or stylesheet changes.
