#!/usr/bin/env bash
set -euo pipefail

echo "[deploy] Bringing up stack with docker compose..."
docker compose -v || docker --version

# Pull if images are in a registry; here we build locally in prior job.
# Ensure old containers are replaced gracefully
docker compose down --remove-orphans || true
docker compose up -d --build

echo "[deploy] Done. Current status:"
docker compose ps
