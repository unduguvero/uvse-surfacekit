import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import starlight from "@astrojs/starlight"

export default defineConfig({
  site: "https://uvse.invalid",
  integrations: [
    react(),
    starlight({
      title: "UVSE SurfaceKit · Astro compatibility",
    }),
  ],
})
