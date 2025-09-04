# Distributed Laravel Architecture Plan

**Goals:** Secure, Scalable, Cost‑Effective.
- **Security:** TLS at Nginx, private network for app/data, non-root users, read-only FS where possible, secrets via env/secret store, fail2ban/ufw on VM.
- **Scalability:** Stateless PHP-FPM containers behind Nginx; horizontal scale with more PHP workers; Redis for cache/session/queue; separate search tier (Elasticsearch).
- **Cost:** Start with one compute VM hosting Nginx+PHP-FPM+Redis+Elasticsearch via Compose; use managed MySQL (e.g., RDS) or a single MySQL with backups. Scale out only when needed.

```mermaid
graph LR
  A[Internet] -- TLS/80->443 --> N[Nginx Reverse Proxy]
  N --> P[PHP-FPM (Laravel)]
  P --> R[Redis]
  P --> M[(MySQL)]
  P --> E[Elasticsearch]
```

## Minimal Docker Compose (dev/prod-ready skeleton)
See `docker-compose.laravel.yml` for a working baseline.
