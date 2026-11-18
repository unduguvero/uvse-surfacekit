import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import { playwright } from "@vitest/browser-playwright"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

const root = path.dirname(fileURLToPath(import.meta.url))
const app = path.join(root, "apps/storybook")

export default defineConfig({
  test: {
    fileParallelism: false,
    projects: [
      {
        plugins: [storybookTest({ configDir: path.join(app, ".storybook") })],
        test: {
          name: "storybook",
          root: app,
          browser: { enabled: true, provider: playwright({}), headless: true, instances: [{ browser: "chromium" }] },
        },
      },
    ],
  },
})
