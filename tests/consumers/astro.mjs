import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { cp, mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises"
import { createServer } from "node:net"
import { tmpdir } from "node:os"
import path from "node:path"
import { fileURLToPath } from "node:url"

import { chromium } from "@playwright/test"

const root = path.resolve(fileURLToPath(new URL("../..", import.meta.url)))
const fixture = path.join(root, "tests/consumers/fixtures/astro")
const packageDir = path.join(root, "packages/ui")
const maxLog = 1024 * 1024
const checks = []
let tempDir
let preview
let browser

function env() {
  const value = { ...process.env, CI: "1", TERM: "dumb", ASTRO_TELEMETRY_DISABLED: "1" }
  delete value.FORCE_COLOR
  return value
}

function stop(child) {
  if (!child) return
  try {
    if (process.platform !== "win32" && child.pid) process.kill(-child.pid, "SIGTERM")
    else child.kill("SIGTERM")
  } catch (error) {
    if (error.code !== "ESRCH") throw error
  }
}

async function command(program, args, cwd, timeout = 300_000) {
  process.stderr.write(cwd + ": " + program + " " + args.join(" ") + "\n")
  return new Promise((resolve, reject) => {
    const child = spawn(program, args, {
      cwd,
      env: env(),
      detached: process.platform !== "win32",
      stdio: ["ignore", "pipe", "pipe"],
    })
    let output = ""
    const timer = setTimeout(() => {
      stop(child)
      reject(new Error(program + " timed out after " + timeout + "ms"))
    }, timeout)
    for (const stream of [child.stdout, child.stderr]) {
      stream.on("data", (bytes) => {
        output += bytes.toString()
        if (output.length > maxLog) {
          stop(child)
          reject(new Error("Command log exceeded limit: " + program))
        }
      })
    }
    child.once("error", (error) => {
      clearTimeout(timer)
      reject(error)
    })
    child.once("close", (code) => {
      clearTimeout(timer)
      if (code === 0) resolve(output)
      else reject(new Error(program + " exited " + code + "\n" + output.slice(-8000)))
    })
  })
}

async function freePort() {
  const server = createServer()
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve))
  const address = server.address()
  assert(address && typeof address !== "string")
  await new Promise((resolve) => server.close(resolve))
  return address.port
}

