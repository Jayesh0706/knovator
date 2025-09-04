# Knovator DevOps Task

This repo implements all three stages exactly as requested.

## Stage 1 — Dockerize Node.js & React, expose via Nginx on Ubuntu 20.04
**Commands (run on the Ubuntu VM with Docker & Compose installed):**
```bash
sudo apt-get update -y
sudo apt-get install -y ca-certificates curl gnupg
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER
# log out/in if needed
DOCKER_CONFIG=${DOCKER_CONFIG:-$HOME/.docker}
mkdir -p $DOCKER_CONFIG/cli-plugins
curl -SL https://github.com/docker/compose/releases/download/v2.29.2/docker-compose-linux-x86_64     -o $DOCKER_CONFIG/cli-plugins/docker-compose
chmod +x $DOCKER_CONFIG/cli-plugins/docker-compose

# Clone and run
docker compose up -d --build
# Access http://<server-ip>/ (frontend) and http://<server-ip>/api/health
```

## Stage 2 — GitLab CI/CD via self‑hosted runner (VM-based)
1. Install runner:
   ```bash
   curl -L https://packages.gitlab.com/install/repositories/runner/gitlab-runner/script.deb.sh | sudo bash
   sudo apt-get install -y gitlab-runner
   sudo gitlab-runner register # set tag: self-hosted; executor: shell or docker
   ```
2. Ensure the runner user can run Docker (if using shell executor):
   ```bash
   sudo usermod -aG docker gitlab-runner && sudo systemctl restart gitlab-runner
   ```
3. Push this repo to GitLab. Pipeline will:
   - **Build** images (multi-stage) for backend & frontend.
   - **Deploy** by running `scripts/deploy.sh` on the runner VM, which executes `docker compose up -d --build`.

## Stage 3 — Plan for Distributed Laravel (Secure, Scalable, Cost‑Effective)
See `docs/laravel-architecture.md` and `docs/docker-compose.laravel.yml`.
Summary:
- Nginx (reverse proxy, TLS), PHP-FPM (app), Redis (cache/queue), MySQL (managed DB or HA pair), Elasticsearch.
- Stateless app containers, bind .env via secrets, network isolation, autoscale PHP-FPM containers.
- Start with a single VM for cost control; move to multiple VMs or Kubernetes when traffic grows.

## Email Submission
Zip this folder and email to **hr@knovator.com** as requested.
