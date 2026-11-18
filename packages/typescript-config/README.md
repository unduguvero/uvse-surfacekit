# @uvse/typescript-config

Strict TypeScript configurations shared by the UVSE SurfaceKit package and its internal test tooling.

- `base.json`: ES2022 and strict compiler defaults
- `react-library.json`: React JSX and bundler-compatible module resolution
- `nextjs.json`: an optional configuration for separate Next.js consumer fixtures

The `packages/ui` build emits declarations and ESM files through its dedicated build tsconfig; Storybook and Astro build with their own framework compilers. Never publish these private workspace configuration packages as public UI exports.

Versions are pinned through the root pnpm catalog. Validate with `pnpm typecheck`, `pnpm build`, and the clean framework consumers after dependency changes.
