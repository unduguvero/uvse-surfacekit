import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import starlight from "@astrojs/starlight"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  site: "https://uvse.invalid",
  integrations: [
    react(),
    starlight({
      title: "UVSE SurfaceKit · Astro compatibility",
      customCss: ["./src/styles/starlight-tailwind.css"],
    }),
  ],
  vite: { plugins: [tailwindcss()] },
})
