# Astro + Starlight consumer fixture

This fixture is intentionally **outside** the root pnpm workspace and is installed into a temporary directory by `node tests/consumers/astro.mjs`. It exercises the **packed, compiled artifact**, not a source alias or a workspace symlink.

Pinned versions are individually reviewable in `package.json`. On the test run the placeholder `file:` dependency is replaced with the newly packed `@uvse/surfacekit` tarball.

Acceptance: Starlight static build, HTML server render, Astro React `client:load` hydration, counter interaction, light/dark CSS tokens and a portaled Dialog.

Requires network to install the independent fixture, Node 24, pnpm and Playwright Chromium. This does **not** create or deploy a UVSE documentation website.

## Starlight + Tailwind layout isolation

This fixture installs `@astrojs/starlight-tailwind@5.0.0`, Tailwind v4, and `@tailwindcss/vite` as **fixture-only dependencies**. It registers Starlight's recommended cascade compatibility stylesheet via `customCss` to prevent Tailwind's preflight and theme layers from overriding Starlight's sidebar layout. It keeps the real packed `@uvse/surfacekit/globals.css` import in `src/content/docs/index.mdx`.

The browser runner fails if an unrelated page element blocks the button's center. Never bypass this with forced clicks.
