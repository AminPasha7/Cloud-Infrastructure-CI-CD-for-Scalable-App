SHELL := /bin/bash

.PHONY: setup dev build start test lint format:check format docker-up docker-down sbom

setup:
	pnpm install

dev:
	pnpm dev

build:
	pnpm build

start:
	pnpm start

test:
	pnpm test

lint:
	pnpm lint

format:check:
	pnpm format:check

format:
	pnpm format

docker-up:
	docker compose -f infra/docker/docker-compose.yaml --profile dev up --build

docker-down:
	docker compose -f infra/docker/docker-compose.yaml --profile dev down -v

sbom:
	bash scripts/sbom.sh
