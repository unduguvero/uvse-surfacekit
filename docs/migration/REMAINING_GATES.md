# UVSE SurfaceKit remaining acceptance gates

- [ ] Install exact pnpm lockfile and verify dependencies without overrides that mask security defects.
- [ ] Run `pnpm lint`, `pnpm typecheck`, `pnpm test:components` and `pnpm build` successfully.
- [ ] Pack the distributable and verify compiled ESM, declarations, CSS and public subpath exports.
- [ ] Run Next.js 16 and Vite 8 clean-consumer SSR, hydration, theme and React-singleton tests.
- [ ] Restore or redesign Storybook and component demo catalog using UVSE-neutral content.
- [ ] Re-establish accessibility, keyboard/focus and responsive tests for components and stories.
- [ ] Restore/recreate visual regression baselines based on UVSE screenshots (do not reuse old-brand binaries blindly).
- [ ] Add clean Astro/Starlight React-island consumer: SSR, client hydration, portal and theme behavior.
- [ ] Validate token ownership against actual UVSE requirements before replacing defaults.
- [ ] Verify historical branding and references in imported source. Keep licensing notices.
- [ ] Resolve dependency audit issues and complete release policy/branch-protection checks.
- [ ] Perform separate, explicitly requested integration into consuming apps. This branch does **not** modify `uvse` or `uvse-web`.
