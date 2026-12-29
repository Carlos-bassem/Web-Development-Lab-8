# Mini Twitter — CSE343 Lab 10

The Express/Mongoose API from Lab 9 is containerized. It reads PORT (default 5000), MONGO_URI, and optional CLIENT_URL.

## Single backend container
From the repository root, use a MongoDB URI reachable inside Docker (Atlas or host.docker.internal for a locally running MongoDB).
```powershell
docker build -t mini-twitter-backend ./backend
docker run --env-file backend/.env -p 5000:5000 mini-twitter-backend
```
Check http://localhost:5000/api/health.

## Docker Compose (local MongoDB)
```powershell
docker compose up --build
```
The MongoDB service is private to the Compose network and uses a persistent named volume. Health: http://localhost:5000/api/health. Stop with Ctrl+C, then `docker compose down` (without -v to retain data).

## CI
The GitHub Actions workflow runs npm ci, npm test, Docker build, standalone container smoke test, Compose integration test and persistence check. The health unit test uses an ephemeral HTTP port without needing MongoDB credentials.

## Railway
Create a GitHub-backed service on main; set root directory to /backend. Add MongoDB service, set MONGO_URI to the reference variable ${{MongoDB.MONGO_URL}} (adjust service name if needed). Generate public domain with target port 5000 or Railway-injected PORT. Set healthcheck path /api/health and enable Wait for CI in the service settings. Wait for a successful deployment before intentionally breaking the test; restore it immediately after confirming CI rejection.

Optional frontend: second Railway service rooted at /mini-twitter; VITE_API_URL must be the backend HTTPS origin at build time. Generate domain targeting port 80; optionally set backend CLIENT_URL to the frontend origin. Local frontend: cd mini-twitter; npm ci; npm run dev.
