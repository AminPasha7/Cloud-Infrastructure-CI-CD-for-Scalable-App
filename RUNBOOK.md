# Runbook

## Start
- Local: `pnpm build && pnpm start`
- Docker: `docker compose -f infra/docker/docker-compose.yaml --profile prod up -d`

## Health
- App: `GET /health` returns `{ status: "ok" }`.

## Logs
- Structured JSON via Pino. Include `trace_id` and `span_id` when present.

## Migrations
- Add migration scripts under `scripts/` and run during deploy.

## Backup and restore
- Database: enable automated backups in RDS. Test point in time recovery quarterly.
- S3: versioning and lifecycle rules.

## Rollback
- Use blue green or canary strategy. Keep last two container images in ECR.

## Incident triage
- Check Datadog dashboards, recent deploys, logs by correlation ID. Escalate per on call procedures.
