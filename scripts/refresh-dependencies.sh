#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "[uvse] Updating workspace catalog and dependency manifest to registry stable dist-tags"
pnpm up -r --latest

echo "[uvse] Checking peer dependency compatibility"
pnpm peers check

echo "[uvse] Verifying frozen-lockfile reproducibility"
pnpm install --frozen-lockfile

echo "[uvse] Building and verifying all existing consumers"
pnpm verify:ci
pnpm build-storybook
pnpm test:storybook

echo "[uvse] Verifying isolated Astro/Starlight compatibility (may download packages)"
pnpm test:astro

echo "[uvse] Inspect the exact updated versions, supply-chain policies, and git diff before committing"
git diff --check
git status -sb
