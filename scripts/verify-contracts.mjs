import assert from "node:assert/strict"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import path from "node:path"

const root = process.cwd()
const pkg = JSON.parse(readFileSync(path.join(root, "packages/ui/package.json"), "utf8"))
assert.equal(pkg.name, "@uvse/surfacekit")
assert.equal(pkg.private, false)
assert.equal(pkg.peerDependencies.react, "^19.0.0")
assert.ok(pkg.exports["./components/*"])
assert.ok(pkg.exports["./patterns/*"])
assert.ok(pkg.exports["./globals.css"])

function entries(directory) {
  return readdirSync(path.join(root, "packages/ui/src", directory), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort()
}

const modules = [
  ...entries("components").map((name) => ({ kind: "components", name })),
  ...entries("patterns").map((name) => ({ kind: "patterns", name })),
]

const missing = []
for (const { kind, name } of modules) {
  const moduleDir = path.join(root, "packages/ui/src", kind, name)
  if (!existsSync(path.join(moduleDir, "index.ts"))) missing.push(`${kind}/${name}: index.ts`)
  if (!readdirSync(moduleDir).some((file) => file.endsWith(".test.tsx")))
    missing.push(`${kind}/${name}: behavioral test`)
  if (!existsSync(path.join(root, "apps/storybook/stories", `${name}.stories.tsx`)))
    missing.push(`${kind}/${name}: Storybook story`)
}

assert.equal(entries("components").length, 61, "Expected 61 upstream components")
assert.equal(entries("patterns").length, 12, "Expected 12 upstream patterns")
assert.deepEqual(missing, [], `Missing public-module artifact(s): ${missing.join(", ")}`)

for (const license of ["LICENSE", "NOTICE", "THIRD_PARTY_NOTICES.md", "packages/ui/NOTICE"])
  assert.ok(existsSync(path.join(root, license)), `Missing provenance file: ${license}`)

console.log(JSON.stringify({ name: pkg.name, components: 61, patterns: 12, stories: 73, contract: "pass" }))
