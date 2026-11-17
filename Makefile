PNPM ?= corepack pnpm

.PHONY: install check build test consumers storybook storybook-build storybook-test pack verify

install:
	$(PNPM) install --frozen-lockfile

check:
	$(PNPM) contract:check
	$(PNPM) lint
	$(PNPM) typecheck

build:
	$(PNPM) build

test:
	$(PNPM) test:components

consumers:
	$(PNPM) test:consumers

storybook:
	$(PNPM) storybook

storybook-build:
	$(PNPM) build-storybook

storybook-test:
	$(PNPM) test:storybook

pack:
	$(PNPM) pack:ui

verify:
	$(PNPM) verify:ci
