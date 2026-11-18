# UVSE SurfaceKit repository rules

**Scope:** edit only `miannilisso/uvse-surfacekit` unless a separate user request authorizes downstream work. Do not edit `uvse` or `uvse-web`.

- Preserve Apache-2.0 LICENSE, NOTICE and third-party notices.
- Use `@uvse/surfacekit` package exports and UVSE-neutral demo content. Do not reintroduce old source branding, demo marketing assets or copied migration notes.
- Keep auth, finance, domain permissions and tenant enforcement in consuming applications and backends, not the UI package.
- Build the library before consumer tests; maintain Node 24 and the package-manager pin.
- For dependency upgrades, regenerate the pnpm lockfile and pass peer, frozen-install, lint, type, browser and Storybook gates before merging.
- Support React 19 with isolated Next.js, Vite, and Astro/Starlight consumers. Never claim a fixture is verified until its test passes.
- GitHub Actions is unavailable due to the account; use the manual verification process instead of implementing speculative CI workarounds.