async function awaitPreview(port, output) {
  const url = "http://127.0.0.1:" + port + "/"
  for (let i = 0; i < 120; i += 1) {
    if (preview.exitCode !== null) {
      throw new Error("Astro preview quit: " + output.text.slice(-5000))
    }
    try {
      const response = await fetch(url)
      if (response.ok) return { url, html: await response.text() }
    } catch {
      // Preview is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 500))
  }
  throw new Error("Astro preview did not respond: " + output.text.slice(-5000))
}

async function main() {
  tempDir = await mkdtemp(path.join(tmpdir(), "uvse-surfacekit-astro-"))
  assert.equal(path.dirname(tempDir), tmpdir())
  await cp(fixture, tempDir, { recursive: true })
  await command("pnpm", ["--dir", packageDir, "pack", "--pack-destination", tempDir], root)
  const tarballs = (await readdir(tempDir)).filter((name) => name.endsWith(".tgz"))
  assert.equal(tarballs.length, 1, "Expected exactly one compiled package tarball")

  const manifestPath = path.join(tempDir, "package.json")
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"))
  manifest.dependencies["@uvse/surfacekit"] = "file:./" + tarballs[0]
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n")

  // The independent fixture deliberately uses an ephemeral lockfile.
  await command("pnpm", ["--config.minimum-release-age=0", "install", "--no-frozen-lockfile"], tempDir, 600_000)
  const buildLog = await command("pnpm", ["exec", "astro", "build"], tempDir, 360_000)
  const htmlPath = path.join(tempDir, "dist/index.html")
  let staticHtml
  try {
    staticHtml = await readFile(htmlPath, "utf8")
  } catch (error) {
    if (error.code !== "ENOENT") throw error
    const output = await readdir(path.join(tempDir, "dist"), { recursive: true }).catch(() => [])
    throw new Error(
      "Starlight build did not create its expected homepage at dist/index.html. " +
      "Generated files: " + JSON.stringify(output.slice(0, 60)) +
      "\nAstro build log:\n" + buildLog.slice(-5000),
      { cause: error }
    )
  }
  assert.match(staticHtml, /UVSE React island/)
  checks.push("Starlight static generation and React SSR")

  const port = await freePort()
  const output = { text: "" }
  preview = spawn("pnpm", ["exec", "astro", "preview", "--host", "127.0.0.1", "--port", String(port)], {
    cwd: tempDir,
    // The harness owns preview's process lifetime. Astro otherwise detaches
    // automatically when it detects a coding agent on Linux.
    env: { ...env(), ASTRO_PREVIEW_BACKGROUND: "0" },
    stdio: ["ignore", "pipe", "pipe"],
    detached: process.platform !== "win32",
  })
  for (const stream of [preview.stdout, preview.stderr]) {
    stream.on("data", (chunk) => {
      output.text += chunk.toString()
      if (output.text.length > maxLog) output.text = output.text.slice(-maxLog)
    })
  }
  const { url, html } = await awaitPreview(port, output)
  assert.match(html, /UVSE React island/)

  browser = await chromium.launch({ headless: true })
  // Verify the default desktop docs layout instead of hiding a blocked
  // click with force:true. The Starlight sidebar must not cover the island.
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on("pageerror", (error) => errors.push(error.message))
  await page.goto(url)
  const probe = page.locator('[data-testid="uvse-astro-probe"]')
  await probe.waitFor()
  const before = await probe.evaluate((element) => getComputedStyle(element).backgroundColor)

  const counter = page.getByRole("button", { name: "Count: 0" })
  await counter.waitFor()
  await counter.scrollIntoViewIfNeeded()
  const hitTest = await counter.evaluate((button) => {
    const bounds = button.getBoundingClientRect()
    const centerX = bounds.left + bounds.width / 2
    const centerY = bounds.top + bounds.height / 2
    const target = document.elementFromPoint(centerX, centerY)
    return {
      clickable: target !== null && (button === target || button.contains(target)),
      blocker: target?.outerHTML.slice(0, 500) ?? null,
      bounds: { x: bounds.x, y: bounds.y, width: bounds.width, height: bounds.height },
    }
  })
  assert(
    hitTest.clickable,
    "Starlight layout overlaps the SurfaceKit React island: " + JSON.stringify(hitTest)
  )
  checks.push("Starlight sidebar does not intercept component interaction")
  await counter.click()
  await page.getByRole("button", { name: "Count: 1" }).waitFor()
  checks.push("React client:load hydration and interaction")

  await page.getByRole("button", { name: "Toggle UVSE theme" }).click()
  await page.waitForFunction(() => document.documentElement.classList.contains("dark"))
  const after = await probe.evaluate((element) => getComputedStyle(element).backgroundColor)
  assert.notEqual(before, after, "Theme toggle must change computed background")
  checks.push("Light/dark semantic CSS tokens")

  await page.getByRole("button", { name: "Open UVSE dialog" }).click()
  const dialog = page.getByRole("dialog", { name: "UVSE portal verification" })
  await dialog.waitFor()
  const color = await dialog.evaluate((element) => getComputedStyle(element).backgroundColor)
  assert.notEqual(color, "rgba(0, 0, 0, 0)", "Dialog portal must have a background")
  await page.keyboard.press("Escape")
  await dialog.waitFor({ state: "hidden" })
  checks.push("Portal, accessible dialog and Escape dismissal")

  assert.deepEqual(errors, [], "Browser errors: " + errors.join("; "))
  console.log(JSON.stringify({ consumer: "astro-starlight", passed: true, checks, versions: {
    astro: manifest.dependencies.astro,
    reactIntegration: manifest.dependencies["@astrojs/react"],
    starlight: manifest.dependencies["@astrojs/starlight"],
    react: manifest.dependencies.react,
  } }, null, 2))
}

try {
  await main()
} catch (error) {
  process.stderr.write("Astro consumer acceptance failed: " + error.stack + "\n")
  process.exitCode = 1
} finally {
  if (browser) await browser.close()
  if (preview) stop(preview)
  if (tempDir && path.dirname(tempDir) === tmpdir() && path.basename(tempDir).startsWith("uvse-surfacekit-astro-")) {
    await rm(tempDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 })
  }
}
