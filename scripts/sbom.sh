#!/usr/bin/env bash
set -euo pipefail
if command -v syft >/dev/null 2>&1; then
  syft packages dir:. -o spdx-json=sbom.spdx.json
else
  docker run --rm -v "$PWD":/work ghcr.io/anchore/syft:latest dir:/work -o spdx-json=/work/sbom.spdx.json
fi
echo "SBOM written to sbom.spdx.json"
