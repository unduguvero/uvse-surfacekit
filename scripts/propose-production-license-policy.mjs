#!/usr/bin/env node
/**
 * Propose, but NEVER approve, a new exact production-license inventory.
 *
 * The approved policy remains the default input to check-production-licenses.
 * This script writes a candidate file; a human must inspect package versions,
 * recorded license expressions and upstream license text before replacing it.
 */
import { execFileSync } from "node:child_process"
import { readFileSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("..", import.meta.url))
const policyPath = path.join(root, "config/production-license-policy.json")
const proposalPath = path.join(root, "config/production-license-policy.proposed.json")
const args = process.argv.slice(2)

function argument(name, fallback) {
  const index = args.indexOf(name)
  if (index < 0) return fallback
  if (!args[index + 1]) throw new Error(name + " requires a file path")
  return path.resolve(args[index + 1])
}

const outputPath = argument("--output", proposalPath)
const inputPath = argument("--input", "")
const originalPolicy = JSON.parse(readFileSync(policyPath, "utf8"))
if (!Array.isArray(originalPolicy.allowedExpressions) || !originalPolicy.packages) {
  throw new Error("Current production license policy is malformed")
}

const inventory = JSON.parse(
  inputPath
    ? readFileSync(inputPath, "utf8")
    : execFileSync(
        "pnpm",
        ["--filter", "@uvse/surfacekit", "licenses", "list", "--prod", "--json"],
        { cwd: root, encoding: "utf8", maxBuffer: 10 * 1024 * 1024 }
      )
)

const observed = new Map()
const newExpressions = new Set()
for (const [expression, entries] of Object.entries(inventory)) {
  if (!expression || /^unknown$/i.test(expression)) {
    throw new Error("Unidentified production license expression: " + expression)
  }
  if (!Array.isArray(entries)) {
    throw new Error("Invalid license inventory: " + expression)
  }
  if (!originalPolicy.allowedExpressions.includes(expression)) {
    newExpressions.add(expression)
  }
  for (const entry of entries) {
    if (!entry.name || !Array.isArray(entry.versions) || entry.versions.length === 0) {
      throw new Error("Invalid production dependency entry: " + JSON.stringify(entry))
    }
    for (const version of entry.versions) {
      const key = entry.name + "@" + version
      if (observed.has(key) && observed.get(key) !== expression) {
        throw new Error("Conflicting license expressions for " + key)
      }
      observed.set(key, expression)
    }
  }
}
if (!observed.size) throw new Error("No production dependencies were found; refusing proposal")

const before = originalPolicy.packages
const added = [...observed.keys()].filter((key) => !(key in before)).sort()
const removed = Object.keys(before).filter((key) => !observed.has(key)).sort()
const changed = [...observed.entries()]
  .filter(([key, expression]) => key in before && before[key] !== expression)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([key, expression]) => key + ": " + before[key] + " -> " + expression)

const proposedPolicy = {
  allowedExpressions: [
    ...new Set([...originalPolicy.allowedExpressions, ...newExpressions]),
  ].sort(),
  packages: Object.fromEntries(
    [...observed.entries()].sort(([left], [right]) => left.localeCompare(right))
  ),
}
writeFileSync(outputPath, JSON.stringify(proposedPolicy, null, 2) + "\n")

console.log("PROPOSAL ONLY: " + outputPath)
console.log("Production inventory: " + observed.size + " packages")
console.log("Added packages: " + added.length)
for (const key of added) console.log("  + " + key + " (" + observed.get(key) + ")")
console.log("Removed packages: " + removed.length)
for (const key of removed) console.log("  - " + key + " (" + before[key] + ")")
console.log("License-expression changes: " + changed.length)
for (const line of changed) console.log("  ! " + line)
console.log("NEW, UNAPPROVED LICENSE EXPRESSIONS: " + ([...newExpressions].sort().join(", ") || "(none)"))
console.log("Review upstream license terms and notices before accepting this candidate.")
console.log("The approved policy was NOT modified.")
