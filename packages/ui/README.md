# @uvse/surfacekit

The public browser UI package for UVSE, exposing **61 React components** and **12 enterprise patterns** with compiled ESM, TypeScript declarations and prebuilt Tailwind CSS v4.

## Distribution

The package builds into `dist/`; no consuming application should import its TypeScript sources. The public import contract is:

```text
@uvse/surfacekit/globals.css
@uvse/surfacekit/components/<module>
@uvse/surfacekit/patterns
@uvse/surfacekit/patterns/<module>
@uvse/surfacekit/hooks/<module>
@uvse/surfacekit/lib/<module>
```

There is no package-root JavaScript import; select an explicit subpath. `react` and `react-dom` are required React 19 peer dependencies. Package metadata keeps CSS as a side effect.

## Available components

Accordion, Alert, Alert Dialog, Aspect Ratio, Attachment, Avatar, Badge, Breadcrumb, Bubble, Button, Button Group, Calendar, Card, Carousel, Chart, Checkbox, Collapsible, Combobox, Command, Context Menu, Dialog, Direction, Drawer, Dropdown Menu, Empty, Field, Hover Card, Input, Input Group, Input OTP, Item, Keyboard, Label, Marker, Menubar, Message, Message Scroller, Native Select, Navigation Menu, Pagination, Password Input, Popover, Progress, Radio Group, Resizable, Scroll Area, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Spinner, Switch, Table, Tabs, Textarea, Toast, Toggle, Toggle Group and Tooltip.

## Enterprise patterns

App Shell, Auth Form, Auth Shell, Confirm Danger Action, Data Table Toolbar, Error Summary, Incident Banner, Permission Gate, Resource Status, Security Challenge, Step-Up Dialog, and Web Shell.

## Build and checks

```bash
corepack pnpm --filter @uvse/surfacekit typecheck
corepack pnpm --filter @uvse/surfacekit build
corepack pnpm pack:ui
corepack pnpm test:components
corepack pnpm contract:check
```

The `dist` validator checks the expected compiled package structure. Standalone Next/Vite consumers verify installed tarball imports, SSR and hydration. The dedicated Astro/Starlight test is implemented separately and awaits successful execution. See the repository README and `docs/maintenance/verification.md`.

## Ownership

Components provide accessible presentation and interaction patterns; they **never** authorize finance, tenant, group or role operations. Consumers supply domain APIs, authorization, data, routing and security. App branding belongs to each consuming organization. Use CSS semantic tokens rather than embedding brand logos, colors or fonts.

The package retains its Apache-2.0 license and original notices.
