# Consuming @uvse/surfacekit

Install the compiled package as a pinned artifact or as `workspace:*` during integration in this repository. All production consumers must use a compatible single React 19 and React DOM 19 instance.

## Browser entry points

Load the compiled stylesheet once at the application root:

```css
@import "@uvse/surfacekit/globals.css";
```

Import individual modules:

```tsx
import { Button } from "@uvse/surfacekit/components/button"
import { Card, CardHeader, CardTitle, CardContent } from "@uvse/surfacekit/components/card"
import { ResourceStatus } from "@uvse/surfacekit/patterns/resource-status"
```

The compiled stylesheet includes the utilities needed by library components. Applications may provide their own local CSS pipeline without scanning package sources.

## Themes and typography

The package exposes semantic CSS properties (including `--background`, `--foreground`, `--primary`, `--ring`, `--radius` and other neutral design tokens). The `.dark` class activates its dark theme. Host applications own organization-specific fonts, logos, palettes, persistence and theme toggles.

For example:

```tsx
import { Button } from "@uvse/surfacekit/components/button"

export function WorkspaceActions() {
  return (
    <section className="flex gap-2">
      <Button>Save</Button>
      <Button variant="outline">Cancel</Button>
    </section>
  )
}
```

Do not import from `src/`, configure a duplicate React runtime, or rely on undocumented imports.

## Framework notes

- **Next.js:** Use the package at a React Client Component boundary for interactive primitives. Preserve server/client separation in the host application.
- **Vite:** Import the compiled CSS and explicit component subpaths; one React runtime is required.
- **Astro/Starlight:** Configure `@astrojs/react` and render interactive components as React islands such as `<SurfaceProbe client:load />`. Package CSS must be loaded by the page or layout; an Astro-only static HTML page cannot hydrate a React event handler. See [Astro compatibility](../../docs/compatibility/astro.md).

## Validation and distribution

```bash
corepack pnpm build
corepack pnpm pack:ui
corepack pnpm test:consumers
corepack pnpm test:astro
```

The Astro fixture uses a clean temporary installation of the packed package and validates the rendered Starlight page, hydrated React event handler, theme tokens and a portaled Dialog. Only call it verified after a successful run. The repository does not publish an immutable release without explicit approval.

## Security boundary

Permission-state or confirmation components are UI patterns only. Never rely on them to enforce authorization; the backend remains authoritative for roles, tenant access and high-risk actions.
