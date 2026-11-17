# UVSE SurfaceKit Storybook

The original SurfaceKit's 74 story-source files were migrated into `apps/storybook/stories/`. Start with `pnpm storybook` after `pnpm install --frozen-lockfile`. The package must build before Storybook. Theme and accessibility browser tests are a release gate; do not treat the migrated stories as verified until those checks pass.
