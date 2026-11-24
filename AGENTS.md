# UVSE SurfaceKit repository rules

**Scope:** edit only `unduguvero/uvse-surfacekit` unless a separate user request authorizes downstream work. Do not edit `uvse` or `uvse-web`.

- Preserve Apache-2.0 LICENSE, NOTICE and third-party notices.
- Use `@uvse/surfacekit` package exports and UVSE-neutral demo content. Do not reintroduce old source branding, demo marketing assets or copied migration notes.
- Keep auth, finance, domain permissions and tenant enforcement in consuming applications and backends, not the UI package.
- Build the library before consumer tests; use Node.js 24.22.3 and pnpm 12.21.0 from the repository's package-manager pin.
- For dependency upgrades, regenerate the pnpm lockfile and pass peer, frozen-install, lint, type, browser and Storybook gates before merging.
- Support React 19 with isolated Next.js, Vite, and Astro/Starlight consumers. Never claim a fixture is verified until its test passes.
- GitHub Actions is unavailable due to the account; use the manual verification process instead of implementing speculative CI workarounds.

## Workspace execution

- This independent checkout is under `/home/mianni/Projects/unduguvero`. Use `gh-unduguvero` for authenticated GitHub CLI operations and verify the `unduguvero` account; remotes use SSH identity `github-unduguvero`.
- Pin JavaScript commands to Node.js 24.22.3 and pnpm 12.21.0 with `fnm exec --using=24.22.3 -- corepack pnpm ...`; do not change workstation-wide defaults or broaden dependency changes.
- Never reset or reseed reusable `uvse_e2e`; database verification must be read-only. Run mutation tests only against a guarded disposable database. Keep the first launch mobile-only and web host adoption deferred.
