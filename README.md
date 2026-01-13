# nt-demo Financial Services Portal

```mermaid
flowchart TD
    subgraph Frontend
        FE[React + Vite + Tailwind]
    end
    subgraph Backend
        BE[Express + TypeScript]
        DB[(PostgreSQL)]
    end
    subgraph Auth
        KC[Keycloak + MFA]
    end
    subgraph Infra
        NGINX[Nginx Reverse Proxy]
        DC[Docker Compose]
    end
    FE -- OIDC PKCE --> KC
    FE -- REST/GraphQL --> BE
    BE -- JWT/JWKS --> KC
    BE -- Prisma --> DB
    KC -- Keycloak DB --> DBK[(Postgres-Keycloak)]
    NGINX -- /api --> BE
    NGINX -- /auth --> KC
    NGINX -- / --> FE
    DC -- Orchestrates --> FE & BE & KC & DB & DBK & NGINX
```

---

## 1. Overview
A secure, scalable financial services portal with SSO (Keycloak) and MFA, role-based access, audit logs, multi-step forms, and enterprise-grade features. Built for agentic test authoring workflows and ready for local and server deployment.

## 2. Prerequisites
- Docker Desktop
- Node.js 18+
- pnpm (recommended)

## 3. Quick Start
```sh
# 1. Clone repo and enter root
cd automation

# 2. Copy .env files
cp .env.example .env
cp apps/frontend/.env.example apps/frontend/.env
cp apps/backend/.env.example apps/backend/.env
cp infra/.env.example infra/.env

# 3. Build and start all services
cd infra
# Build images and start containers
docker compose up --build

# 4. Import Keycloak realm
# Open Keycloak admin at http://localhost:8081
# Login: admin / admin
# Import infra/keycloak/nt-demo-realm.json
```

## 4. Configuration
- See `.env.example` files in root, frontend, backend, infra
- Keycloak realm import: infra/keycloak/nt-demo-realm.json
- MFA setup: TOTP/WebAuthn (see below)

## 5. Running Locally
- Frontend: http://localhost:3000
- Backend: http://localhost:8080
- Keycloak: http://localhost:8081
- Nginx: http://localhost (routes /api, /auth)

## 6. Sample Credentials & Role Matrix
| Username   | Password    | Role                | MFA Policy         |
|------------|-------------|---------------------|--------------------|
| customer1  | Passw0rd!   | Customer            | Optional (TOTP/WebAuthn) |
| rm1        | Passw0rd!   | RelationshipManager | Required (TOTP/WebAuthn) |
| ops1       | Passw0rd!   | OperationsAnalyst   | Prompted           |
| admin1     | Passw0rd!   | Admin               | Required (TOTP/WebAuthn) |

## 7. Data Model & Migrations
- See `/db/migrations` for schema
- Run migrations: `make migrate`
- Seed data: `make seed`

## 8. Testing
- Playwright specs in `/tests/playwright`
- Run all tests: `make test`
- Run sanity suite: `make test SANITY=1`
- Run regression suite: `make test REGRESSION=1`
- HTML reports generated in `/tests/playwright/reports`

## 9. Troubleshooting
- Auth errors: check Keycloak logs, JWKS config, clock skew
- Keycloak admin: http://localhost:8081, login admin/admin
- Realm tweaks: import JSON, adjust MFA policies

## 10. Next Steps
- Server hosting: update Nginx config, enable TLS, harden .env
- Agentic Test Authoring: plug into /api endpoints, see SQM guidelines
- ADO export: label Playwright specs with test case IDs

## 11. Security Notes
- JWT validation, role-based access, rate limiting, audit logs
- Compliance placeholders for SOC2, GDPR, PCI

---

## Architecture Diagram
See above (Mermaid).

## Folder Structure
- /apps/frontend: React app
- /apps/backend: Express API
- /infra: Docker, Keycloak, Nginx
- /db: migrations, seeds
- /tests/playwright: BDD/TDD specs
- /.github/workflows: CI
- /Makefile: scripts
- /.env.example: config samples

---

## MFA Setup Instructions
1. Login as any user at http://localhost:3000 (redirects to Keycloak)
2. If prompted, enroll TOTP (scan QR with Authenticator app)
3. Enroll WebAuthn (passkey, security key, or platform authenticator)
4. Complete login; MFA required per role policy

---

## Makefile Commands
- `make up` - Start all services
- `make down` - Stop all services
- `make seed` - Seed database
- `make test` - Run Playwright tests
- `make migrate` - Run DB migrations

---

## Sample .env.example Files
### Root
```
# No secrets here
```
### apps/frontend/.env.example
```
VITE_KEYCLOAK_URL=http://localhost:8081
VITE_KEYCLOAK_REALM=nt-demo
VITE_KEYCLOAK_CLIENT_ID=spa-client
VITE_API_URL=http://localhost:8080/api
```
### apps/backend/.env.example
```
PORT=8080
KEYCLOAK_ISSUER=http://localhost:8081/realms/nt-demo
KEYCLOAK_JWKS_URI=http://localhost:8081/realms/nt-demo/protocol/openid-connect/certs
POSTGRES_URL=postgres://appuser:apppass@postgres-app:5432/ntdemo
```
### infra/.env.example
```
KEYCLOAK_ADMIN_USER=admin
KEYCLOAK_ADMIN_PASS=admin
POSTGRES_APP_USER=appuser
POSTGRES_APP_PASS=apppass
POSTGRES_KEYCLOAK_USER=kcuser
POSTGRES_KEYCLOAK_PASS=kcpass
```

---

## How to Confirm Everything Works
1. Run `docker compose up --build` from /infra
2. Import Keycloak realm JSON
3. Login as customer1 (MFA)
4. Initiate transfer (valid/invalid)
5. See approvals as rm1
6. See audit as ops1
7. Manage users as admin1

---

## Contact & Support
For issues, see troubleshooting above or contact the project maintainer.
