# PowerShell script to start Keycloak ZIP in dev mode
param(
  [string]$Port = "8081"
)
if (-not $env:KEYCLOAK_HOME) {
  Write-Host "Please set KEYCLOAK_HOME to your Keycloak ZIP folder."
  exit 1
}
$kcBat = Join-Path $env:KEYCLOAK_HOME 'bin\kc.bat'
if (-not (Test-Path $kcBat)) {
  Write-Host "Could not find bin\kc.bat in $env:KEYCLOAK_HOME."
  exit 1
}
Write-Host "Starting Keycloak on port $Port..."
& $kcBat start-dev --http-port $Port
Write-Host "Keycloak admin: http://localhost:$Port (admin/admin)"
