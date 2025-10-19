# Cloud-Infrastructure-CI-CD-for-Scalable-App

A production ready, security first TypeScript service scaffold with Docker, Terraform, and GitHub Actions. It follows OWASP ASVS, CIS Benchmarks, and AWS best practices with strict linting, tests, SBOM, and vulnerability scans.

## Features
Secure Express API with Helmet, rate limits, CORS allowlist, and structured logs.  
Typed config with Zod, OpenTelemetry hooks, Jest tests with 85 percent coverage gates, pre-commit quality checks, CI pipelines, IaC scanning, and Docker hardening.

## Architecture
![Architecture](./docs/images/architecture.png)

## Quickstart

### Clone
```bash
mkdir -p "/Users/amin7/Downloads/Projects"
cd "/Users/amin7/Downloads/Projects"
git clone https://github.com/AminPasha7/Cloud-Infrastructure-CI-CD-for-Scalable-App.git
cd Cloud-Infrastructure-CI-CD-for-Scalable-App
```

### Install
```bash
corepack enable
corepack prepare pnpm@9.12.0 --activate || true
pnpm install
```

### Configure env
```bash
cp config/env.example .env
# edit .env with your values
```

### Run locally without Docker
```bash
pnpm build
pnpm start
# Health
curl -s http://localhost:3000/health
```

### Run with Docker Compose
```bash
docker compose -f infra/docker/docker-compose.yaml --profile dev up --build
# Health
curl -s http://localhost:3000/health
```

### Tests and coverage
```bash
pnpm test
pnpm test:cov
```

### Lint and format
```bash
pnpm lint
pnpm format:check
```

### Generate and view SBOM
```bash
make sbom
ls -l sbom.spdx.json
```

## Security Model
- No hardcoded secrets. Local only uses `.env`. Production uses AWS Secrets Manager.  
- TLS everywhere, HSTS, Helmet defaults, request size and rate limits, sanitized inputs, output encoding.  
- Parameterized database calls and safe ORM patterns.  
- Supply chain: lockfile committed when possible, SBOM via Syft, scan via Grype or npm audit.  
- Docker: nonroot, pinned base, healthcheck, guidance for read only rootfs and dropped caps.  
- Least privilege IAM with Terraform, remote state and locking, mandatory tagging.

## Operations
- Structured logs with Pino and traceparent propagation.  
- OpenTelemetry ready with Node SDK and auto instrumentations.  
- Runbook in `RUNBOOK.md` covers health checks, backups, rollbacks, and incident triage.

## CI status
- `ci.yml` runs lint, type check, tests, coverage gate, SBOM, secret scan, Docker build, Trivy image scan.  
- `iac.yml` validates Terraform and runs tfsec and Checkov.  
- `release.yml` uses semantic release for tagging and GitHub Releases.

## Release and Versioning
Semantic Versioning with semantic release. Conventional Commits enforced by commitlint.  
On merge to `main`, release pipeline creates a tag, changelog, and GitHub Release.

## License
MIT. See `LICENSE`.

## Verify the repo
1. `pnpm lint`  
2. `pnpm test`  
3. `pnpm build`  
4. `pnpm start` and `curl http://localhost:3000/health`  
5. `make sbom` to confirm SBOM output
