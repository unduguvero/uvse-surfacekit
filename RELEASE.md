# UVSE SurfaceKit release policy

This repository contains the package source and initial test tooling, but **no UVSE release has been authorized or published**.

A publication requires:

1. Passing frozen-lockfile install, contract checks, lint, typecheck, unit tests and package build.
2. Passing clean installed-tarball Next.js and Vite consumer builds, SSR and hydration.
3. Passing Storybook interaction, accessibility and visual review; regression snapshots approved by a reviewer.
4. Dedicated Astro/Starlight React-island consumer validation before any Astro-compatibility claim.
5. Security dependency review, license and NOTICE verification, and provenance confirmation.
6. Reviewed version bump, immutable artifact, SHA-256 digest, changelog and rollback instructions.
7. Explicit human approval to publish and consume in downstream repositories.

Do not publish from a feature branch or infer production readiness from a successful archive import. Preserve original third-party notices.
