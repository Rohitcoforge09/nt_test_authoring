# Keycloak ZIP Setup (Dev Mode)

## Prerequisites
- Java 17+ (check with `java -version`)
- Download Keycloak ZIP from https://www.keycloak.org/downloads
- Unzip to a folder, set `KEYCLOAK_HOME` to that path

## Start Keycloak (Dev Mode)
- Windows: `bin\kc.bat start-dev --http-port 8081`
- macOS/Linux: `bin/kc.sh start-dev --http-port 8081`
- If port 8081 is busy, use 8082: `--http-port 8082`

## Import Realm
1. Open admin console: http://localhost:8081 (or 8082)
2. Login: admin / admin
3. Import `nt-demo-realm.json` (from this folder)

## Verify
- Clients: `spa-client` (public, PKCE), `api-client` (confidential)
- Users: customer1, rm1, ops1, admin1 (see README for passwords)
- MFA: TOTP and WebAuthn enabled; follow prompts on first login

## Troubleshooting
- JAVA_HOME not set: install Java 17+ and set JAVA_HOME
- Port conflict: use a different port
- CORS: Keycloak dev mode allows all origins
- Admin login: default is admin/admin (dev only)
