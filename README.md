# GetJOBS — v0.9.0

Integrated application with HTTPS and Docker deployment configuration.

## Run on Windows

Requires Docker Desktop, Node.js and, for v0.9.0, mkcert. Stop other versions prior to opening this folder. Generate fresh local secrets (the ignored file persists across checkouts):

```powershell
node scripts/setup-lab.cjs
```

If needed, install mkcert and run `mkcert -install` once, then:

```powershell
New-Item -ItemType Directory -Force certs
mkcert -key-file certs/localhost-key.pem -cert-file certs/localhost.pem localhost 127.0.0.1
```

```powershell
docker compose --env-file .env.docker up -d --build
docker compose --env-file .env.docker ps
```

Open https://localhost:3443. Stop the current version when finished:

```powershell
docker compose --env-file .env.docker down
```

Each version has its own Compose project, image and database volumes. Use local development data only; do not share the generated environment file. Do not expose this development configuration publicly. See VERSION-HISTORY.md for version records. Docker runtime validation is pending.
